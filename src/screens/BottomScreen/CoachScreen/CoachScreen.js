import React from "react";
import { View, Text, StyleSheet , Image } from "react-native";
import List from "./List";
import Content from "./Content";
import FitnessTeam from '../../../../assets/images/fitnessTeam2.jpeg'

export default function CoachScreen() {
  return(
  
  <View style={styles.container}>
  <View style={styles.imageView}>
  <Image source={FitnessTeam} style={styles.image} />
  </View>
  <Content />
  </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    height: '60%',
    color: "blue",
    fontFamily: "Poppins",
    backgroundColor: "white",
  
  },
  txt: {
    textAlign: "center",
    fontFamily: "Poppins",
    fontSize: 25,
    fontWeight: "bold",
  },
  imageView:{
    height: '40%',
    width:'100%',
  },
  image:{
    height:'100%',
    width: '100%',
    borderBottomEndRadius:20
  }
});
