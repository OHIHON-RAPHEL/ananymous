import { Feather } from '@expo/vector-icons';
import React from 'react';
import {View , Text , StyleSheet , SectionList} from 'react-native';

function HealthList() {
  return (
    <>
    <View style={styles.container}>
    <Feather name='square' color={'green'} size={10} />
    <Text style={styles.txt}> Hydration ✔️</Text>
    </View>
    <View style={styles.container}>
     <Feather name='square' color={'green'} size={10} />
    <Text style={styles.txt}> coffe breaks❌</Text>
    </View>
    <View style={styles.container}>
    <Feather name='square' color={'green'} size={10} />
        <Text style={styles.txt}> meals ✔️ </Text>
    </View>
      <View style={styles.container}>
    <Feather name='square' color={'green'} size={10} />
        <Text style={styles.txt}> workout ✔️ </Text>
    </View>
  <View style={styles.container}>
    <Feather name='square' color={'green'} size={10} />
        <Text style={styles.txt}> total steps ❌ </Text>
    </View>
      <View style={styles.container}>
    <Feather name='square' color={'green'} size={10} />
        <Text style={styles.txt}> fasting ✔️ </Text>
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

export default HealthList