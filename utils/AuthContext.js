// utils/AuthContext.js
import React, { createContext, useEffect, useRef, useState } from 'react';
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
  return status === 401 || status === 403 || status === 404 || code === 'USER_NOT_FOUND';
};

const removeUserScopedKeys = async (uid) => {
  if (!uid) return;
  try {
    const keys = await AsyncStorage.getAllKeys();
    const toRemove = keys.filter((k) =>
      k === `videoState:${uid}` ||
      k.startsWith(`taskDone:${uid}:`)
    );
    if (toRemove.length) await AsyncStorage.multiRemove(toRemove);
  } catch {}
};


const dayKeyOf = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
const storageKeyFor = (userId) => `videoState:${userId}`; // per-user key

  const taskDoneKey = (uid, task, d = new Date()) =>
  `taskDone:${uid}:${dayKeyOf(d)}:${task}`;

export const AuthProvider = ({ children }) => {
  const [index, setIndex] = useState(0);
  const [userToken, setUserToken] = useState(null);
  const [loading, setIsLoading] = useState(false); // global loading used by many flows
  const [googleLoading, setGoogleLoading] = useState(false);
  const [user, setUser] = useState(null); // decoded token (should include _id)
  const [steps, setSteps] = useState(0);

  const [homeData, setHomeData] = useState(null);
  const [homeLoading, setHomeLoading] = useState(false); // keep this for home screen fetches

  // ---- Video progress (per-user, per-day) ----
  // shape: { [videoId]: { seconds, percent, dayKey, updatedAt } }
  const [videoState, setVideoState] = useState({});
  const [percent, setPercent] = useState(0); // optional global percent mirror
  const [videoID, setVideoID] = useState(''); // if you keep it here

  // debounce persistence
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

  // purge anything not from "today"
  const purgeStaleVideoState = (stateObj) => {
    const today = dayKeyOf();
    const fresh = Object.fromEntries(
      Object.entries(stateObj || {}).filter(([, v]) => v?.dayKey === today)
    );
    return fresh;
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      // No user yet? reset in-memory steps and bail
      if (!user?._id) {
        setSteps(0);
        return;
      }

      // 1) Register background fetch under this user (keeps syncing in BG)
      await registerStepBackgroundTask(user._id);

      // 2) Hydrate today's steps from AsyncStorage immediately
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
      try { await setTodaySteps(user._id, steps); } catch {}
    }, 200);
    return () => clearTimeout(t);
  }, [steps, user?._id]);

  // load the *current user's* video progress on user change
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
        // (Optional) reset UI bits on user swap:
        setPercent(0);
        setVideoID('');
      } catch {}
    })();
  }, [user?._id]);

  // schedule purge at next midnight (so a new day starts clean)
  useEffect(() => {
    const now = new Date();
    const midnight = new Date(now); midnight.setHours(24, 0, 0, 0);
    const ms = midnight - now;
    const t = setTimeout(async () => {
      // purge video state like before
      setVideoState((prev) => {
        const fresh = purgeStaleVideoState(prev);
        persistForUser(user?._id, fresh);
        return fresh;
      });
      // refresh today’s steps baseline
      if (user?._id) {
        const freshSteps = await getTodaySteps(user._id);
        setSteps(Number.isFinite(freshSteps) ? freshSteps : 0);
      } else {
        setSteps(0);
      }
    }, ms);
    return () => clearTimeout(t);
  }, [videoState, user?._id]);


  // single updater — stamps today's dayKey; persists per-user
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
      try { await setTodaySteps(user._id, 0); } catch {}
    }
  };

  // -------- Home data fetch --------
  const loadHomeData = async () => {
  try {
    setHomeLoading(true);
    const userId = await AsyncStorage.getItem('userID');
    const selectedDayISO = new Date().toISOString();

    const [
      mealPlan,
      smoothies,
      healthScore,
      mealByDate,
      smoothieByDate,
      suggestedWorkouts,
    ] = await Promise.all([
      getMealPlan(userId),
      getSmoothies(userId),
      getHealthScore(userId),
      getMealByDate({ selectedDay: selectedDayISO, id: userId }),
      getSmoothieByDate({ selectedDay: selectedDayISO, id: userId }),
      getSuggestedWorkouts(userId),
    ]);

    setHomeData({
      mealPlan,
      smoothies,
      healthScore,
      mealByDate,
      smoothieByDate,
      suggestedWorkouts,
    });
  } catch (err) {
    console.error('Error loading home data:', err?.response?.data || err.message);
    setHomeData(null);
    if (isStaleUserError(err)) {
      try { await logout(); } catch {}
    }
  } finally {
    setHomeLoading(false);
  }
};


  // -------- Auth bootstrap --------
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
      } catch (err) {
        console.warn('Auth init error:', err);
        setUserToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    initializeAuth();
  }, []);

  // Auto-load home data when token appears
  useEffect(() => {
    (async () => {
      try {
        if (userToken) await loadHomeData();
      } catch (e) {
        console.warn('Auto home load failed:', e?.message || e);
      }
    })();
  }, [userToken]);

  // -------- Auth actions --------
  const signUp = async (userInput) => {
    try {
      const {
        fullName: name,
        email,
        phoneNumber,
        password,
        passwordConfirm,
      } = userInput;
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
      console.log(err?.response?.data?.message || err.message);
      throw new Error(err?.response?.data?.message || 'Signup failed');
    }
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
      setUser(decoded); // ✅ set user
      // setUserToken(data.token);            // ✅ set token
      await AsyncStorage.setItem('user', data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(data));
      await loadHomeData(); // fetch home data immediately
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.log(err?.response?.data?.message || err.message);
      throw new Error(
        err?.response?.data?.message || 'OTP verification failed'
      );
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
      await loadHomeData(); // fetch home data immediately
    } catch (err) {
      setIsLoading(false);
      console.log(err?.response?.data?.message || err.message);
      throw new Error(err?.response?.data?.message || 'Login failed');
    }
  };

  const logout = async () => {
  try {
    setIsLoading(true);
    const prevUserId = user?._id;

    // Try server logout but don't block local cleanup if it fails
    try {
      const { data: { status } = {} } = await Axios.get(`${BASE_URL}/users/logout`);
      if (status !== 'success') {
        // proceed anyway
      }
    } catch {}

    // Clear tokens + user
    setUserToken(null);
    setUser(null);

    // Remove auth + misc caches
    await AsyncStorage.multiRemove([
      'user',
      'userID',
      'userData',
      'temporaryUserData',
    ]);

    // Remove per-user keys (video state, taskDone:* for that uid)
    await removeUserScopedKeys(prevUserId);

    // In-memory resets
    setVideoState({});
    setPercent(0);
    setVideoID('');
    setSteps(0); // in-memory; persistent steps are per-day and per-user

    setIsLoading(false);
  } catch (err) {
    setIsLoading(false);
    console.log(err?.message || err);
    throw new Error('Logout failed');
  }
};

