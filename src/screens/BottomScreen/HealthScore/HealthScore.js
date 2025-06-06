import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { AnimatedCircularProgress } from 'react-native-circular-progress';

const foods = {
  mon: 'yam',
  tue: 'egg',
  wed: 'coffe',
  thur: 'water'

}
const HealthScore = ({innerTextColor}) => {
  return (
    <View style={styles.container}>
      <View style={styles.tasksContainer}>
        <View style={[styles.taskTab, { width: '100%' }]}>
          <Text style={styles.text1}> {foods.mon} </Text>
        </View>
        <View style={[styles.taskTab, { width: '75%' }]}>
          <Text style={styles.text1}> {foods.tue} </Text>
        </View>
        <View style={[styles.taskTab, { width: '50%' }]}>
          <Text style={styles.text1}> {foods.wed} </Text>
        </View>
        <View style={[styles.taskTab, { width: '25%' }]}></View>
      </View>
      <View>
        <View style={styles.circleContainer}>
          <AnimatedCircularProgress
            size={65} // diameter of the circle
            width={7} // thickness of the circle
            fill={20} // percentage to fill
            tintColor='#7FFF00' // color of the filled portion
            backgroundColor='#e0e0e0'
            rotation={0} // start the circle at the top
          >
            {(fill) => <Text style={{fontWeight: 'bold',color: innerTextColor}}>{`${fill}%`}</Text>}
          </AnimatedCircularProgress>
          <Text style={{color: innerTextColor,fontSize: 10, fontFamily: "Poppins", fontWeight: '600'}}>health score</Text>
        </View>
      </View>
    </View>
  );
};

export default HealthScore;

const styles = StyleSheet.create({
  container: {
    width: '42%',
    height: 110,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 10,
    flexDirection: 'row'
  },
  tasksContainer: {
    width: '50%',
    height: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  taskTab: {
    height: '20%',
    backgroundColor: '#f2a412',
    borderRadius: 5,
  },
  circleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text1:{
    fontSize: 10,
    textAlign: 'center',
    fontWeight: 'bold'
  }
});
