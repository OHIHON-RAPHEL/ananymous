import React from 'react';
import {View , Text , StyleSheet} from 'react-native';
import HealthScoreSnapshot from '../../../components/Home/HealthScoreSnapshot';

function HealthRow() {
  return (
    <>
    <View style={styles.container}>
    <Text style={styles.text1}> Health score overview</Text>
    <HealthScoreSnapshot/>

    </View>
    </>
  )
}

const styles = StyleSheet.create({
    container:{
        width: '100%',
        top:45,
        height:'40%'
    //    backgroundColor: 'red'  
    },
    text1:{
        fontFamily: 'Poppins',
        fontWeight: 'bold',
        color: 'white',
        fontSize: 15
    }
})
export default HealthRow;