// import { View, Text } from 'react-native';
import React, { createContext, useEffect, useState } from 'react';
import { BASE_URL } from './config';
import Axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import 'core-js/stable/atob';
import * as SecureStore from 'expo-secure-store';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [index, setIndex] = useState(0);
  const [userToken, setUserToken] = useState(null);
  const [loading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [steps, setSteps] = useState(0);
  // const [data, setData] = useState([]);

  useEffect(() => {
    const initializeAuth = async () => {
      setIsLoading(true);

      try {
        const token = await AsyncStorage.getItem('user');

        if (token) {
          // store raw token
          setUserToken(token);

          // decode and store user object
          const decoded = jwtDecode(token);
          setUser(decoded);
        } else {
          // no token → clear both states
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
  }, [
    // only include setters; runs once because they don't change
    setIsLoading,
    setUserToken,
    setUser,
  ]);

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
      console.log(data);
      AsyncStorage.setItem('temporaryUserData', JSON.stringify(data));
      // const decoded = jwtDecode(data.token);
      // AsyncStorage.setItem('userID', decoded._id);
      // setUserToken(data.token);
      // await AsyncStorage.setItem('user', data.token);
      // await AsyncStorage.setItem('userData', data)
      setIsLoading(false);
      return data;
    } catch (err) {
      setIsLoading(false);
      console.log(err.response.data.message);
      throw new Error(err.response.data.message);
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
      AsyncStorage.setItem('userID', decoded._id);
      setUserToken(data.token);
      await AsyncStorage.setItem('user', data.token);
    } catch (error) {
      throw new Error(err.response.data.message);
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
      console.log(data);
      const decoded = jwtDecode(data.token);
      AsyncStorage.setItem('userID', decoded._id);
      // setUserToken(data.token);
      await AsyncStorage.setItem('user', data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(data));
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.log(err.response.data.message);
      throw new Error(err.response.data.message);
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
        {
          email,
          password,
        },
        { headers: { 'Content-type': 'application/json' } }
      );
      const decoded = jwtDecode(data.token);
      await AsyncStorage.setItem('userID', decoded._id);
      setUser(decoded);
      setUserToken(data.token);
      await AsyncStorage.setItem('user', data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(data));
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.log(err.response.data.message);
      throw new Error(err.response.data.message);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      setTimeout(async () => {
        const {
          data: { status },
        } = await Axios.get(`${BASE_URL}/users/logout`);
        if (status === 'success') {
          setUserToken(null);
          setUser(null);
          // await AsyncStorage.removeItem('userData');
          await AsyncStorage.removeItem('user');
          await AsyncStorage.removeItem('userID');
        }
        setIsLoading(false);
      }, 2000);
    } catch (err) {
      setIsLoading(false);
      console.log(err);
      throw new Error(err);
    }
  };
  const forgotPassword = async (userInput) => {
    try {
      const { email } = userInput;
      setIsLoading(true);
      const { data } = await Axios.post(`${BASE_URL}/users/forgotPassword`, {
        email,
      });
      console.log(data);
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.log(err);
      throw new Error(err);
    }
  };

  const getMealPlan = async (ID) => {
    try {
      setIsLoading(true);
      const { data } = await Axios.get(`${BASE_URL}/meals/getUserMeals/${ID}`);

      setIsLoading(false);
      return data.data[0];
    } catch (err) {
      setIsLoading(false);
      console.log(err);
      throw new Error(err);
    }
  };
  const getSmoothies = async (ID) => {
    try {
      setIsLoading(true);
      const { data } = await Axios.get(
        `${BASE_URL}/smoothies/getUserSmoothies/${ID}`
      );

      setIsLoading(false);
      return data.data[0];
    } catch (err) {
      setIsLoading(false);
      console.log(err);
      throw new Error(err);
    }
  };

  const initiatePlan = async (data) => {
    const { ID, amount } = data;
    try {
      setIsLoading(true);
      const { data } = await Axios.post(
        `${BASE_URL}/plans/initiatetransaction/${ID}`,
        { amount }
      );
      setIsLoading(false);
      console.log(data);
      return data;
    } catch (err) {
      setIsLoading(false);
      console.log(err);
      throw new Error(err);
    }
  };

  const updateUserData = async (data) => {
    const { email, profileData } = data;
    try {
      setIsLoading(true);
      const { data } = await Axios.post(`${BASE_URL}/users/addUserData`, {
        email,
        profileData,
      });
      setIsLoading(false);
      console.log(data);
      return data;
    } catch (error) {
      setIsLoading(false);
      console.log(err);
      throw new Error(err);
    }
  };

  const verifyPlan = async (ID) => {
    try {
      setIsLoading(true);
      const { data } = await Axios.post(
        `${BASE_URL}/plans/verifytransaction/${ID}`
      );
      setIsLoading(false);
      console.log(data);
      return data;
    } catch (err) {
      setIsLoading(false);
      console.log(err);
      throw new Error(err);
    }
  };

  const getFastingPlan = async (ID) => {
    const token = 'fkwuf28f23fhjjds';
    try {
      setIsLoading(true);
      const { data } = await Axios.get(
        `${BASE_URL}/fastingplan/getfastingplan/${ID}`,
        {
          token,
        }
      );
      setIsLoading(false);
      // console.log(data);
      return data;
    } catch (err) {
      setIsLoading(false);
      console.log(err);
      throw new Error(err);
    }
  };

  const hoursIntoFast = async ({ hoursUsed, ID }) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/fastingplan/hoursIntoFast`,
        {
          hoursUsed: hoursUsed,
          userId: ID,
        }
      );
      return data;
    } catch (err) {
      console.log(err);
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
      console.log(err);
      throw new Error(err);
    }
  };

  const getSmoothieByDate = async ({ selectedDay, id }) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/smoothies/getDateSmoothie`,
        {
          date: selectedDay,
          id,
        }
      );
      return data;
    } catch (err) {
      console.log(err);
      throw new Error(err);
    }
  };

  const getSuggestedWorkouts = async () => {
    try {
      const { data } = await Axios.get(
        `${BASE_URL}/workouts/suggested-workouts`,
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );
      return data;
    } catch (error) {
      throw new Error(error);
    }
  };

  const getHealthScore = async (id) => {
    try {
      const { data } = await Axios.get(
        `${BASE_URL}/healthscore/calculateHealthScore/${id}`
      );
      return data;
    } catch (error) {
      throw new Error(error);
    }
  };

  const getHealthScoreDay = async (id) => {
    try {
      const { data } = await Axios.get(
        `${BASE_URL}/healthscore/getHealthScoreDay/${id}`
      );
      return data;
    } catch (error) {
      throw new Error(error);
    }
  };

  const updateTask = async ({ task, id }) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/healthscore/updateTask/${id}`,
        {
          task,
        }
      );
      console.log(data);
      return data;
    } catch (error) {
      throw new Error(error);
    }
  };

  const saveUploadedImages = async ({ formData }) => {
    try {
      const { data } = await Axios.post(
        `${BASE_URL}/users/uploadImages`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          transformRequest: (data, headers) => {
            return data;
          },
        }
      );
      console.log(data);
      return data;
    } catch (error) {
      throw new Error(error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        index,
        setIndex,
        signUp,
        logout,
        userToken,
        setUserToken,
        loading,
        googleLoading,
        setGoogleLoading,
        signIn,
        forgotPassword,
        getMealPlan,
        getSmoothies,
        initiatePlan,
        verifyPlan,
        getFastingPlan,
        confirmOtpCode,
        registerUser,
        hoursIntoFast,
        getMealByDate,
        getSmoothieByDate,
        editProfile,
        getSuggestedWorkouts,
        getHealthScore,
        updateUserData,
        updateTask,
        steps,
        setSteps,
        getHealthScoreDay,
        saveUploadedImages,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
