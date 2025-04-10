import { View, Text, StyleSheet } from "react-native";
import React from "react";

const PrivateClass = ({ verified, innerTextColor }) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.privateClassTitle, { color: innerTextColor }]}>
      Subscription Plan
      </Text>
      <Text style={[styles.privateClass, { color: innerTextColor }]}>
        {verified
          ? "You currently have an active subscription"
          : "You currently do not have any active subscription"}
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
