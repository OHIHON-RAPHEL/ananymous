import { useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { AuthContext } from "../../../../utils/AuthContext";
import { useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";

const OtpCodeButton = ({ otpCode, setOtpCode, setIsInputEmpty }) => {
  const navigation = useNavigation();
  const { confirmOtpCode, loading } = useContext(AuthContext);

  const sendOtpCode = async () => {
    try {
      if (!otpCode) {
        setIsInputEmpty(false);
        return;
      } else {
        setIsInputEmpty(true);
      }
      let temporaryUserDataString = await AsyncStorage.getItem(
        "temporaryUserData"
      );

      // Parse the string back to an object
      let temporaryUserData = JSON.parse(temporaryUserDataString);
      const userData = {
        email: temporaryUserData.email,
        name: temporaryUserData.name,
        phoneNumber: temporaryUserData.phoneNumber,
        password: temporaryUserData.password,
        otpCode: otpCode
      }
      console.log(userData)
      await confirmOtpCode(userData);
      Toast.show({
        type: 'success',
        text1: "you have successfully been registered"
      })
      navigation.navigate('Welcome');
      setOtpCode("");
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: err.message
      });
    }
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={sendOtpCode}
        android_ripple={styles.ripple}
      >
        <Text style={styles.buttonTitle}>
          {loading ? <ActivityIndicator color="black" /> : "Enter Otp Code"}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
  },
  button: {
    backgroundColor: "white",
    width: "50%",
    // height: '25%',
    paddingTop: 12,
    paddingRight: 10,
    paddingBottom: 12,
    paddingLeft: 10,
    borderRadius: 50,
    marginHorizontal: "25%",
    justifyContent: "center",
  },
  ripple: {
    color: "black",
    borderless: false,
  },
  buttonTitle: {
    color: "black",
    textTransform: "uppercase",
    textAlign: "center",
    fontSize: 13,
    fontWeight: "700",
    // marginTop: 12,
    fontFamily: "Poppins",
  },
});

export default OtpCodeButton;
