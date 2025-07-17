import React, { useState, useEffect, useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Pedometer } from 'expo-sensors';
import { AuthContext } from '../../../../utils/AuthContext';

export default function StepCounter({ innerTextColor, textColor }) {
  const { steps, setSteps } = useContext(AuthContext);
  const [isPedometerAvailable, setIsPedometerAvailable] = useState('checking');
  const [currentSteps, setCurrentSteps] = useState(0);

  // Check availability on mount
  useEffect(() => {
    Pedometer.isAvailableAsync().then(
      (result) => {
        console.log('Pedometer available!', result);
        setIsPedometerAvailable(result ? 'yes' : 'no');
      },
      (error) => setIsPedometerAvailable('no')
    );
  }, []);

  // Start watching when pedometer is available
  useEffect(() => {
    let subscription;
    if (isPedometerAvailable === 'yes') {
      subscription = Pedometer.watchStepCount((result) => {
        console.log('Steps result:', result.steps);
        setCurrentSteps(result.steps);
        setSteps(result.steps);
      });
    }
    return () => {
      if (subscription) subscription.remove();
    };
  }, [isPedometerAvailable, setSteps]);

  return (
    <View style={styles.container}>
      <View style={styles.stepContainer}>
        <Text style={{ textAlign: 'center', color: innerTextColor, fontSize: 11, fontWeight: 'bold' }}>
          {currentSteps}
        </Text>
      </View>
      <View style={styles.legContainer}>
        <Text style={{ color: textColor, fontSize: 11, fontFamily: 'PoppinsHeader' }}>10k</Text>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name='shoe-print' size={15} style={{ color: textColor }} />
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
  stepContainer: {
    width: '40%',
  },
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
