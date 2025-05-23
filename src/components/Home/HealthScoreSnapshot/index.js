import { StyleSheet, Text, View } from "react-native";
import React from "react";
import HealthScore from "../../../screens/BottomScreen/HealthScore/HealthScore";
import StepScore from "../../../screens/BottomScreen/HealthScore/StepScore";
import ScheduleScore from "../../../screens/BottomScreen/HealthScore/ScheduleScore";

const HealthScoreSnapshot = ({
  textColor,
  innerTextColor,
  isCalendarModalVisible,
  setIsCalendarModalVisible,
}) => {
  return (
    <View style={styles.container}>
      <Text
        style={{ color: textColor, fontSize: 16, fontFamily: "PoppinsHeader" }}
      >
        Health Score Snapshot
      </Text>
      <View style={styles.scoreContainer}>
        <HealthScore innerTextColor={innerTextColor} />
        <StepScore innerTextColor={innerTextColor} />
        <ScheduleScore
          isCalendarModalVisible={isCalendarModalVisible}
          setIsCalendarModalVisible={setIsCalendarModalVisible}
        />
      </View>
    </View>
  );
};

export default HealthScoreSnapshot;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  scoreContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
});
