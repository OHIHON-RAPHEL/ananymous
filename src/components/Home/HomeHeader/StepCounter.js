import React, { useState, useEffect, useContext } from 'react';
// import { Pedometer } from 'expo-sensors';
import { StyleSheet, Text, View } from 'react-native';
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
// import { faShoePrints } from '@fortawesome/free-solid-svg-icons';
// import GoogleFit, { Scopes } from 'react-native-google-fit';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Accelerometer } from 'expo-sensors';
import Constants from 'expo-constants';
import { AuthContext } from '../../../../utils/AuthContext';

export default function StepCounter({ innerTextColor, textColor }) {
  const [pedometerAvailability, setPedometerAvailability] = useState('');
  const [stepCount, setStepCount] = useState(0);
  // const [steps, setSteps] = useState(0);
  const [isCounting, setIsCounting] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [lastTimestamp, setLastTimestamp] = useState(0);
  const {steps, setSteps} = useContext(AuthContext);

  useEffect(() => {
    let subscription;
    Accelerometer.isAvailableAsync().then((result) => {
      if (result) {
        subscription = Accelerometer.addListener((accelerometerData) => {
          const { y } = accelerometerData;
          const threshold = 0.9;
          const timestamp = new Date().getTime();
          if (
            Math.abs(y - lastY) > threshold &&
            !isCounting &&
            timestamp - lastTimestamp > 800
          ) {
            setIsCounting(true);
            setLastY(y);
            setLastTimestamp(timestamp);

            setSteps((prevSteps) => prevSteps + 1);
            setTimeout(() => {
              setIsCounting(false);
            }, 1200);
          }
        });
      } else {
        console.log('Accelerometer not available on this device ');
      }
    });
    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, [isCounting, lastY, lastTimestamp]);

  const resetSteps = () => {
    setSteps(0);
  };

  return (
    // <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
    //   <FontAwesome5 style={{ color: textColor, marginTop: 8 }} name="shoe-prints" size={18} color="black" />
    //   <Text
    //     style={{
    //       color: textColor,
    //       fontSize: 13,
    //       fontFamily: 'PoppinsHeader',
    //       marginTop: 8,
    //     }}
    //   >
    //     {steps}
    //   </Text>
    // </View>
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
            style={{ color: textColor }}
            name='shoe-print'
            size={15}
            color='black'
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
  stepContainer: {
    width: '40%',
  },
  legContainer: {
    width: '60%',
    height: '100%',
    backgroundColor: 'red',
    borderRadius: 20,
    display: 'flex',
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
