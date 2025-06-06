import React from "react";
import { View, Text, StyleSheet, VirtualizedList } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import HealthList from "./HealthList";
import HealthList2 from "./HealthList2";
import { Feather } from "@expo/vector-icons";

function HealthTip() {
  return (
    <>
      <View style={styles.container}>
        <Text
          style={{
            color: "white",
            textAlign: "flex-start",
            marginLeft: 20,
            fontWeight: "bold",
            fontSize: 18,
          }}
        >
          {" "}
          Health Score Tips{" "}
        </Text>
        <View style={styles.container2}>
          <View style={styles.box1}>
          <Text style={{fontFamily: 'PoppinsHeader', fontSize:11, fontWeight: 'bold'}}> what affect your score ? </Text>
            <View style={[styles.MainBox , {  backgroundColor: "plum",}]}>
       
            <HealthList/>
             </View>
          </View>
          <View style={styles.box1}>
          <Text>How to Boost your score</Text>
          <View style={[styles.MainBox , {  backgroundColor: "#98fb98",}]}>
            <HealthList2/>
            </View>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "34%",
    width: "100%",
    marginTop: 20,
    gap: 10,
    // backgroundColor: 'red',
    padding: 2,
  },
  container2: {
    flexDirection: "row",
    justifyContent: "space-around",
    height: "80%",
    width: '100%',
  
  },
  box1: {
    backgroundColor: "white",
    borderWidth: 0,
    borderBlockColor: "white",
    borderRadius: 20,
    height: "94%",
    width: "45%",
    alignSelf: "center",
    alignItems:'center',
    flexDirection: 'column',
    justifyContent:'space-evenly'
  },
  text1: {
    color: "black",
    fontWeight: "bold",
    fontSize: 8,
    fontFamily: "PoppinsHeader",
  },
  MainBox: {
    width: '80%',
    height: '80%',
    flexDirection: "col",
    borderRadius:10,
    padding:5
  
  
  },
});
export default HealthTip;