// Keep a live ref to logout so the interceptor always calls the latest
const logoutRef = useRef(logout);
useEffect(() => { logoutRef.current = logout; }, [logout]);

useEffect(() => {
  // Add Authorization header automatically
  const reqId = Axios.interceptors.request.use(async (config) => {
    try {
      // prefer memory token; fallback to storage
      const token = userToken || (await AsyncStorage.getItem('user'));
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {}
    return config;
  });

  // Auto-logout on stale user responses
  const resId = Axios.interceptors.response.use(
    (res) => res,
    async (error) => {
      if (isStaleUserError(error)) {
        try { await logoutRef.current?.(); } catch {}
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
    try {
      setIsLoading(true);
      await Axios.post(`${BASE_URL}/users/forgotPassword`, { email });
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.log(err?.message || err);
      throw new Error('Forgot password failed');
    }
  };

  // -------- API helpers (unchanged except minor loading fixes) --------
  const getMealPlan = async (ID) => {
    try {
      const { data } = await Axios.get(`${BASE_URL}/meals/getUserMeals/${ID}`);
      return data.data[0];
    } catch (err) {
      throw new Error(err);
    }
  };
  const getSmoothies = async (ID) => {
    try {
      const { data } = await Axios.get(
        `${BASE_URL}/smoothies/getUserSmoothies/${ID}`
      );
      return data.data[0];
    } catch (err) {
      throw new Error(err);
    }
  };
  const initiatePlan = async ({ ID, amount }) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/plans/initiatetransaction/${ID}`,
        { amount }
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const updateUserData = async ({ email, profileData }) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/users/addUserData`, {
        email,
        profileData,
      });
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const verifyPlan = async (ID) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/plans/verifytransaction/${ID}`
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getFastingPlan = async (ID) => {
    try {
      const token = 'fkwuf28f23fhjjds';
      const { data } = await Axios.get(
        `${BASE_URL}/fastingplan/getfastingplan/${ID}`,
        { token }
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const hoursIntoFast = async ({ hoursUsed, ID }) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/fastingplan/hoursIntoFast`,
        { hoursUsed, userId: ID }
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getMealByDate = async ({ selectedDay, id }) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/meals/getDateMeal`, {
        date: selectedDay,
        id,
      });
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getSmoothieByDate = async ({ selectedDay, id }) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/smoothies/getDateSmoothie`,
        { date: selectedDay, id }
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getSuggestedWorkouts = async (userId) => {
    try {
      const { data } = await Axios.get(
        `${BASE_URL}/workouts/suggested-workouts/${userId}`
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getHealthScore = async (id) => {
    try {
      const { data } = await Axios.get(
        `${BASE_URL}/healthscore/calculateHealthScore/${id}`
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getHealthScoreDay = async (id) => {
    try {
      const { data } = await Axios.get(
        `${BASE_URL}/healthscore/getHealthScoreDay/${id}`
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const updateTask = async ({ task, id }) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/healthscore/updateTask/${id}`,
        { task }
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };

  const updateStepCount = async ({ countsCompleted, id}) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/stepCounter/updateStepCount`,
        { countsCompleted, userId: id }
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  }

  const saveUploadedImages = async ({ formData }) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/users/uploadImages`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
          transformRequest: (data, headers) => data,
        }
      );
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };

  const completeTaskOnceToday = async (task) => {
  try {
    if (!user?._id) return false;
    const key = taskDoneKey(user._id, task);
    const already = await AsyncStorage.getItem(key);
    if (already) return false; // already done today

    // your existing API
    await updateTask({ task, id: user._id });

    await AsyncStorage.setItem(key, '1'); // remember for today
    return true;
  } catch (e) {
    console.warn('completeTaskOnceToday failed:', e?.response?.data || e?.message || e);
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
        addSteps, resetTodaySteps, // ⬅️ NEW exports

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
        getHealthScore,
        getHealthScoreDay,
        updateUserData,
        updateTask,
        saveUploadedImages,

        // video progress (per-user, per-day)
        videoState,
        updateVideoProgress,
        percent,
        setPercent,
        videoID,
        setVideoID,
        completeTaskOnceToday,   // ⬅️ add this
        updateStepCount
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
