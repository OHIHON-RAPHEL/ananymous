import {
  StyleSheet,
  Text,
  View,
  Animated,
  Dimensions,
  Easing,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useEffect, useRef } from "react";
import Dropdown from "./Dropdown";
import {
  AnimatedCircularProgress,
  CircularProgress,
} from "react-native-circular-progress";
import { useNavigation } from "@react-navigation/native";

const { width, height } = Dimensions.get("window");

const GeneratingPlan = ({ counter, setCounter }) => {
  const navigation = useNavigation()
  const progressRef = useRef(null);

  // useEffect(() => {
  //   const animate = () => {
  //     if (progressRef.current) {
  //       progressRef.current.reAnimate(0, 100, 3000);
  //     }
  //   };

  //   const interval = setInterval(animate, 3000);

  //   // const timeout = setTimeout(() => {
  //   //   navigation.navigate('fitHome'); // Replace 'NextPage' with the target page name
  //   // }, 20000);

  //   return () => {
  //     clearInterval(interval);
  //     clearTimeout(timeout); // Clear timeout if the component unmounts
  //   };
  // }, [navigation]);


  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <Text style={styles.title}>
        WE'RE ARE <Text style={styles.titleSpan}>GENERATING</Text> YOUR PERSONAL
        PLAN...
      </Text>
      <View style={styles.ringContainer}>
        <AnimatedCircularProgress
          ref={progressRef}
          size={270}
          width={30}
          fill={0}
          tintColor="#f2a412"
          backgroundColor="white"
          // padding={10}
          duration={3000}
          lineCap="round"
          easing={Easing.out(Easing.linear)}
        />
      </View>
      <Dropdown />
    </KeyboardAvoidingView>
  );
};

export default GeneratingPlan;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "black",
    height: "100%",
    paddingTop: 50,
    paddingHorizontal: 30,
  },
  ringContainer: {
    // flex: 1,
    alignItems: "center",
    marginTop: 30,
  },
  ring: {
    width: width / 2,
    height: width / 2,
    borderWidth: 10,
    marginTop: 30,
    borderColor: "#f2a412",
    borderRadius: width / 4,
  },
  title: {
    fontFamily: "PoppinsHeader",
    fontSize: 26,
    fontWeight: "700",
    color: "white",
    marginBottom: 10,
    textAlign: "center",
  },
  titleSpan: {
    color: "#f2a412",
  },
});
