import { StyleSheet, View, Button, Text } from "react-native";
import Navigator from "./src/navigation";
import { useFonts } from "expo-font";
import { useCallback, useEffect, useState } from "react";
import * as SplashScreen from "expo-splash-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RootSiblingParent } from "react-native-root-siblings";
import Toast from "react-native-toast-message";
import { StatusBar } from "react-native";

SplashScreen.preventAutoHideAsync();
export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    "Poppins": require("./assets/fonts/Poppins.ttf"),
    "PoppinsHeader": require("./assets/fonts/PoppinsHeader.ttf"),
  });

  StatusBar.setHidden(true);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;                   
  }

  return (
    
    <RootSiblingParent> 
      <View style={styles.container} onLayout={onLayoutRootView}>
        <Navigator /> 
   
        <Toast />
      </View>
    </RootSiblingParent>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
});
