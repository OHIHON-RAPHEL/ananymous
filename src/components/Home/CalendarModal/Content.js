import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
// import { useState } from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
// import { faXmark } from "@fortawesome/free-solid-svg-icons";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import CalendarListing from "./CalendarListing";

const Content = ({
  innerTextColor,
  textColor,
  backgroundColoring,
  innerBackgroundColoring,
  isCalendarModalVisible,
  setIsCalendarModalVisible,
  isLight,
  meal,
  setMeal,
  smoothie,
  setSmoothie,
  firstDate,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          style={[
            styles.title,
            {
              color: textColor,
            },
          ]}
        >
          Calendar
        </Text>
        <Pressable
          onPress={() => {
            setIsCalendarModalVisible(!isCalendarModalVisible);
          }}
        >
          {/* <FontAwesomeIcon
            icon={faXmark}
            size={25}
            style={[{ color: "gray" }]}
          /> */}
          <FontAwesome6 name="xmark" size={25}
            style={[{ color: "gray" }]} />
        </Pressable>
      </View>

      <View style={styles.contents}>
        <CalendarListing
          textColor={textColor}
          innerTextColor={innerTextColor}
          backgroundColoring={backgroundColoring}
          isLight={isLight}
          meal={meal}
          setMeal={setMeal}
          smoothie={smoothie}
          setSmoothie={setSmoothie}
          firstDate={firstDate}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    height: "45%",
    // backgroundColor: 'orange',
    // width: '100%',
    // height: '100%',
    // marginLeft: 25,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 25,
  },
  title: {
    fontSize: 18,
    marginTop: 4,
    fontFamily: "PoppinsHeader",
  },
  contents: {
    height: "75%",
    marginTop: 25,
  },
});

export default Content;
