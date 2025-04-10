import { View, Text, StyleSheet } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../../../utils/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Subscription = ({ innerTextColor, verified }) => {
  return (
    <View style={styles.container}>
      <View style={{ alignItems: 'flex-start' }}>
        <Text style={[styles.subscriptionTitle, { color: innerTextColor }]}>
          Subscription
        </Text>
        <Text style={styles.subText}>Monthly</Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <View style={[styles.subscription, { color: innerTextColor }]}>
          <View style={verified ? styles.activeIndicator : styles.inactiveIndicator}></View> 
          <Text>{verified ? "Active" : "Inactive"}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 5,
    marginRight: 30,
  },
  subscriptionTitle: {
    fontFamily: 'PoppinsHeader',
    fontSize: 14,
  },
  activeIndicator: {
    height: 8,
    width: 8,
    backgroundColor: '#20ab4b',
    borderRadius: 30,
  },
  inactiveIndicator: {
    height: 8,
    width: 8,
    backgroundColor: '#e74c3c',
    borderRadius: 30,
  },
  subscription: {
    fontFamily: 'Poppins',
    fontSize: 14,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 4
  },
  subText: { fontFamily: 'Poppins', opacity: 0.5, fontSize: 11 }
});

export default Subscription;
