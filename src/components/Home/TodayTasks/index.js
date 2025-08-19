import { StyleSheet, Text, View, Animated, Pressable } from 'react-native';
import React, { useContext, useEffect, useRef, useState } from 'react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../../../utils/AuthContext';

const TodayTasks = ({ textColor, innerTextColor, setTodaysTaskShow, activeFeature,setActiveFeature }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const navigation = useNavigation()

  const { user, getHealthScore, videoState, videoID } = useContext(AuthContext);
  const [healthData, setHealthData] = useState(null);

  const percent = videoState?.[videoID]?.percent || 0;

  // 1️⃣ Fetch today's health score once on mount
  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const res = await getHealthScore(user._id);
        setHealthData(res.currentUserHealthScore);
      } catch (err) {
        console.warn(err);
      }
    })();
  }, [user]);

  // 2️⃣ Compute Meal Plan progress (4 possible items)
  let mealCount = 0;
  if (healthData) {
    const pts = [
      healthData.firstMealPoint,
      healthData.secondMealPoint,
      healthData.snackPoint,
      healthData.weightlossPoint
    ];
    mealCount = pts.filter(p => p > 0).length;
  }
  const totalMeals = 4;
  const mealOverlay = `${(mealCount / totalMeals) * 100}%`;
  return (
    <View style={styles.container}>
      <Pressable style={{flexDirection: 'row',alignItems: 'center',gap: 10}} onPress={() => navigation.navigate('taskScreen')} android_ripple={styles.ripple}>
        <Text
          style={{
            color: textColor,
            fontSize: 16,
            fontFamily: 'PoppinsHeader'
          }}
        >
          Today's Tasks
        </Text>
        <FontAwesome6 name="arrow-right-long" size={18} color="white" />
      </Pressable>
      <View style={styles.tabsContainer}>
        {/* <Pressable onPress={()=> setActiveFeature('fasting')} android_ripple={styles.ripple} style={[styles.tasksTab, activeFeature === "fasting" && {borderBottomColor: "#f2a412",borderWidth: 3}]}>
          <Text style={{ color: innerTextColor, fontSize: 12, zIndex: 1 }}>
            Fasting: 4/16 hrs
          </Text>
          <View style={[styles.tabOverlay, { width: '25%' }]}></View>
        </Pressable> */}
        <Pressable onPress={()=> setActiveFeature('workout')} android_ripple={styles.ripple} style={[styles.tasksTab, activeFeature === "workout" && {borderBottomColor: "#f2a412",borderWidth: 3}]}>
          <Text style={{ color: innerTextColor, fontSize: 12, zIndex: 1 }}>
            Workout: {percent}%
          </Text>
          <View style={[styles.tabOverlay, { width: `${percent}%` }]}></View>
        </Pressable>
        <Pressable
          onPress={() => setActiveFeature('mealplan')}
          android_ripple={styles.ripple}
          style={[
            styles.tasksTab,
            activeFeature === 'mealplan' && {
              borderBottomColor: '#f2a412',
              borderWidth: 3
            }
          ]}
        >
          <Text style={{ color: innerTextColor, fontSize: 12, zIndex: 1 }}>
            Meal Plan: {mealCount}/{totalMeals}
          </Text>
          <View style={[styles.tabOverlay, { width: mealOverlay }]} />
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
    width: '48%',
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
