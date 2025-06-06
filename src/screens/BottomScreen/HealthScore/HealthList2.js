import { Feather } from '@expo/vector-icons';
import React from 'react';
import {View , Text , StyleSheet , SectionList} from 'react-native';

function HealthList2() {
    const Word = {
        firstword: 'Drink water in the morning',
        secondword:'complete your fasting',
        thirdword:'Hit 10K steps daily',
        fourthword: 'Take your weight loss drink'
    }
  return (
    <>
    <View style={styles.container}>
    <Feather name='square' size={10} />
    <Text style={styles.txt}> {Word.firstword} </Text>
    </View>
    <View style={styles.container}>
     <Feather name='square'  size={10} />
    <Text style={styles.txt}> {Word.secondword} </Text>
    </View>
    <View style={styles.container}>
    <Feather name='square' color={'green'} size={10} />
        <Text style={styles.txt}> {Word.thirdword} </Text>
    </View>
      <View style={styles.container}>
    <Feather name='square' size={10} />
        <Text style={styles.txt}> {Word.fourthword} </Text>
    </View>
  <View style={styles.container}>
    <Feather name='square'  size={10} />
        <Text style={styles.txt}> total steps ❌ </Text>
    </View>
      




    </>
  )
}

const styles = StyleSheet.create({
    container:{
        flexDirection:'row',
        gap: 10
    },
    txt:{
        fontFamily: 'PoppinsHeader',
        fontSize:9,
        fontWeight:'bold ',
        alignSelf: 'center'
    }
})

export default HealthList2