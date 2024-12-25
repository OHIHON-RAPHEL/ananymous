import {
  View,
  Text,
  Pressable,
  StyleSheet,
  LayoutAnimation,
  UIManager,
} from "react-native";
// import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
// import { faCheck } from "@fortawesome/free-solid-svg-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Platform } from "react-native";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const Tab = ({ title, tabBackground, active }) => {
  return (
    <Pressable
      style={[
        styles.tabContainer,
        {
          backgroundColor: tabBackground,
          width: active ? "24%" : "20%",
          height: active ? 83 : 70,
        },
      ]}
      // onPress={() => {
      //   LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

      //   const setReturnValue = returnKey => {
      //     const defaultValue = {
      //       a: false,
      //       b: false,
      //       c: false,
      //       d: false,
      //       e: false,
      //     };
      //     return {
      //       ...defaultValue,
      //       [returnKey]: true,
      //     };
      //   };

      //   setGrades(() => {
      //     if (name === 'a') return setReturnValue('a');
      //     if (name === 'b') return setReturnValue('b');
      //     if (name === 'c') return setReturnValue('c');
      //     if (name === 'd') return setReturnValue('d');
      //     if (name === 'e') return setReturnValue('e');
      //   });
      // }}
    >
      {active ? (
        <View style={styles.iconContainer}>
          {/* <FontAwesomeIcon
            style={{ color: tabBackground, marginLeft: 1.5 }}
            icon={faCheck}
            size={13}
          /> */}
          <FontAwesome
            name="check"
            size={13}
            style={{ color: tabBackground, marginLeft: 1.5 }}
          />
        </View>
      ) : (
        ""
      )}
      <Text
        style={[
          styles.tabTitle,
          {
            color: "black",

            fontFamily: active ? "PoppinsHeader" : "Poppins",
            textTransform: "capitalize",
          },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    position: "absolute",
    top: 7,
    right: 9,
    backgroundColor: "black",
    width: 15,
    height: 15,
    borderRadius: 30,
  },
  tabTitle: {
    fontSize: 25,
    textAlign: "left",
    // marginLeft: 15,
    // marginBottom: 10,
  },
});

export default Tab;
