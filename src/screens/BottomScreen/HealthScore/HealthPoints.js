import React from 'react';
import { View, StyleSheet , Text } from 'react-native';

function HealthPoints() {
  return (
    <>
    <View style={styles.container}>
    <View style={styles.container1}>
    <View style={styles.box1}>
    <Text style={[styles.text3]}>
        7038/
    </Text>
    <Text style={[styles.text4]}>
        10,000
    </Text>
    </View>
   
    </View>
    <Text style={[styles.text2]}>
        Today
    </Text>
    </View>

    </>
  )
}

const styles = StyleSheet.create({
    container:{
        width:'100%',
        height: '10%',
        flexDirection: 'row',
        justifyContent: 'space-between',
    //   backgroundColor: 'pink',
        marginTop:30,
        padding: 10,
        
    },
  
    container1:{
        flexDirection: 'col',
        justifyContent: 'space-between'
    },
    box1:{
        flexDirection: 'row',
      
    },
    text2:{
        color: 'orange',
        fontFamily: 'PoppinsHeader',
        fontSize: 16
    },
    text3:{
    color: '#7fff00',
    fontFamily: 'PoppinsHeader',
    fontWeight: 'thin',
    fontSize:32
    },
    text4:{
        color: '#d3d3d3',
        fontFamily:'PoppinsHeader',
        textAlign: 'center',
        alignSelf:'center',
        fontSize:18,
        marginTop:10,
        fontWeight: 'bold'
        }


})

export default HealthPoints