// import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Button, Text } from "react-native";
import { Platform } from "react-native"
import Navigator from "./src/navigation";
// import { useFonts, Poppins_300Light } from '@expo-google-fonts/poppins';
import { useFonts } from "expo-font";
import { useCallback, useEffect, useState } from "react";
import * as SplashScreen from "expo-splash-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RootSiblingParent } from "react-native-root-siblings";
import Toast from "react-native-toast-message";
import { StatusBar } from "react-native";
// import * as Device from "expo-device";
// import * as Notifications from "expo-notifications";

// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: true,
//     shouldSetBadge: false,
//   }),
// });

SplashScreen.preventAutoHideAsync();
export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    "Poppins": require("./assets/fonts/Poppins.ttf"),
    "PoppinsHeader": require("./assets/fonts/PoppinsHeader.ttf"),
  });
  // const [expoPushToken, setExpoPushToken] = useState("");

  // useEffect(() => {
  //   console.log("Registering for push notifications");
  //   registerForPushNotificationsAsync()
  //     .then((token) => {
  //       console.log("token: ", token);
  //       setExpoPushToken(token);
  //     })
  //     .catch((err) => console.log(err));
  // });

  // async function registerForPushNotificationsAsync() {
  //   let token;

  //   if (Platform.OS === "android") {
  //     await Notifications.setNotificationChannelAsync("default", {
  //       name: "default",
  //       importance: Notifications.AndroidImportance.MAX,
  //       vibrationPattern: [0, 250, 250, 250],
  //       lightColor: "#FF231F7C",
  //     });
  //   }

  //   if (Device.isDevice) {
  //     const { status: existingStatus } =
  //       await Notifications.getPermissionsAsync();
  //     let finalStatus = existingStatus;
  //     if (existingStatus !== "granted") {
  //       const { status } = await Notifications.requestPermissionsAsync();
  //       finalStatus = status;
  //     }
  //     if (finalStatus !== "granted") {
  //       alert("Failed to get push token for push notification!");
  //       return;
  //     }
  //     // Learn more about projectId:
  //     // https://docs.expo.dev/push-notifications/push-notifications-setup/#configure-projectid
  //     token = (
  //       await Notifications.getExpoPushTokenAsync({
  //         projectId: "1b58f9a7-1aab-4df8-bb00-9057fc8ead8c",
  //       })
  //     ).data;
  //     console.log(token);
  //   } else {
  //     alert("Must use physical device for Push Notifications");
  //   }
  //   return token;
  // }

  StatusBar.setHidden(true);

  // useEffect(() => {
  //   AsyncStorage.clear()
  // })

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  // const sendNotifications = async () => {
  //   console.log("sending push notifications...");

  //   const message = {
  //     to: expoPushToken,
  //     sound: "default",
  //     title: "my first push notification",
  //     body: "this is my first push notification made with expo rn app",
  //   };

  //   await fetch("https://exp.host/--/api/v2/push/send", {
  //     method: "POST",
  //     headers: {
  //       host: "exp.host",
  //       accept: "application/json",
  //       "accept-encoding": "gzip, deflate",
  //       "content-type": "application/json",
  //     },
  //     body: JSON.stringify(message)
  //   });
  // };
  return (
    <RootSiblingParent>
      <View style={styles.container} onLayout={onLayoutRootView}>
        <Navigator />
        {/* <StatusBar style="auto" /> */}
        <Toast />
        {/* <Button title="send push notifications" onPress={sendNotifications} /> */}
      </View>
    </RootSiblingParent>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#fff',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
});
