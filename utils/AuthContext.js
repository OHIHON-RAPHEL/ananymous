// utils/AuthContext.js
import React, {
  createContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from 'react';
import { BASE_URL } from './config';
import Axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import 'core-js/stable/atob';
import {
  getTodaySteps,
  registerStepBackgroundTask,
  setTodaySteps,
} from './stepSync';

export const AuthContext = createContext();

// --- helpers for stale-user detection & safe storage cleanup ---
const isStaleUserError = (err) => {
  const status = err?.response?.status;
  const code = err?.response?.data?.code || err?.response?.data?.error;
  return (
    status === 401 ||
    status === 403 ||
    status === 404 ||
    code === 'USER_NOT_FOUND'
  );
};

const removeUserScopedKeys = async (uid) => {
  if (!uid) return;
  try {
    const keys = await AsyncStorage.getAllKeys();
    const toRemove = keys.filter(
      (k) => k === `videoState:${uid}` || k.startsWith(`taskDone:${uid}:`)
    );
    if (toRemove.length) await AsyncStorage.multiRemove(toRemove);
  } catch {}
};

const dayKeyOf = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;

const storageKeyFor = (userId) => `videoState:${userId}`;
const taskDoneKey = (uid, task, d = new Date()) =>
  `taskDone:${uid}:${dayKeyOf(d)}:${task}`;

export const AuthProvider = ({ children }) => {
  const [index, setIndex] = useState(0);
  const [userToken, setUserToken] = useState(null);
  const [loading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [steps, setSteps] = useState(0);

  const [homeData, setHomeData] = useState(null);
  const [homeLoading, setHomeLoading] = useState(false);

  // ---- Video progress ----
  const [videoState, setVideoState] = useState({});
  const [percent, setPercent] = useState(0);
  const [videoID, setVideoID] = useState('');

  // ---- Paywall / Access status ----
  const [accessStatus, setAccessStatus] = useState({
    locked: false,
    isSubscribed: false,
    inTrial: false,
    daysLeft: 0,
    paywallReason: null,
  });

  const workoutAccess = !accessStatus.locked;
  const accessWorkoutMessage = accessStatus.locked
    ? accessStatus.paywallReason ||
      'Your free trial has ended. Please subscribe to continue.'
    : '';

  // ---- HealthScore fetch gates (bucketed + throttled) ----
  const hsInFlightRef = useRef(false);
  const hsLastFetchMsRef = useRef(0);
  const HS_MIN_THROTTLE_MS = 10000; // 10s

  // Raw API (kept public for compatibility)
  const getHealthScore = async (id) => {
    const { data } = await Axios.get(
      `${BASE_URL}/healthscore/calculateHealthScore/${id}`
    );
    return data;
  };

  // Guarded refresh that writes into homeData
  const refreshHealthScore = useCallback(
    async (userId) => {
      if (!userId) return null;
      const now = Date.now();
      if (hsInFlightRef.current) return null;
      if (now - hsLastFetchMsRef.current < HS_MIN_THROTTLE_MS) return null;

      try {
        hsInFlightRef.current = true;
        const hs = await getHealthScore(userId);
        setHomeData((prev) => ({ ...(prev || {}), healthScore: hs }));
        hsLastFetchMsRef.current = Date.now();
        return hs;
      } catch {
        return null;
      } finally {
        hsInFlightRef.current = false;
      }
    },
    []
  );

  // Optional public method for UI
  const fetchHealthScoreNow = async ({ force = false } = {}) => {
    const uid = user?._id;
    if (!uid) return null;
    if (force) hsLastFetchMsRef.current = 0; // bypass throttle once
    return await refreshHealthScore(uid);
  };

  // === Steps sync & background registration ===
  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!user?._id) {
        setSteps(0);
        return;
      }
      await registerStepBackgroundTask(user._id);
      const persisted = await getTodaySteps(user._id);
      if (mounted) setSteps(Number.isFinite(persisted) ? persisted : 0);
    })();
    return () => {
      mounted = false;
    };
  }, [user?._id]);

  useEffect(() => {
    if (!user?._id) return;
    const t = setTimeout(async () => {
      try {
        await setTodaySteps(user._id, steps);
      } catch {}
    }, 200);
    return () => clearTimeout(t);
  }, [steps, user?._id]);

  // === ONLY call HS when crossing a 1000-step boundary ===
  const prevStepsRef = useRef(0);
  useEffect(() => {
    if (!user?._id) return;
    const prev = Number.isFinite(prevStepsRef.current)
      ? prevStepsRef.current
      : 0;
    const curr = Number.isFinite(steps) ? steps : 0;

    const prevBucket = Math.floor(prev / 1000);
    const currBucket = Math.floor(curr / 1000);

    if (currBucket > prevBucket) {
      // crossed 1k, 2k, 3k, ...
      refreshHealthScore(user._id);
    }

    prevStepsRef.current = curr;
  }, [steps, user?._id, refreshHealthScore]);

  // ---- Persist video state (debounced) ----
  const saveTimerRef = useRef(null);
  const persistForUser = (userId, next) => {
    if (!userId) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      AsyncStorage.setItem(storageKeyFor(userId), JSON.stringify(next)).catch(
        () => {}
      );
    }, 300);
  };

  // ---- Purge stale video state (new day) ----
  const purgeStaleVideoState = (stateObj) => {
    const today = dayKeyOf();
    const fresh = Object.fromEntries(
      Object.entries(stateObj || {}).filter(([, v]) => v?.dayKey === today)
    );
    return fresh;
  };

  // Load current user's video progress on user change
  useEffect(() => {
    (async () => {
      try {
        if (!user?._id) {
          setVideoState({});
          setPercent(0);
          setVideoID('');
          return;
        }
        const raw = await AsyncStorage.getItem(storageKeyFor(user._id));
        const parsed = raw ? JSON.parse(raw) : {};
        const fresh = purgeStaleVideoState(parsed);
        setVideoState(fresh);
        if (raw && JSON.stringify(parsed) !== JSON.stringify(fresh)) {
          await AsyncStorage.setItem(
            storageKeyFor(user._id),
            JSON.stringify(fresh)
          );
        }
        setPercent(0);
        setVideoID('');
      } catch {}
    })();
  }, [user?._id]);

  // Purge at midnight
  useEffect(() => {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const ms = midnight - now;
    const t = setTimeout(async () => {
      setVideoState((prev) => {
        const fresh = purgeStaleVideoState(prev);
        persistForUser(user?._id, fresh);
        return fresh;
      });
      if (user?._id) {
        const freshSteps = await getTodaySteps(user._id);
        setSteps(Number.isFinite(freshSteps) ? freshSteps : 0);
      } else {
        setSteps(0);
      }
    }, ms);
    return () => clearTimeout(t);
  }, [videoState, user?._id]);

  // Update video progress
  const updateVideoProgress = (videoId, { seconds, percent }) => {
    const today = dayKeyOf();
    setVideoState((prev) => {
      const prevEntry = prev[videoId] || {};
      const nextEntry = {
        seconds: seconds ?? prevEntry.seconds ?? 0,
        percent: percent ?? prevEntry.percent ?? 0,
        dayKey: today,
        updatedAt: Date.now(),
      };
      const next = { ...prev, [videoId]: nextEntry };
      if (user?._id) persistForUser(user._id, next);
      return next;
    });
  };

  const addSteps = (delta = 1) =>
    setSteps((prev) => (typeof prev === 'number' ? prev + delta : delta));

  const resetTodaySteps = async () => {
    setSteps(0);
    if (user?._id) {
      try {
        await setTodaySteps(user._id, 0);
      } catch {}
    }
  };

  // ---- Access status (Paywall) ----
  const fetchAccessStatus = async () => {
    try {
      const userId = await AsyncStorage.getItem('userID');
      if (!userId) {
        setAccessStatus({
          locked: true,
          isSubscribed: false,
          inTrial: false,
          daysLeft: 0,
          paywallReason: 'Not logged in',
        });
        return;
      }
      const { data } = await Axios.get(`${BASE_URL}/access/status/${userId}`);
      if (data?.status) {
        setAccessStatus(data.data);
      } else {
        setAccessStatus((prev) => ({
          ...prev,
          locked: true,
          paywallReason: 'Access check failed',
        }));
      }
    } catch {
      setAccessStatus((prev) => ({
        ...prev,
        locked: true,
        paywallReason: 'Network error',
      }));
    }
  };

  // ---- API helpers used by Home ----
  const getMealPlan = async (ID) => {
    const { data } = await Axios.get(`${BASE_URL}/meals/getUserMeals/${ID}`);
    return data.data[0];
  };
  const getSmoothies = async (ID) => {
    const { data } = await Axios.get(
      `${BASE_URL}/smoothies/getUserSmoothies/${ID}`
    );
    return data.data[0];
  };
  const getMealByDate = async ({ selectedDay, id }) => {
    const { data } = await Axios.post(`${BASE_URL}/meals/getDateMeal`, {
      date: selectedDay,
      id,
    });
    return data;
  };
  const getSmoothieByDate = async ({ selectedDay, id }) => {
    const { data } = await Axios.post(
      `${BASE_URL}/smoothies/getDateSmoothie`,
      { date: selectedDay, id }
    );
    return data;
  };
  const getSuggestedWorkouts = async (userId) => {
    const { data } = await Axios.get(
      `${BASE_URL}/workouts/suggested-workouts/${userId}`
    );
    return data;
  };

  // Load home data (do a single guarded HS fetch here if desired)
  const loadHomeData = async () => {
    try {
      setHomeLoading(true);
      const userId = await AsyncStorage.getItem('userID');
      const selectedDayISO = new Date().toISOString();

      const [mealPlan, smoothies, mealByDate, smoothieByDate, suggestedWorkouts] =
        await Promise.all([
          getMealPlan(userId),
          getSmoothies(userId),
          getMealByDate({ selectedDay: selectedDayISO, id: userId }),
          getSmoothieByDate({ selectedDay: selectedDayISO, id: userId }),
          getSuggestedWorkouts(userId),
        ]);

      setHomeData((prev) => ({
        ...(prev || {}),
        mealPlan,
        smoothies,
        mealByDate,
        smoothieByDate,
        suggestedWorkouts,
      }));

      // optional one-time HS fetch on load (throttled)
      if (userId) await refreshHealthScore(userId);
    } catch (err) {
      setHomeData(null);
      if (isStaleUserError(err)) {
        try {
          await logout();
        } catch {}
      }
    } finally {
      setHomeLoading(false);
    }
  };

  // ---- Auth bootstrap ----
  useEffect(() => {
    const initializeAuth = async () => {
      setIsLoading(true);
      try {
        const token = await AsyncStorage.getItem('user');
        if (token) {
          setUserToken(token);
          const decoded = jwtDecode(token);
          setUser(decoded);
        } else {
          setUserToken(null);
          setUser(null);
        }
      } catch {
        setUserToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    initializeAuth();
  }, []);

  // Auto-load home data & access status when token appears
  useEffect(() => {
    (async () => {
      try {
        if (userToken) {
          await loadHomeData();
          await fetchAccessStatus();
        } else {
          setAccessStatus({
            locked: true,
            isSubscribed: false,
            inTrial: false,
            daysLeft: 0,
            paywallReason: 'Not logged in',
          });
        }
      } catch {}
    })();
  }, [userToken]);

  // ---- Auth actions ----
  const signUp = async (userInput) => {
    try {
      const { fullName: name, email, phoneNumber, password, passwordConfirm } =
        userInput;
      setIsLoading(true);
      const { data } = await Axios.post(`${BASE_URL}/users/signup`, {
        name,
        email,
        phoneNumber,
        password,
        passwordConfirm,
      });
      AsyncStorage.setItem('temporaryUserData', JSON.stringify(data));
      setIsLoading(false);
      return data;
    } catch (err) {
      setIsLoading(false);
      throw new Error(err?.response?.data?.message || 'Signup failed');
    }
  };

  const updateUserData = async ({ email, profileData }) => {
    const { data } = await Axios.post(`${BASE_URL}/users/addUserData`, {
      email,
      profileData,
    });
    return data;
  };

  const editProfile = async (userInput) => {
    try {
      const { name, password, userId } = userInput;
      const { data } = await Axios.post(`${BASE_URL}/users/editProfile`, {
        name,
        password,
        userId,
      });
      const decoded = jwtDecode(data.token);
      await AsyncStorage.setItem('userID', decoded._id);
      setUser(decoded);
      setUserToken(data.token);
      await AsyncStorage.setItem('user', data.token);
      await fetchAccessStatus();
    } catch (err) {
      throw new Error(err?.response?.data?.message || 'Edit profile failed');
    }
  };

  const confirmOtpCode = async (userData) => {
    try {
      const { name, phoneNumber, email, password, otpCode } = userData;
      setIsLoading(true);
      const { data } = await Axios.post(`${BASE_URL}/users/otpVerify`, {
        name,
        phoneNumber,
        email,
        password,
        otpCode,
      });
      const decoded = jwtDecode(data.token);
      await AsyncStorage.setItem('userID', decoded._id);
      setUser(decoded);
      await AsyncStorage.setItem('user', data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(data));
      await loadHomeData();
      await fetchAccessStatus();
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      throw new Error(err?.response?.data?.message || 'OTP verification failed');
    }
  };

  const registerUser = async () => {
    const dataToken = await AsyncStorage.getItem('user');
    const decoded = jwtDecode(dataToken);
    setUser(decoded);
    setUserToken(dataToken);
  };

  const signIn = async (userInput) => {
    try {
      const { email, password } = userInput;
      setIsLoading(true);
      const { data } = await Axios.post(
        `${BASE_URL}/users/login`,
        { email, password },
        { headers: { 'Content-type': 'application/json' } }
      );
      const decoded = jwtDecode(data.token);
      await AsyncStorage.setItem('userID', decoded._id);
      setUser(decoded);
      setUserToken(data.token);
      await AsyncStorage.setItem('user', data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(data));
      setIsLoading(false);
      await loadHomeData();
      await fetchAccessStatus();
    } catch (err) {
      setIsLoading(false);
      throw new Error(err?.response?.data?.message || 'Login failed');
    }
  };

  const verifyPlan = async (ID) => {
    const { data } = await Axios.post(
      `${BASE_URL}/plans/verifytransaction/${ID}`
    );
    return data;
  };
  const initiatePlan = async ({ ID }) => {
    const { data } = await Axios.post(
      `${BASE_URL}/plans/initiatetransaction/${ID}`
    );
    return data;
  };

  const getFastingPlan = async (ID) => {
    const token = 'fkwuf28f23fhjjds';
    const { data } = await Axios.get(
      `${BASE_URL}/fastingplan/getfastingplan/${ID}`,
      { token }
    );
    return data;
  };
  const hoursIntoFast = async ({ hoursUsed, ID }) => {
    const { data } = await Axios.post(
      `${BASE_URL}/fastingplan/hoursIntoFast`,
      { hoursUsed, userId: ID }
    );
    return data;
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      const prevUserId = user?._id;
      try {
        const { data: { status } = {} } = await Axios.get(
          `${BASE_URL}/users/logout`
        );
        if (status !== 'success') {
          // continue cleanup anyway
        }
      } catch {}

      setUserToken(null);
      setUser(null);

      await AsyncStorage.multiRemove([
        'user',
        'userID',
        'userData',
        'temporaryUserData',
      ]);
      await removeUserScopedKeys(prevUserId);

      setVideoState({});
      setPercent(0);
      setVideoID('');
      setSteps(0);

      setAccessStatus({
        locked: true,
        isSubscribed: false,
        inTrial: false,
        daysLeft: 0,
        paywallReason: 'Not logged in',
      });

      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      throw new Error('Logout failed');
    }
  };

  // Keep a live ref to logout so the interceptor always calls the latest
  const logoutRef = useRef(logout);
  useEffect(() => {
    logoutRef.current = logout;
  }, [logout]);

  useEffect(() => {
    // Add Authorization header automatically
    const reqId = Axios.interceptors.request.use(async (config) => {
      try {
        const token = userToken || (await AsyncStorage.getItem('user'));
        if (token) {
          config.headers = config.headers || {};
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch {}
      return config;
    });

    // Auto-logout on stale user responses + paywall catch
    const resId = Axios.interceptors.response.use(
      (res) => res,
      async (error) => {
        const code = error?.response?.data?.code;
        if (code === 'PAYWALL') {
          const serverAccess = error?.response?.data?.data;
          if (serverAccess) setAccessStatus(serverAccess);
        }
        if (isStaleUserError(error)) {
          try {
            await logoutRef.current?.();
          } catch {}
        }
        return Promise.reject(error);
      }
    );

    return () => {
      Axios.interceptors.request.eject(reqId);
      Axios.interceptors.response.eject(resId);
    };
  }, [userToken]);

  const forgotPassword = async ({ email }) => {
    setIsLoading(true);
    try {
      await Axios.post(`${BASE_URL}/users/forgotPassword`, { email });
    } finally {
      setIsLoading(false);
    }
  };

  const getHealthScoreDay = async (id) => {
    const { data } = await Axios.get(
      `${BASE_URL}/healthscore/getHealthScoreDay/${id}`
    );
    return data;
  };

  const updateTask = async ({ task, id }) => {
    const { data } = await Axios.post(
      `${BASE_URL}/healthscore/updateTask/${id}`,
      { task }
    );
    return data;
  };

  const updateStepCount = async ({ countsCompleted, id }) => {
    const { data } = await Axios.post(
      `${BASE_URL}/stepCounter/updateStepCount`,
      { countsCompleted, userId: id }
    );
    return data;
  };

  const saveUploadedImages = async ({ formData }) => {
    const { data } = await Axios.post(
      `${BASE_URL}/users/uploadImages`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        transformRequest: (data, headers) => data,
      }
    );
    return data;
  };

  const completeTaskOnceToday = async (task) => {
    try {
      if (!user?._id) return false;
      const key = taskDoneKey(user._id, task);
      const already = await AsyncStorage.getItem(key);
      if (already) return false;
      await updateTask({ task, id: user._id });
      await AsyncStorage.setItem(key, '1');
      return true;
    } catch {
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        // auth
        user,
        userToken,
        setUserToken,
        setUser,
        loading,
        googleLoading,
        setGoogleLoading,
        signUp,
        signIn,
        confirmOtpCode,
        registerUser,
        logout,
        forgotPassword,

        // home data
        homeData,
        homeLoading,
        loadHomeData,

        // other app state
        index,
        setIndex,
        steps,
        setSteps,
        addSteps,
        resetTodaySteps,

        // APIs
        getMealPlan,
        getSmoothies,
        initiatePlan,
        verifyPlan,
        getFastingPlan,
        hoursIntoFast,
        getMealByDate,
        getSmoothieByDate,
        getSuggestedWorkouts,
        getHealthScore,          // exposed for compatibility
        fetchHealthScoreNow,     // throttled manual refresh
        getHealthScoreDay,
        updateUserData,
        updateTask,
        saveUploadedImages,
        updateStepCount,

        // video progress (per-user, per-day)
        videoState,
        updateVideoProgress,
        percent,
        setPercent,
        videoID,
        setVideoID,
        completeTaskOnceToday,

        // Paywall
        accessStatus,
        fetchAccessStatus,
        workoutAccess,
        accessWorkoutMessage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
