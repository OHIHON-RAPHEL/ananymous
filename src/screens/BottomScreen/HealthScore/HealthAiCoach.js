import React from 'react';
import {View , Text , StyleSheet} from 'react-native';
import HealthBoxTab from './HealthBoxTab';
import FoodImg from '../../../../assets/images/grilledChicken.jpeg'
import Jogging from '../../../../assets/images/jogging.jpg'
import Fasting from '../../../../assets/images/practiceFasting.jpg'
import Body from '../../../../assets/images/fitHome.jpg'

function HealthAiCoach() {
  return (
    <>
    <View style={styles.con}>
    <Text style={styles.txt}> My Ai Coach Tips </Text>
    <View style={styles.container}>
    <HealthBoxTab img={FoodImg} word={'Meals'}/>
    <HealthBoxTab img={Jogging} word={'workout'} />
    <HealthBoxTab img={Fasting} word={'fasting'}/>
    <HealthBoxTab img={Body} word={'Body'}/>

    </View>
    </View>

    </>
  )
}

const styles = StyleSheet.create({
    con:{
      
    },
    container:{
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignContent: 'center'
    },
    txt:{
        fontFamily: 'PoppinsHeader',
        fontWeight: 'thin',
        fontSize:15,
        color: 'white'
    }
})

export default HealthAiCoach