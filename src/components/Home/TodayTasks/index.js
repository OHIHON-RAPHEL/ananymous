// TodayTasks.js
import { StyleSheet, Text, View, Pressable } from 'react-native';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../../../utils/AuthContext';
import Feather from '@expo/vector-icons/Feather';

const TodayTasks = ({
  textColor,
  innerTextColor,
  setTodaysTaskShow,
  activeFeature,
  setActiveFeature,
}) => {
  const navigation = useNavigation();
  const { user, getHealthScore, videoState, videoID } = useContext(AuthContext);

  const [healthData, setHealthData] = useState(null);
  const [loading, setLoading] = useState(false);
  const lastFetchAtRef = useRef(0);

  const percent = videoState?.[videoID]?.percent || 0;

  const fetchHealth = async (reason = 'init') => {
    if (!user?._id) return;
    const now = Date.now();
    // simple 1s debounce so rapid tab changes don't spam
    if (now - lastFetchAtRef.current < 1000) return;
    lastFetchAtRef.current = now;

    try {
      setLoading(true);
      const res = await getHealthScore(user._id);
      setHealthData(res?.currentUserHealthScore || null);
    } catch (err) {
      console.warn('getHealthScore failed:', err?.message || err);
    } finally {
      setLoading(false);
    }
  };

  // 1) Fetch once on mount (when user is ready)
  useEffect(() => {
    if (user?._id) fetchHealth('mount');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?._id]);

  // 2) Refetch when the route/screen gains focus
  useFocusEffect(
    React.useCallback(() => {
      fetchHealth('focus');
      return () => {};
    }, [])
  );

  // 3) Refetch when Meal Plan tab becomes active
  useEffect(() => {
    if (activeFeature === 'mealplan') fetchHealth('tabChange');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFeature]);

  // ------ Compute Meal Plan progress safely ------
  const { mealCount, totalMeals, mealOverlay } = useMemo(() => {
    const total = 4;
    let count = 0;

    const p = healthData || {};
    // Treat >0 as “completed”
    const pts = [
      p.firstMealPoint,
      p.secondMealPoint,
      p.snackPoint,
      p.weightlossPoint,
    ].map((v) => Number(v) || 0);

    count = pts.filter((v) => v > 0).length;

    // clamp to [0, 100]
    const pct = Math.max(0, Math.min(100, Math.round((count / total) * 100)));
    return {
      mealCount: count,
      totalMeals: total,
      mealOverlay: `${pct}%`,
    };
  }, [healthData]);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => navigation.navigate('taskScreen')}
        android_ripple={styles.ripple}
        style={{
          alignSelf: 'flex-start', // so underline wraps tightly to content
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            borderBottomWidth: 1,
            borderStyle: 'dotted',
            borderColor: textColor,
            paddingBottom: 0, // adds a small gap between text and line
          }}
        >
          <Text
            style={{
              color: textColor,
              fontSize: 16,
              fontFamily: 'PoppinsHeader',
            }}
          >
            Today's Tasks
          </Text>

          <FontAwesome6
            name='arrow-right-long'
            size={16}
            color='white'
            style={{ transform: [{ rotate: '-45deg' }] }}
          />
        </View>
      </Pressable>

      <View style={styles.tabsContainer}>
        <Pressable
          onPress={() => setActiveFeature('workout')}
          android_ripple={styles.ripple}
          style={[
            styles.tasksTab,
            activeFeature === 'workout' && {
              borderBottomColor: '#f2a412',
              borderWidth: 3,
            },
          ]}
        >
          <Text style={{ color: innerTextColor, fontSize: 12, zIndex: 1 }}>
            Workout: {percent}%
          </Text>
          <View
            style={[
              styles.tabOverlay,
              { width: `${Math.max(0, Math.min(100, percent))}%` },
            ]}
          />
        </Pressable>

        <Pressable
          onPress={() => setActiveFeature('mealplan')}
          android_ripple={styles.ripple}
          style={[
            styles.tasksTab,
            activeFeature === 'mealplan' && {
              borderBottomColor: '#f2a412',
              borderWidth: 3,
            },
          ]}
        >
          <Text style={{ color: innerTextColor, fontSize: 12, zIndex: 2 }}>
            {loading ? 'Meal Plan: …' : `Meal Plan: ${mealCount}/${totalMeals}`}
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
    marginTop: 20,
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
    overflow: 'hidden',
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
