import { useNavigation } from "@react-navigation/native";
import { useContext } from "react";
import { View, Text, StyleSheet, Pressable, Linking } from "react-native";
import { AuthContext } from "../../../../utils/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

const JoinPrivateClassBtn = ({ verified, textColor, backgroundColoring }) => {
  const navigation = useNavigation();
  const { initiatePlan } = useContext(AuthContext);

  const activatePrivateClassPlan = async () => {
    try {
      let ID = await AsyncStorage.getItem("userID");
      const planData = await initiatePlan({ ID, amount: 10000 });
      console.log(planData.message);
      Linking.openURL(planData.data.authorization_url);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.button, { backgroundColor: backgroundColoring }]}
        onPress={activatePrivateClassPlan}
        android_ripple={styles.ripple}
      >
        <Text style={[styles.buttonTitle, { color: textColor }]}>
          JOIN PRIVATE CLASS NOW (₦10,000)
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  button: {
    width: "100%",
    // height: '27%',
    padding: 20,
    borderRadius: 50,
    marginRight: "5%",
    justifyContent: "center",
  },
  ripple: {
    color: "white",
    borderless: false,
  },
  buttonTitle: {
    textTransform: "uppercase",
    textAlign: "center",
    fontSize: 13,
    fontFamily: "Poppins",
    fontWeight: "500",
  },
  hidden: {
    display: "hidden",
  },
});

export default JoinPrivateClassBtn;
