import React from 'react';
import {View , Text , StyleSheet } from 'react-native';
import Content from '../../../components/Home/HealthScoreModal'
import GradeTabs from '../../../components/Home/HealthScoreModal/GradeTabs';
import Tab from '../../../components/Home/HealthScoreModal/Tab';
import { useState  } from 'react';
import HomeHeader from '../../../components/Home/HomeHeader';
import HealthScoreMessage from './HealthScoreMessage';
import { ScrollView } from 'react-native-gesture-handler';
import HealthPoints from './HealthPoints'
import HealthRow from './HealthRow';
import HealthTip from './HealthTip';
import HealthAiCoach from './HealthAiCoach';

 function HealthScoreScreen() {
  const[isHealthScoreModalVisible , setIsHealthScoreModalVisible] = useState(false)
  return (
    <>
    <View style={{ height: "100%", position: "relative", backgroundColor: "black" , flex:1}}>
    <HomeHeader textColor={'white'}/>
    <ScrollView style={[styles.scollCon]} nestedScrollEnabled alwaysBounceVertica={true}
    showsVerticalScrollIndicator={true}
    persistentScrollbar={true}
    contentContainerStyle={{paddingBottom:80}}
    >
    <HealthScoreMessage/>
    <HealthPoints/>
    <HealthRow/>  
    <HealthTip/>
    <HealthAiCoach/>
    </ScrollView>
    </View>
    </>
  )
}
export default HealthScoreScreen;
const styles = StyleSheet.create({
  scollCon:{
    padding:5,
   // height: '100%',
   overflow: "hidden",
   // paddingBottom:50,
    paddingTop:10,
  // paddingBottom: 40,
    marginTop: 10,
    overflow: "hidden",

    

 
    
  // backgroundColor: 'green'
  },
  container:{
    flexDirection: 'column',
    width: '100%',
    height: '50%'
   
  },
  container2:{
    flexDirection: 'column',
    height: '50%',
    width: '100%',
    backgroundColor: 'pink'
  }
})
