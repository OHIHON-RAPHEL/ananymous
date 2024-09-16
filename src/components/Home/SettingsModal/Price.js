import { View, Text, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';

const Price = ({ innerTextColor }) => {

  useEffect(() => {
    try {
      
    } catch (error) {
      
    }
  },[])
  return (
    <View style={styles.container}>
      <Text style={[styles.priceTitle, { color: innerTextColor }]}>Price</Text>
      <Text style={[styles.price, { color: innerTextColor }]}>₦10,000</Text>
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
  priceTitle: {
    fontFamily: 'PoppinsHeader',
    fontSize: 14,
  },
  price: {
    fontFamily: 'Poppins',
    fontSize: 14,
  },
});

export default Price;
