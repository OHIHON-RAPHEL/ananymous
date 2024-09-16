import { View, Text, StyleSheet } from 'react-native';
import Message from '../components/Welcome/Message';
import Buttons from '../components/Welcome/Buttons';
import { StatusBar } from 'expo-status-bar';

const WelcomeScreen = () => {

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
