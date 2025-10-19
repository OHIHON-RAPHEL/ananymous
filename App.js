import { StyleSheet, View, StatusBar } from "react-native";
import Navigator from "./src/navigation";
import { useFonts } from "expo-font";
import { useCallback } from "react";
import * as SplashScreen from "expo-splash-screen";
import { RootSiblingParent } from "react-native-root-siblings";
import Toast from "react-native-toast-message";
import { CopilotProvider } from "react-native-copilot";

// Keep the splash screen visible while we load fonts
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    "Poppins": require("./assets/fonts/Poppins.ttf"),
    "PoppinsHeader": require("./assets/fonts/PoppinsHeader.ttf"),
  });

  // Hide status bar for full-screen experience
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
      {/* 👇 CopilotProvider enables guided walkthroughs app-wide */}
      <CopilotProvider
        overlay="svg"
        tooltipStyle={{
          backgroundColor: "#000",
          borderRadius: 12,
          padding: 16,
        }}
        stepNumberTextColor="#fff"
        tooltipTextColor="#fff"
        arrowColor="#000"
        backdropColor="rgba(0,0,0,0.6)"
        svgMaskPath={({ size, position, canvasSize, currentStep }) => {
          let padding = 16, borderRadius = 20, offsetX = 0, offsetY = 0;

          // Per-step highlight customization
          switch (currentStep?.name) {
            case "tasks":
              padding = 410; borderRadius = 80; offsetY = -10; break;
            case "healthScore":
              padding = 25; borderRadius = 12; offsetY = 20; break;
            case "community":
              padding = 30; borderRadius = 30; offsetY = -40; break;
            case "coaches":
              padding = 15; borderRadius = 10; offsetX = 20; offsetY = 10; break;
          }

          // Geometry calculations for the highlight rectangle
          const left = position.x - padding + offsetX;
          const top = position.y - padding + offsetY;
          const width = size.x + padding * 2;
          const height = size.y + padding * 2;

          // SVG mask path
          return `
            M0,0H${canvasSize.x}V${canvasSize.y}H0V0Z
            M${left},${top}h${width}v${height}h-${width}z
          `;
        }}
      >
        <View style={styles.container} onLayout={onLayoutRootView}>
          <Navigator />
          <Toast />
        </View>
      </CopilotProvider>
    </RootSiblingParent>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
