import { StyleSheet, Text, View } from "react-native";
import React, { Component } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

const Dropdown = () => {
  return (
    <View style={[styles.container]}>
      <View style={styles.clickable}>
        <Text style={[styles.dropDownTitle]}>Goal:</Text>
        <Text>Lose 30kg</Text>
        <View>
          <FontAwesomeIcon icon={faCheck} size={20} color="green" />
        </View>
      </View>
      <View style={styles.clickable}>
        <Text style={[styles.dropDownTitle]}>Health condition:</Text>
        <Text>PCOS</Text>
        <View>
          <FontAwesomeIcon icon={faCheck} size={20} color="green" />
        </View>
      </View>
      <View style={styles.clickable}>
        <Text style={[styles.dropDownTitle]}>Current weight:</Text>
        <Text>150kg</Text>
        <View>
          <FontAwesomeIcon icon={faCheck} size={20} color="green" />
        </View>
      </View>
      <View style={styles.clickable}>
        <Text style={[styles.dropDownTitle]}>Portion guide:</Text>
        <Text>1</Text>
        <View>
          <FontAwesomeIcon icon={faCheck} size={20} color="green" />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor:'red',
    // paddingHorizontal:10,
    width: "100%",
    backgroundColor: 'white',
    // marginBottom:18
    padding: 10,
    display: 'flex',
    direction: 'col',
    gap: 5,
    marginTop: 40,
    borderRadius: 5
  },
  clickable: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    // // backgroundColor: 'red',
    alignItems: "center",
    // marginLeft: -20,
    height: 30,
  },
  dropDownTitle: {
    // marginTop:1,
    fontFamily: "PoppinsHeader",
    fontSize: 13,
    width: 120,
    // backgroundColor: 'red'
    // marginLeft: -10,
  },
  contentContainer: {
    // backgroundColor: 'green',
    marginVertical: 7,
    marginLeft: 10,
    // height: '55%',
  },
  content: {
    fontFamily: "Poppins",
    fontSize: 11,
    textAlign: "left",
  },
  checkContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
});

export default Dropdown;
