import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Logo from '../components/Start/Logo';
import WelcomeMessage from '../components/Start/WelcomeMessage';
import GetStarted from '../components/Start/GetStarted';

const StartScreen = ({ setIndex }) => {
  // const [readyToSlide, setReadyToSlide] = useState(false);

  // setInterval(() => {
  //   setReadyToSlide(!readyToSlide);
  // }, 5000);
  return (
    <View style={styles.container}>
      <Logo />
      <WelcomeMessage setIndex={setIndex} />

      <GetStarted />
      <StatusBar style="dark" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    height: '100%',
  },
});

export default StartScreen;

