import { StyleSheet, Text, View } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { AuthContext } from '../../../../utils/AuthContext';
import { usePreventRemoveContext } from '@react-navigation/native';

const HealthScore = ({innerTextColor}) => {
  const { getHealthScore,user } = useContext(AuthContext);
  const [grade, setGrade] = useState(0);

  useEffect(() => {
      const getHealthData = async () => {
        try {
          let id = user?._id
          const healthScoreData = await getHealthScore(id);
          setGrade(healthScoreData.healthScorePercentage);
          console.log(healthScoreData.healthScorePercentage);
        } catch (error) {
          console.log(error);
        }
      };
      getHealthData();
    }, [user]);

  return (
    <View style={styles.container}>
      {/* <View style={styles.tasksContainer}>
        <View style={[styles.taskTab, { width: '100%' }]}></View>
        <View style={[styles.taskTab, { width: '75%' }]}></View>
        <View style={[styles.taskTab, { width: '50%' }]}></View>
        <View style={[styles.taskTab, { width: '25%' }]}></View>
      </View> */}
      <View style={{width:'100%'}}>
        <View style={styles.circleContainer}>
          <AnimatedCircularProgress
            size={65} // diameter of the circle
            width={7} // thickness of the circle
            fill={grade} // percentage to fill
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
    width: '31%',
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
  }
});
