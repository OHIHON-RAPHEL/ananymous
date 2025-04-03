import { StyleSheet, Text, View, Animated, Pressable } from 'react-native';
import React, { useRef } from 'react';

const TodayTasks = ({ textColor, innerTextColor, setTodaysTaskShow, activeFeature,setActiveFeature }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };
  return (
    <View style={styles.container}>
      <Pressable onPress={() => setTodaysTaskShow(true)} android_ripple={styles.ripple}>
        <Text
          style={{
            color: textColor,
            fontSize: 16,
            fontFamily: 'PoppinsHeader',
          }}
        >
          {"Today's Tasks >>"}
        </Text>
      </Pressable>
      <View style={styles.tabsContainer}>
        <Pressable onPress={()=> setActiveFeature('fasting')} android_ripple={styles.ripple} style={[styles.tasksTab, activeFeature === "fasting" && {borderBottomColor: "#f2a412",borderWidth: 3}]}>
          <Text style={{ color: innerTextColor, fontSize: 12, zIndex: 1 }}>
            Fasting: 4/16 hrs
          </Text>
          <View style={[styles.tabOverlay, { width: '25%' }]}></View>
        </Pressable>
        <Pressable onPress={()=> setActiveFeature('workout')} android_ripple={styles.ripple} style={[styles.tasksTab, activeFeature === "workout" && {borderBottomColor: "#f2a412",borderWidth: 3}]}>
          <Text style={{ color: innerTextColor, fontSize: 12, zIndex: 1 }}>
            Workout: 50%
          </Text>
          <View style={[styles.tabOverlay, { width: '50%' }]}></View>
        </Pressable>
        <Pressable onPress={()=> setActiveFeature('mealplan')} android_ripple={styles.ripple} style={[styles.tasksTab, activeFeature === "mealplan" && {borderBottomColor: "#f2a412",borderWidth: 3}]}>
          <Text style={{ color: innerTextColor, fontSize: 12, zIndex: 1 }}>
            Meal Plan: 2/2
          </Text>
          <View style={[styles.tabOverlay, { width: '100%' }]}></View>
        </Pressable>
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
  ripple: {
    color: 'grey',
    borderless: false,
  },
});
