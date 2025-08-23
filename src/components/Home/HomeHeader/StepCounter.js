// StepCounter.jsx
import React, { useEffect, useContext, useRef } from 'react';
import { StyleSheet, Text, View, AppState } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Accelerometer } from 'expo-sensors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { AuthContext } from '../../../../utils/AuthContext';

const MILESTONES = [
  1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000,
];

const dayKeyOf = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;

const storageKeyForMilestones = (userId) =>
  `steps:milestones:${userId}:${dayKeyOf()}`;

export default function StepCounter({
  innerTextColor = '#111',
  textColor = '#fff',
  sampleIntervalMs = 30,
  kFactor = 3.2,
  hysteresis = 0.15,
  minStepIntervalMs = 280,
  debug = false,
}) {
  const {
    user,
    steps = 0,
    addSteps,
    updateStepCount,
  } = useContext(AuthContext);

  // ---- step detection refs (unchanged) ----
  const subRef = useRef(null);
  const appStateRef = useRef(AppState.currentState);

  const calSamplesRef = useRef([]);
  const calibratedRef = useRef(false);
  const meanRef = useRef(0);
  const stdRef = useRef(0);
  const thresholdRef = useRef(1.2);

  const armedRef = useRef(true);
  const lastStepTsRef = useRef(0);

  // ---- milestone tracking refs ----
  const completedSetRef = useRef(new Set()); // milestones completed today
  const processingRef = useRef(false); // re-entry guard while calling API

  // Load today's completed milestones for this user
  useEffect(() => {
    (async () => {
      completedSetRef.current = new Set();
      if (!user?._id) return;
      try {
        const raw = await AsyncStorage.getItem(
          storageKeyForMilestones(user._id)
        );
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr)) completedSetRef.current = new Set(arr);
        }
      } catch {}
    })();
  }, [user?._id]);

  const persistCompleted = async () => {
    if (!user?._id) return;
    try {
      await AsyncStorage.setItem(
        storageKeyForMilestones(user._id),
        JSON.stringify(Array.from(completedSetRef.current))
      );
    } catch {}
  };

  const magOf = (x, y, z) => Math.sqrt(x * x + y * y + z * z);

  const startCalibration = () => {
    calibratedRef.current = false;
    calSamplesRef.current = [];
    setTimeout(() => {
      const arr = calSamplesRef.current;
      if (arr.length < 10) {
        calibratedRef.current = true;
        thresholdRef.current = 1.25;
        return;
      }
      const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
      const variance =
        arr.reduce((a, b) => a + (b - mean) * (b - mean), 0) / arr.length;
      const std = Math.sqrt(variance);
      meanRef.current = mean;
      stdRef.current = std;
      thresholdRef.current = mean + kFactor * std;
      calibratedRef.current = true;
      if (debug) {
        console.log('[StepCounter] Calibrated:', {
          mean: mean.toFixed(3),
          std: std.toFixed(3),
          threshold: thresholdRef.current.toFixed(3),
        });
      }
    }, 1000);
  };

  const handleSample = ({ x, y, z }) => {
    const mag = magOf(x, y, z);

    if (!calibratedRef.current) {
      calSamplesRef.current.push(mag);
      return;
    }

    const now = Date.now();
    const thr = thresholdRef.current;

    if (armedRef.current) {
      if (mag > thr && now - lastStepTsRef.current > minStepIntervalMs) {
        lastStepTsRef.current = now;
        armedRef.current = false;
        addSteps?.(1);
        if (debug)
          console.log('[StepCounter] STEP', {
            mag: mag.toFixed(3),
            thr: thr.toFixed(3),
          });
      }
    } else {
      if (mag < thr - hysteresis) {
        armedRef.current = true;
      }
    }
  };

  const subscribe = () => {
    Accelerometer.setUpdateInterval(sampleIntervalMs);
    if (!subRef.current)
      subRef.current = Accelerometer.addListener(handleSample);
  };

  const unsubscribe = () => {
    if (subRef.current) {
      subRef.current.remove();
      subRef.current = null;
    }
  };

  // Sensor lifecycle
  useEffect(() => {
    startCalibration();
    subscribe();

    const appSub = AppState.addEventListener('change', (state) => {
      if (appStateRef.current === state) return;
      appStateRef.current = state;
      if (state === 'active') {
        startCalibration();
        subscribe();
      } else {
        unsubscribe();
      }
    });

    return () => {
      unsubscribe();
      appSub && appSub.remove();
    };
  }, [
    sampleIntervalMs,
    minStepIntervalMs,
    kFactor,
    hysteresis,
    debug,
    addSteps,
  ]);

  // === Milestone watcher ===
  useEffect(() => {
    if (!user?._id || !updateStepCount) return;
    if (processingRef.current) return;

    // Find any milestones newly reached that we haven't sent yet
    const toSend = MILESTONES.filter(
      (m) => steps >= m && !completedSetRef.current.has(m)
    );
    if (toSend.length === 0) return;

    // process sequentially to avoid overlap
    (async () => {
      processingRef.current = true;
      try {
        for (const m of toSend) {
          try {
            const res = await updateStepCount({
              countsCompleted: m,
              id: user._id,
            });
            // mark as done locally
            completedSetRef.current.add(m);
            await persistCompleted();

            const msg =
              (res && (res.message || res?.data?.message)) ||
              `Great job! You just reached ${m.toLocaleString()} steps 🎉`;

            // local notification (immediate)
            try {
              await Notifications.scheduleNotificationAsync({
                content: { title: 'Steps Milestone', body: msg },
                trigger: null, // fire now
              });
            } catch (e) {
              if (debug) console.log('Notification error', e?.message || e);
            }
          } catch (e) {
            if (debug)
              console.log(`updateStepCount(${m}) failed:`, e?.message || e);
            // if API fails, do NOT mark as completed; it will retry when steps change again
          }
        }
      } finally {
        processingRef.current = false;
      }
    })();
  }, [steps, user?._id, updateStepCount, debug]);

  return (
    <View style={styles.container}>
      <View style={styles.stepContainer}>
        <Text
          style={{
            textAlign: 'center',
            color: innerTextColor,
            fontSize: 11,
            fontWeight: 'bold',
          }}
        >
          {steps}
        </Text>
      </View>
      <View style={styles.legContainer}>
        <Text
          style={{
            color: textColor,
            fontSize: 11,
            fontFamily: 'PoppinsHeader',
          }}
        >
          10k
        </Text>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name='shoe-print'
            size={15}
            style={{ color: textColor }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 100,
    height: 23,
    backgroundColor: 'white',
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepContainer: { width: '40%' },
  legContainer: {
    width: '60%',
    height: '100%',
    backgroundColor: 'red',
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  iconContainer: {
    height: 21,
    width: 21,
    padding: 3,
    backgroundColor: 'black',
    borderRadius: 50,
  },
});
