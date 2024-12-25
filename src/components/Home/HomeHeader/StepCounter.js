import React, { useState, useEffect } from 'react';
// import { Pedometer } from 'expo-sensors';
import { Text, View } from 'react-native';
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
// import { faShoePrints } from '@fortawesome/free-solid-svg-icons';
// import GoogleFit, { Scopes } from 'react-native-google-fit';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Accelerometer } from 'expo-sensors';
import Constants from 'expo-constants';

export default function StepCounter({ textColor }) {
  const [pedometerAvailability, setPedometerAvailability] = useState('');
  const [stepCount, setStepCount] = useState(0);
  const [steps,setSteps] = useState(0)
  const [isCounting, setIsCounting] = useState(false)
  const [lastY,setLastY] = useState(0)
  const [lastTimestamp, setLastTimestamp] = useState(0)

  useEffect(() => {
    let subscription;
    Accelerometer.isAvailableAsync().then((result) => {
      if(result) {
        subscription = Accelerometer.addListener((accelerometerData) => {
          const {y} = accelerometerData
          const threshold = 0.1
          const timestamp = new Date().getTime()
          if(
            Math.abs(y - lastY) > threshold && !isCounting && (timestamp - lastTimestamp > 800)
          ) {
            setIsCounting(true)
            setLastY(y)
            setLastTimestamp(timestamp)

            setSteps((prevSteps) => prevSteps + 1)
            setTimeout(() => {
              setIsCounting(false)
            }, 1200 )
          }
        })
      } else {
        console.log("Accelerometer not available on this device ")
      }
    })
    return () => {
      if (subscription) {
        subscription.remove()
      }
    }
  }, [isCounting, lastY, lastTimestamp])

  const resetSteps = () => {
    setSteps(0)
  }

  // useEffect(() => {
  //   const options = {
  //     scopes: [
  //       Scopes.FITNESS_ACTIVITY_READ,
  //       Scopes.FITNESS_ACTIVITY_WRITE,
  //       Scopes.FITNESS_BODY_READ,
  //       Scopes.FITNESS_BODY_WRITE,
  //     ],
  //   };
  //   GoogleFit.checkIsAuthorized(options)
  //     .then(() => {
  //       console.log(GoogleFit.isAuthorized);
  //       // console.log(GoogleFit.checkIsAuthorized(options));
  //     })
  //     .catch(err => {
  //       console.log(err);
  //     });
  //   GoogleFit.authorize(options)
  //     .then(res => {
  //       console.log('authorized >>>', res);
  //     })
  //     .catch(err => {
  //       console.log('err >>> ', err);
  //     });
  //   // const getSteps = async () => {
  //   //   setPedometerAvailability(false);
  //   //   if (authorized) {
  //   //     setPedometerAvailability(authorized);
  //   //     console.log('done');
  //   //     let today = new Date();
  //   //     let lastWeekDate = new Date(
  //   //       today.getFullYear(),
  //   //       today.getMonth(),
  //   //       today.getDate() - 8
  //   //     );

  //   //     const fetchStepsOption = {
  //   //       startDate: lastWeekDate.toISOString(), // required ISO8601Timestamp
  //   //       endDate: today.toISOString(), // required ISO8601Timestamp
  //   //       bucketUnit: 'DAY', // optional - default "DAY". Valid values: "NANOSECOND" | "MICROSECOND" | "MILLISECOND"| "SECOND" | "MINUTE" | "HOUR" | "DAY"
  //   //       bucketInterval: 1, // optional default 1.
  //   //     };

  //   //     /////
  //   //     let fetchStepsData = async opt => {
  //   //       const res = await GoogleFit.getDailyStepCountSamples(opt);
  //   //       if (res.length !== 0) {
  //   //         for (var i = 0; i < res.length; i++) {
  //   //           if (res[i].source === 'com.google.android.gms: estimated_steps') {
  //   //             let data = res[i].steps.reverse();
  //   //             dailyStepCount = res[i].steps;
  //   //             setdailySteps(data[0].value);
  //   //           } else {
  //   //             console.log('Not Found');
  //   //           }
  //   //         }
  //   //       }
  //   //       fetchStepsData(fetchStepsOption);
  //   //     };
  //   //   } else {
  //   //     GoogleFit.authorized(options)
  //   //       .then(authResult => {
  //   //         if (authResult.success) {
  //   //           dispatch('AUTH_SUCCESS');
  //   //         } else {
  //   //           dispatch('AUTH_DENIED', authResult.message);
  //   //         }
  //   //       })
  //   //       .catch(() => {
  //   //         dispatch('AUTH_ERROR');
  //   //       });
  //   //   }
  //   // };

  //   // getSteps();
  //   // (async () => {
  //   //   const { status } = await Pedometer.requestPermissionsAsync();
  //   //   if (status === 'granted') {
  //   //     subscribe();
  //   //   }
  //   // })();
  // }, []);

  // subscribe = () => {
  //   const subscription = Pedometer.watchStepCount(result => {
  //     console.log(result);
  //     setStepCount(result.steps);
  //   });
  //   console.log(subscription, pedometerAvailability);

  //   Pedometer.isAvailableAsync().then(
  //     result => {
  //       setPedometerAvailability(String(result));
  //     },
  //     error => {
  //       setPedometerAvailability(error);
  //     }
  //   );
  // };

  return (
    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
      {/* <FontAwesomeIcon
        style={{ color: textColor, marginTop: 8 }}
        icon={faShoePrints}
        size={20}
      /> */}
      <FontAwesome5 style={{ color: textColor, marginTop: 8 }} name="shoe-prints" size={18} color="black" />
      <Text
        style={{
          color: textColor,
          fontSize: 13,
          fontFamily: 'PoppinsHeader',
          marginTop: 8,
        }}
      >
        {/* {pedometerAvailability ? stepCount : 'N/A'} */}
        {steps}
      </Text>
    </View>
  );
}
