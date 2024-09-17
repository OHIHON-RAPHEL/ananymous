import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";

const CalendarTabTwo = ({
  isCalendarModalVisible,
  setIsCalendarModalVisible,
  textColor,
  innerTextColor
}) => {
  return (
    <Pressable
      onPress={() => {
        setIsCalendarModalVisible(!isCalendarModalVisible);
      }}
      android_ripple={styles.ripple}
      style={[styles.calendarTabTwo, {backgroundColor: textColor}]}
    >
      <View style={styles.container}>
        <View style={styles.imgContainer}>
          <Image
            style={{width: '100%', height: '100%', tintColor: innerTextColor}}
            source={{ uri: "https://res.cloudinary.com/duuzix1zh/image/upload/v1726515707/checkCalendarImg_jf1l9a.png" }}
            alt="check calendar image"
          />
        </View>
        <Text style={{ marginTop: 8, fontWeight: 600, color: innerTextColor }}>Check calendar</Text>
      </View>
    </Pressable>
  );
};

export default CalendarTabTwo;

const styles = StyleSheet.create({
  calendarTabTwo: {
    height: "100%",
    width: "47%",
    backgroundColor: "white",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    width: "100%",
    height: "100%",
  },
  ripple: {
    color: "black",
    borderless: false,
  },
  imgContainer: {
    width: "40%",
    height: "40%",
  },
  img: {
    width: "100%",
    height: "100%",
  },
});
