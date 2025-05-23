import React from 'react';
import {View , Text , StyleSheet} from 'react-native';
import HealthScore from './HealthScore';
import ScheduleScore from './ScheduleScore';
import StepScore from './StepScore';

 function HealthScoreScreen() {
  return (
    <>
        <View style={styles.container}>
        <View style={styles.scoreContainer}>
        <HealthScore />
        <ScheduleScore />
        <StepScore />
        </View>
        </View>
    </>
  )
}
export default HealthScoreScreen;
const styles = StyleSheet.create({
    container:{
        paddingHorizontal:20,
        marginTop:20,
        marginBottom:20
    },
    scoreContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop:15
    }
})
