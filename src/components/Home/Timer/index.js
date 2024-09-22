import { View, Text, Button } from "react-native";
import React, {
  useCallback,
  useContext,
  useEffect,
  useState,
  useRef,
} from "react";
import { StyleSheet, Alert } from "react-native";
import { AuthContext } from "../../../../utils/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { usePushNotifications } from "../../../../utils/UsePushNotification";
import registerForPushNotificationsAsync from "../../../../utils/notifications";
// import { Notifications } from "expo";

const TASK_NAME = "background-timer-task";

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
  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] = useState(undefined); // Remove the type annotation

  const notificationListener = useRef(); // Remove the type declaration
  const responseListener = useRef(); // Remove the type declaration
  // const {expoPushToken, notification} = usePushNotifications()

  // const data = JSON.stringify(notification,undefined,2)

  // let [countDown, setCountDown] = useState(3);

  // // Task checkers
  // const [paused, setPaused] = useState(true);
  // const [isRunning, setIsRunning] = useState(false);
  // const [fasting, setFasting] = useState(false);
  // const [doneFasting, setDoneFasting] = useState(false);

  async function sendPushNotification(expoPushToken, fastingMessage) {
    const message = {
      to: expoPushToken,
      sound: "default",
      title: "Fasting plan notification",
      body: fastingMessage,
      data: { someData: "goes here" },
    };

    await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-encoding": "gzip, deflate",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message),
    });
  }

  useEffect(() => {
    registerForPushNotificationsAsync()
      .then((token) => setExpoPushToken(token ?? ""))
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
    const fetchData = async () => {
      try {
        let ID = await AsyncStorage.getItem("userID");
        const planData = await getFastingPlan(ID);
        setHours(planData.data.fastingHours);
        setHoursMins(planData.data.fastingHours * 3600);
        const countDownValue = planData.data.fastingHours * 3600;
        setCountDown(countDownValue);
        await AsyncStorage.setItem("countDown", JSON.stringify(countDownValue));
        setFastingHours(planData.data.fastingHours);
        setFiveSecUsed(5 / 3600);
        setNineHoursUsed(fastingHours - 9);
        setOneHourRemaining(fastingHours - (fastingHours - 1));
        // console.log(fiveSecUsed)
        // console.log(fastingHours)
        // console.log(nineHoursUsed)
        // console.log(oneHourRemaining)
        // console.log(hours)
        // console.log(hoursMins)
        // console.log(countDown)
        // console.log(planData)
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    setHours(Math.floor((countDown / (1 * 60 * 60)) % 24));
    setMinutes(Math.floor((countDown / 1 / 60) % 60));
    setSeconds(Math.floor((countDown / 1) % 60));
  }, [countDown]);

  const checkHoursIntoFast = async (hoursUsed) => {
    try {
      const ID = await AsyncStorage.getItem("userID");
      const hoursPlanData = await hoursIntoFast({ hoursUsed, ID });
      console.log(hoursPlanData.message);
      const fastingMessage = hoursPlanData.message
      await sendPushNotification(expoPushToken,fastingMessage);
      // await Notifications.scheduleNotificationAsync({
      //   content: {
      //     title: "Fasting Plan Notification",
      //     body: hoursPlanData.message,
      //     data: { hoursUsed },
      //   },
      //   trigger: { seconds: 1 }, // Trigger after 1 second
      // });
      // Alert.alert(
      //   "Fasting plan Notification",
      //   hoursPlanData.message,
      //   [
      //     {
      //       text: "OK",
      //       onPress: () => console.log("OK Pressed"),
      //     },
      //   ],
      //   { cancelable: false }
      // );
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
            return fastingHours;
          }
          // if (prev === fiveSecUsed){
          //   Alert.alert(
          //     "Fasting plan activated",
          //     "Harness the benefits of fasting: improved energy, mental clarity, and a step closer to your weight loss goals.",
          //     [
          //       {
          //         text: "OK",
          //         onPress: () => console.log("OK Pressed"),
          //       },
          //     ],
          //     { cancelable: false }
          //   );
          // }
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
    fontFamily: "PoppinsHeader",
    fontSize: 45,
  },
});

export default Timer;
