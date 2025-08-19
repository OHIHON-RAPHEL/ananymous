import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useContext } from 'react';
// import FitImage from '../../../../assets/images/practiceFasting.jpg';
import { FullWindowOverlay } from 'react-native-screens';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../../../utils/AuthContext';
import { Image } from 'expo-image';
import LoadingScreen from '../../LoadingScreen';

const CLOUDINARY_BASE =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515713/practiceFasting_wct9rb.jpg';

const PracticeFasting = ({ counter, setCounter }) => {
  const navigation = useNavigation();
  const [onboardingLoading, setOnboardingLoading] = React.useState(false);

  const { userToken, loading, registerUser, loadHomeData } =
    useContext(AuthContext);

  const onboard = async () => {
    try {
      setOnboardingLoading(true);

      // Step 1: register user (sets token)
      await registerUser();

      // Step 2: fetch all home screen data
      await loadHomeData();

      // Step 3: navigate to Home
      userToken && navigation.navigate('Home');
    } catch (err) {
      console.log(err.message);
      setIsSignUp(true);
    } finally {
      setOnboardingLoading(false);
    }
  };

  if (onboardingLoading) {
    return <LoadingScreen />; // full-screen overlay while onboarding
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: CLOUDINARY_BASE }}
          style={styles.image}
          transition={200}
          cachePolicy='immutable'
        />
      </View>
      <View style={styles.secondContainer}>
        <Text style={styles.getFitText}>
          Intermittent <Text style={{ color: '#f2a412' }}>fasting</Text>
        </Text>
        <Text style={styles.getFitText2}>
          Transform your eating habits with mindful practices. Understand your
          hunger cues, and build a healthier relationship with food.
        </Text>
        <View style={styles.dotContainer}>
          <View style={styles.secondDot}></View>
          <View style={styles.secondDot}></View>
          <View style={styles.firstDot}></View>
        </View>
        <Pressable
          onPress={onboard}
          style={styles.button}
          android_ripple={styles.ripple}
        >
          <Text style={styles.buttonTitle}>Let's get started!</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default PracticeFasting;

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
  text: {
    color: 'black',
  },
  imageContainer: {
    width: '100%',
    height: '70%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  secondContainer: {
    width: '100%',
    height: '45%',
    marginTop: '-15%',
    backgroundColor: 'white',
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  getFitText: {
    fontFamily: 'PoppinsHeader',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  getFitText2: {
    textAlign: 'center',
    fontFamily: 'PoppinsHeader',
    color: '#A6A6A6',
  },
  dotContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    marginTop: 15,
  },
  firstDot: {
    width: 15,
    height: 15,
    backgroundColor: '#f2a412',
    borderRadius: 10,
  },
  secondDot: {
    width: 15,
    height: 15,
    backgroundColor: 'rgb(217,217,217)',
    borderRadius: 10,
  },
  button: {
    backgroundColor: 'black',
    width: '100%',
    height: 50,
    borderRadius: 20,
    justifyContent: 'center',
    marginTop: 20,
  },
  ripple: {
    color: 'black',
    borderless: false,
  },
  buttonTitle: {
    color: 'white',
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 16,
    fontFamily: 'Poppins',
    fontWeight: '700',
    // marginTop: 12,
  },
});
