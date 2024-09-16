import { View, Text, StyleSheet } from "react-native";
import React from "react";

const PrivateClass = ({ verified, innerTextColor }) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.privateClassTitle, { color: innerTextColor }]}>
        Private Class
      </Text>
      <Text style={[styles.privateClass, { color: innerTextColor }]}>
        {verified
          ? "You are currently subscribed to the private class plan"
          : "Join a private class with a one-on-one coach to get the best coaching and follow-up"}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "space-between",
    marginLeft: 5,
    marginRight: 30,
  },
  privateClassTitle: {
    fontFamily: "PoppinsHeader",
    fontSize: 15,
  },
  privateClass: {
    fontFamily: "Poppins",
    fontSize: 12,
    marginTop: 3,
  },
});

export default PrivateClass;
