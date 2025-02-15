import { View, Text, Button } from 'react-native';
import React, { useContext, useEffect, useState, useRef } from 'react';
import { StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../../../../utils/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import registerForPushNotificationsAsync from '../../../../utils/notifications';
import { AppState } from 'react-native';
// import { Notifications } from "expo";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const Timer = ({
  textColor,
  countDown,
  setCountDown,
  paused,
  setPaused,
  setIsRunning,
  setFasting,
  setDoneFasting,
  setMessage,
  wasRunning,
  setWasRunning,
}) => {
  const { getFastingPlan, hoursIntoFast } = useContext(AuthContext);
  let [seconds, setSeconds] = useState(0);
  let [minutes, setMinutes] = useState(0);
  let [hours, setHours] = useState(0);
  let [hoursMins, setHoursMins] = useState(0);
  const [fastingHours, setFastingHours] = useState(0);
  const [fiveSecUsed, setFiveSecUsed] = useState(0);
  const [nineHoursUsed, setNineHoursUsed] = useState(0);
  const [oneHourRemaining, setOneHourRemaining] = useState(0);
  const [expoPushToken, setExpoPushToken] = useState('');
  const [notification, setNotification] = useState(undefined);
  const appState = useRef(AppState.currentState);

  const countDownRef = useRef(countDown);

  countDownRef.current = countDown;

  const notificationListener = useRef();
  const responseListener = useRef();

  async function sendPushNotification(expoPushToken, fastingMessage) {
    const message = {
      to: expoPushToken,
      sound: 'default',
      title: 'Fasting plan notification',
      body: fastingMessage,
      data: { someData: 'goes here' },
    };

    await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Accept-encoding': 'gzip, deflate',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(message),
    });
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        let ID = await AsyncStorage.getItem('userID');
        const planData = await getFastingPlan(ID);
        const fastingHours = planData.data.fastingHours;

        const hoursMins = fastingHours * 3600;
        // Check if there's a saved countDown and time
        const [savedCountDown, savedTime, savedWasRunning] = await AsyncStorage.multiGet([
          'countDown',
          'backgroundTime',
          'wasRunning'
        ]);
  
        let initialCountDown = hoursMins;
        let storedTime = Date.now();

        if (savedCountDown[1] && savedTime[1]) {
          const parsedCountDown = parseInt(savedCountDown[1], 10);
          const parsedTime = parseInt(savedTime[1], 10);
          
          if (!isNaN(parsedCountDown) && !isNaN(parsedTime)) {
            const elapsedSeconds = Math.floor((Date.now() - parsedTime) / 1000);
            initialCountDown = Math.max(parsedCountDown - elapsedSeconds, 0);
            storedTime = parsedTime;
          }
        }
  
        // Restore running state
        if (savedWasRunning[1] === 'true' && initialCountDown > 0) {
          setWasRunning(true);
          setPaused(false); // <-- Change paused to false so the timer resumes
          setIsRunning(true);
        }

        setCountDown(initialCountDown);
        
        await AsyncStorage.multiSet([
          ['countDown', JSON.stringify(initialCountDown)],
          ['backgroundTime', JSON.stringify(storedTime)],
          ['wasRunning', savedWasRunning[1] || 'false']
        ]);

        setFastingHours(planData.data.fastingHours);
        setFiveSecUsed(5 / 3600);
        setNineHoursUsed(fastingHours - 9);
        setOneHourRemaining(fastingHours - (fastingHours - 1));
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const handleAppStateChange = async (nextAppState) => {
      if (nextAppState === 'background') {
        await AsyncStorage.multiSet([
          ['countDown', JSON.stringify(countDownRef.current)],
          ['backgroundTime', JSON.stringify(Date.now())],
          ['wasRunning', JSON.stringify(!paused)],
        ]);
      } 
      else if (appState.current === 'background' && nextAppState === 'active') {
        const [savedCountDown, savedTime, savedWasRunning] = await AsyncStorage.multiGet([
          'countDown',
          'backgroundTime',
          'wasRunning'
        ]);
  
        if (savedCountDown[1] && savedTime[1]) {
          const parsedCountDown = parseInt(savedCountDown[1], 10);
          const parsedTime = parseInt(savedTime[1], 10);
          const elapsedSeconds = Math.floor((Date.now() - parsedTime) / 1000);
          const newCountDown = Math.max(parsedCountDown - elapsedSeconds, 0);
  
          setCountDown(newCountDown);
          
          if (savedWasRunning[1] === 'true' && newCountDown > 0) {
            setWasRunning(true);
            setPaused(false); // <-- Change paused to false so the timer resumes immediately
            setIsRunning(true);
          }
        }
      }
      
      appState.current = nextAppState;
    };
  
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription.remove();
  }, [paused]);

  useEffect(() => {
    countDownRef.current = countDown;
  }, [countDown]);

  useEffect(() => {
    registerForPushNotificationsAsync()
      .then((token) => setExpoPushToken(token ?? ''))
      .catch((error) => setExpoPushToken(`${error}`));

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        setNotification(notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log(response);
      });

    return () => {
      notificationListener.current &&
        Notifications.removeNotificationSubscription(
          notificationListener.current
        );
      responseListener.current &&
        Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  useEffect(() => {
    setHours(Math.floor((countDown / (1 * 60 * 60)) % 24));
    setMinutes(Math.floor((countDown / 1 / 60) % 60));
    setSeconds(Math.floor((countDown / 1) % 60));
  }, [countDown]);

  const checkHoursIntoFast = async (hoursUsed) => {
    try {
      const ID = await AsyncStorage.getItem('userID');
      const hoursPlanData = await hoursIntoFast({ hoursUsed, ID });
      const fastingMessage = hoursPlanData.message;
      await sendPushNotification(expoPushToken, fastingMessage);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    let createdClock;
    if (paused === false) {
      createdClock = setInterval(() => {
        setPaused((prev) => {
          if (prev === true) {
            clearInterval(createdClock);
            return true;
          }
          return prev;
        });
        setCountDown((prev) => {
          if (prev === 1) {
            clearInterval(createdClock);
            setIsRunning(false);
            setPaused(true);
            setFasting(false);
            setDoneFasting(true);
            AsyncStorage.multiSet([
              ['countDown', JSON.stringify(fastingHours * 3600)],
              ['wasRunning', 'false']
            ]);
            return fastingHours;
          }
          if (parseFloat((fastingHours - prev / 3600).toFixed(4)) === 0.0014) {
            checkHoursIntoFast(0.0014);
          }
          if (prev / 3600 === nineHoursUsed) {
            checkHoursIntoFast(9);
          }
          if (prev / 3600 === oneHourRemaining) {
            checkHoursIntoFast(1);
          }
          if (prev === 1) {
            checkHoursIntoFast(0);
          }
          return prev - 1;
        });
      }, 1000);
    }
  }, [paused]);

  return (
    <View style={styles.container}>
      <Text style={[styles.timer, { color: textColor }]}>{`${
        hours < 10 ? `0${hours}` : hours
      }:${minutes < 10 ? `0${minutes}` : minutes}:${
        seconds < 10 ? `0${seconds}` : seconds
      }`}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginLeft: 20,
    marginTop: 20,
  },
  timer: {
    fontFamily: 'PoppinsHeader',
    fontSize: 45,
  },
});

export default Timer;
