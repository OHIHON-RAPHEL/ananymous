import React, { useEffect, useContext, useRef } from 'react';
import { StyleSheet, Text, View, AppState } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Accelerometer } from 'expo-sensors';
import { AuthContext } from '../../../../utils/AuthContext';

export default function StepCounter({
  innerTextColor = '#111',
  textColor = '#fff',
  sensitivity = 0.25,          // lower = more sensitive (try 0.9–1.2)
  minStepIntervalMs = 300,    // debounce between steps
  sampleIntervalMs = 30       // sensor sample rate (ms)
}) {
  const { steps = 0, setSteps } = useContext(AuthContext);

  const lastStepTsRef = useRef(0);
  const emaRef = useRef(null);        // baseline (magnitude EMA)
  const subRef = useRef(null);
  const appStateRef = useRef(AppState.currentState);
  const wasBelowRef = useRef(true);   // for threshold crossing

  // one stable handler used on every subscription
  const handleSample = ({ x, y, z }) => {
    const mag = Math.sqrt(x * x + y * y + z * z); // total acceleration (g)
    // build/update baseline (low-pass) and high-pass component
    const alpha = 0.04; // higher = baseline adapts faster
    if (emaRef.current == null) emaRef.current = mag;
    else emaRef.current = (1 - alpha) * emaRef.current + alpha * mag;

    const high = mag - emaRef.current; // “impact” component

    // Count only when crossing from below -> above threshold + debounce
    const now = Date.now();
    const crossedUp = wasBelowRef.current && high > sensitivity;
    if (crossedUp && now - lastStepTsRef.current > minStepIntervalMs) {
      lastStepTsRef.current = now;
      setSteps && setSteps(prev => (typeof prev === 'number' ? prev + 1 : 1));
      wasBelowRef.current = false;
      return;
    }
    // track when we’re safely below again to allow next crossing
    if (high < sensitivity * 0.5) wasBelowRef.current = true;
  };

  const subscribe = () => {
    Accelerometer.setUpdateInterval(sampleIntervalMs);
    if (!subRef.current) {
      subRef.current = Accelerometer.addListener(handleSample);
    }
  };

  const unsubscribe = () => {
    if (subRef.current) {
      subRef.current.remove();
      subRef.current = null;
    }
  };

  useEffect(() => {
    let appSub;

    // Start sensor
    subscribe();

    // Pause/resume with app state
    appSub = AppState.addEventListener('change', (state) => {
      if (appStateRef.current === state) return;
      appStateRef.current = state;
      if (state === 'active') subscribe();
      else unsubscribe();
    });

    return () => {
      unsubscribe();
      appSub && appSub.remove();
    };
    // re-subscribe if these change
  }, [sampleIntervalMs, minStepIntervalMs, sensitivity]);

  return (
    <View style={styles.container}>
      <View style={styles.stepContainer}>
        <Text style={{ textAlign: 'center', color: innerTextColor, fontSize: 11, fontWeight: 'bold' }}>
          {steps}
        </Text>
      </View>
      <View style={styles.legContainer}>
        <Text style={{ color: textColor, fontSize: 11, fontFamily: 'PoppinsHeader' }}>10k</Text>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="shoe-print" size={15} style={{ color: textColor }} />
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
