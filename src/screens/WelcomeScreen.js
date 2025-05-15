import { View, Text, StyleSheet } from 'react-native';
import Message from '../components/Welcome/Message';
import Buttons from '../components/Welcome/Buttons';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WelcomeScreen = () => {

  useEffect(() => {
    AsyncStorage.setItem("googleAuthDone", "No")
  },[])

  return (
    <View style={styles.container}>
      <Message />
      <Buttons />
      <StatusBar style="light" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    height: '100%',
  },
});

export default WelcomeScreen;
