import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const Buttons = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => {
          navigation.navigate('Questions');
        }}
        style={styles.continueButton}
        android_ripple={styles.ripple}
      >
        <Text style={styles.buttonTitle}>Yes, Please</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: 'red',
    width: '100%',
    height: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 100
    // marginLeft: '6%',
  },
  continueButton: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 50,
    // paddingHorizontal: 58,
    width: '50%',
    justifyContent: 'center',
  },
  skipButton: {
    backgroundColor: '#A6A6A6',
    // paddingHorizontal: 60,
    borderRadius: 50,
    width: '36%',

    justifyContent: 'center',
  },
  ripple: {
    color: 'black',
    borderless: false,
  },
  buttonTitle: {
    color: 'black',
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 13,
    fontWeight: "700",
    fontFamily: 'Poppins',
  },
});
export default Buttons;
