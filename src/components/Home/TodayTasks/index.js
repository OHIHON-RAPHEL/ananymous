import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const TodayTasks = ({ textColor, innerTextColor }) => {
  return (
    <View style={styles.container}>
      <Text style={{ color: textColor, fontSize: 16, fontFamily: "PoppinsHeader" }}>Today's Tasks</Text>
      <View style={styles.tabsContainer}>
        <View style={styles.tasksTab}>
          <Text style={{ color: innerTextColor, fontSize: 12, zIndex: 1 }}>
            Fasting: 4/16 hrs
          </Text>
          <View style={[styles.tabOverlay, { width: '25%' }]}></View>
        </View>
        <View style={styles.tasksTab}>
          <Text style={{ color: innerTextColor, fontSize: 12,zIndex: 1 }}>
            Workout: 50%
          </Text>
          <View style={[styles.tabOverlay, {width: "50%"}]}></View>
        </View>
        <View style={styles.tasksTab}>
          <Text style={{ color: innerTextColor, fontSize: 12,zIndex: 1 }}>
            Meal Plan: 2/2
          </Text>
          <View style={[styles.tabOverlay, {width: "100%"}]}></View>
        </View>
      </View>
    </View>
  );
};

export default TodayTasks;

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    paddingHorizontal: 20,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 15,
  },
  tasksTab: {
    width: '32%',
    height: 32,
    backgroundColor: 'white',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tabOverlay: {
    position: 'absolute',
    backgroundColor: '#c4fddc',
    height: '100%',
    right: 0,
    borderRadius: 8,
  },
});
