import React from 'react';
import {View , Text , StyleSheet} from 'react-native';
import Content from '../../../components/Home/HealthScoreModal'
import GradeTabs from '../../../components/Home/HealthScoreModal/GradeTabs';
import Tab from '../../../components/Home/HealthScoreModal/Tab';
import { useState  } from 'react';

 function HealthScoreScreen() {
  const[isHealthScoreModalVisible , setIsHealthScoreModalVisible] = useState(false)
  return (
    <>
    <View style={styles.container}>
    <Content />
    </View>
    </>
  )
}
export default HealthScoreScreen;
const styles = StyleSheet.create({
  container:{
    flex:1
  }
})
