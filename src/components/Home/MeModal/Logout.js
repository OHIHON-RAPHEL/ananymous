import { useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { AuthContext } from "../../../../utils/AuthContext";
import { useContext, useState } from "react";
import Toast from "react-native-root-toast";

const LogOut = ({ textColor, backgroundColoring }) => {
  const navigation = useNavigation();
  const { logout, userToken } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.button, { backgroundColor: backgroundColoring }]}
        onPress={async () => {
          try {
            setLoading(true);
            await logout();
            console.log('logging out')
            userToken === null && navigation.navigate("Start");
            setLoading(false);
          } catch (error) {
            setLoading(false);
            console.log(error);
          }
        }}
        android_ripple={styles.ripple}
      >
        <Text style={[styles.buttonTitle, { color: textColor }]}>
          {loading ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            "LOG OUT"
          )}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    top: 0,
  },
  button: {
    width: "100%",
    // height: '27%',
    padding: 14,
    borderRadius: 20,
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
});

export default LogOut;
