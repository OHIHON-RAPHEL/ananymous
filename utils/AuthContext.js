// utils/AuthContext.js
import React, { createContext, useEffect, useRef, useState } from 'react';
import { BASE_URL } from './config';
import Axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import 'core-js/stable/atob';

export const AuthContext = createContext();

const dayKeyOf = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const storageKeyFor = (userId) => `videoState:${userId}`; // per-user key

export const AuthProvider = ({ children }) => {
  const [index, setIndex] = useState(0);
  const [userToken, setUserToken] = useState(null);
  const [loading, setIsLoading] = useState(false);      // global loading used by many flows
  const [googleLoading, setGoogleLoading] = useState(false);
  const [user, setUser] = useState(null);               // decoded token (should include _id)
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
      AsyncStorage.setItem(storageKeyFor(userId), JSON.stringify(next)).catch(() => {});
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
          await AsyncStorage.setItem(storageKeyFor(user._id), JSON.stringify(fresh));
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
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const ms = midnight - now;
    const t = setTimeout(() => {
      setVideoState(prev => {
        const fresh = purgeStaleVideoState(prev);
        persistForUser(user?._id, fresh);
        return fresh;
      });
    }, ms);
    return () => clearTimeout(t);
  }, [videoState, user?._id]); // re-schedule if state or user changes

  // single updater — stamps today's dayKey; persists per-user
  const updateVideoProgress = (videoId, { seconds, percent }) => {
    const today = dayKeyOf();
    setVideoState(prev => {
      const prevEntry = prev[videoId] || {};
      const nextEntry = {
        seconds: seconds ?? prevEntry.seconds ?? 0,
        percent:  percent ?? prevEntry.percent ?? 0,
        dayKey: today,
        updatedAt: Date.now(),
      };
      const next = { ...prev, [videoId]: nextEntry };
      if (user?._id) persistForUser(user._id, next);
      return next;
    });
  };

  // -------- Home data fetch --------
  const loadHomeData = async () => {
    try {
      setHomeLoading(true);
      const userId = await AsyncStorage.getItem('userID');
      const selectedDayISO = new Date().toISOString(); // ✅ send ISO string
      // Fetch multiple APIs in parallel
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
      const nextHomeData = {
        mealPlan,
        smoothies,
        healthScore,
        mealByDate,
        smoothieByDate,
        suggestedWorkouts,
      };
      setHomeData(nextHomeData);
    } catch (err) {
      console.error('Error loading home data:', err);
      setHomeData(null);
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
      const { fullName: name, email, phoneNumber, password, passwordConfirm } = userInput;
      setIsLoading(true);
      const { data } = await Axios.post(`${BASE_URL}/users/signup`, {
        name, email, phoneNumber, password, passwordConfirm,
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
        name, password, userId,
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
        name, phoneNumber, email, password, otpCode,
      });
      const decoded = jwtDecode(data.token);
      await AsyncStorage.setItem('userID', decoded._id);
      setUser(decoded);                    // ✅ set user
      // setUserToken(data.token);            // ✅ set token
      await AsyncStorage.setItem('user', data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(data));
      await loadHomeData();                // fetch home data immediately
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.log(err?.response?.data?.message || err.message);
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
      await loadHomeData();                // fetch home data immediately
    } catch (err) {
      setIsLoading(false);
      console.log(err?.response?.data?.message || err.message);
      throw new Error(err?.response?.data?.message || 'Login failed');
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      const prevUserId = user?._id;        // capture before clearing
      const {
        data: { status },
      } = await Axios.get(`${BASE_URL}/users/logout`);
      if (status === 'success') {
        // clear auth
        setUserToken(null);
        setUser(null);
        await AsyncStorage.removeItem('user');
        await AsyncStorage.removeItem('userID');

        // clear in-memory video progress & UI
        setVideoState({});
        setPercent(0);
        setVideoID('');

        // optional: remove this user's stored progress entirely
        if (prevUserId) {
          await AsyncStorage.removeItem(storageKeyFor(prevUserId));
        }
      }
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.log(err?.message || err);
      throw new Error('Logout failed');
    }
  };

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
      const { data } = await Axios.get(`${BASE_URL}/smoothies/getUserSmoothies/${ID}`);
      return data.data[0];
    } catch (err) {
      throw new Error(err);
    }
  };
  const initiatePlan = async ({ ID, amount }) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/plans/initiatetransaction/${ID}`, { amount });
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const updateUserData = async ({ email, profileData }) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/users/addUserData`, { email, profileData });
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const verifyPlan = async (ID) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/plans/verifytransaction/${ID}`);
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getFastingPlan = async (ID) => {
    try {
      const token = 'fkwuf28f23fhjjds';
      const { data } = await Axios.get(`${BASE_URL}/fastingplan/getfastingplan/${ID}`, { token });
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const hoursIntoFast = async ({ hoursUsed, ID }) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/fastingplan/hoursIntoFast`, { hoursUsed, userId: ID });
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getMealByDate = async ({ selectedDay, id }) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/meals/getDateMeal`, { date: selectedDay, id });
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getSmoothieByDate = async ({ selectedDay, id }) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/smoothies/getDateSmoothie`, { date: selectedDay, id });
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getSuggestedWorkouts = async (userId) => {
    try {
      const { data } = await Axios.get(`${BASE_URL}/workouts/suggested-workouts/${userId}`);
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getHealthScore = async (id) => {
    try {
      const { data } = await Axios.get(`${BASE_URL}/healthscore/calculateHealthScore/${id}`);
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const getHealthScoreDay = async (id) => {
    try {
      const { data } = await Axios.get(`${BASE_URL}/healthscore/getHealthScoreDay/${id}`);
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const updateTask = async ({ task, id }) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/healthscore/updateTask/${id}`, { task });
      return data;
    } catch (err) {
      throw new Error(err);
    }
  };
  const saveUploadedImages = async ({ formData }) => {
    try {
      const { data } = await Axios.post(`${BASE_URL}/users/uploadImages`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        transformRequest: (data, headers) => data,
      });
      return data;
    } catch (err) {
      throw new Error(err);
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
        index, setIndex,
        steps, setSteps,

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
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
