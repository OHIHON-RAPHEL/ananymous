import { StyleSheet, Text, View } from 'react-native';
import React, { useContext, useState } from 'react';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Foundation from '@expo/vector-icons/Foundation';
import { AuthContext } from '../../../../utils/AuthContext';

const StepScore = ({ innerTextColor }) => {
  // const [steps, setSteps] = useState(7500);
  const {steps} = useContext(AuthContext);
  const fillPercentage = (steps / 10000) * 100;
  return (
    <View style={styles.container}>
      <View style={styles.stepsBox}>
        <View style={styles.circleContainer}>
          <AnimatedCircularProgress
            size={70} // diameter of the circle
            width={7} // thickness of the circle
            fill={fillPercentage} // percentage to fill
            tintColor='#7FFF00' // color of the filled portion
            backgroundColor='#e0e0e0'
            rotation={0} // start the circle at the top
          >
            {(fill) => (
              //   <Text
              //     style={{ fontWeight: 'bold', color: innerTextColor }}
              //   >{`${fill}%`}</Text>
              <View
                style={{
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MaterialCommunityIcons
                  style={{ color: '#f2a412' }}
                  name='shoe-print'
                  size={15}
                  color='black'
                />
                <Text style={{ fontWeight: 'bold' }}>{steps}</Text>
                <Text style={{ fontSize: 10, color: innerTextColor }}>
                  steps
                </Text>
              </View>
            )}
          </AnimatedCircularProgress>
        </View>
      </View>
      <View style={styles.totalStepsBox}>
        {/* <Foundation name='target' size={15} color='red' /> */}
        <Text
          style={{
            fontWeight: 'bold',
            fontSize: 12,
            fontFamily: 'PoppinsHeader',
          }}
        >
         🎯 10k
        </Text>
      </View>
    </View>
  );
};

export default StepScore;

const styles = StyleSheet.create({
  container: {
    width: '31%',
    height: 110,
    borderRadius: 15,
    flexDirection: 'colomn',
    justifyContent: 'space-between',
  },
  stepsBox: {
    width: '100%',
    height: '77%',
    backgroundColor: 'white',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  totalStepsBox: {
    width: '100%',
    height: '18%',
    backgroundColor: '#f2a412',
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
});
