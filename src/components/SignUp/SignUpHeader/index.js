import { View, Text, StyleSheet, Pressable } from "react-native";
// import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
// import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native";

const SignUpHeader = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {/* //FontAwesome */}
      <Pressable
        style={styles.leftAngleContainer}
        onPress={() => navigation.navigate("SignIn")}
      >
        {/* <FontAwesomeIcon
          icon={faAngleLeft}
          size={25}
          style={styles.leftAngle}
        /> */}
        <FontAwesome name="angle-left" size={25} style={styles.leftAngle} />
      </Pressable>
      <Text style={styles.title}>Sign Up</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "black",
    paddingTop: 40,
    paddingLeft: 20,
    alignItems: "center",
    gap: 10,
  },
  // leftAngleContainer: {
  //   // backgroundColor: 'yellow',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   width: 40,
  //   height: 35,
  //   // fontFamily: 'PoppinsHeader',
  // },
  leftAngle: {
    // marginTop: '7%',
    color: "white",
  },
  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginTop: "1%",
    fontFamily: "PoppinsHeader",
  },
});

export default SignUpHeader;
