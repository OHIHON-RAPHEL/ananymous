import React from 'react';
import { View , Image , StyleSheet } from 'react-native';

export default function Icon({iconFile}){
    return(
        <Image src={iconFile} style={styles.image} />
    )
}

const styles = StyleSheet.create({
    img:{
        height:10,
        width:10,
        color: 'white'
    }
})