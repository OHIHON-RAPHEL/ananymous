import React, { useState } from "react";
import {View , StyleSheet , Text} from 'react-native';
import { useNavigation } from "@react-navigation/native";
export default function Profile(){
    const navigation = useNavigation();
    return(
        <>
            <View style={styles.container}>
            <Text style={{fontFamily: 'Poppins' , fontWeight: 'bold'}} onPress={()=> navigation.navigate('Home')}> welcome to the Profile click to go home </Text>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:10

    },
    text:{
        color: 'white',
        fontFamily: 'Poppins',
        fontWeight: 'bold'
    }
})