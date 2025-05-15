import {
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from 'react-native';
import Logo from '../components/SignIn/Logo';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import Input from '../components/SignIn/Input';
import SignInButton from '../components/SignIn/SignInButton';
import { useNavigation } from '@react-navigation/native';
import { Platform } from 'react-native';
// import SignInWithGoogleButton from '../components/SignIn/SignInWithGoogleButton/index';

const SignInScreen = () => {
  const [currentInput, setCurrentInput] = useState({
    email: '',
    password: '',
  });
  // const [error,setError]=useState()
  const navigation = useNavigation();
  const [isInputEmpty, setIsInputEmpty] = useState({
    email: true,
    password: true,
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            {/* <KeyboardAwareScrollView> */}
            <Logo />
            {/* <Text style={styles.error}>Invalid Input</Text> */}
            <Input
              currentInput={currentInput}
              setCurrentInput={setCurrentInput}
              isInputEmpty={isInputEmpty}
            />
            <View style={styles.signContainer}>
              <SignInButton
                currentInput={currentInput}
                setCurrentInput={setCurrentInput}
                setIsInputEmpty={setIsInputEmpty}
              />
              {/* <Text style={{ color: 'white' }}>OR</Text>
              <SignInWithGoogleButton /> */}
            </View>
            {/* </KeyboardAwareScrollView> */}

            <View style={styles.BottomNavigation}>
              <Pressable
                onPress={() => {
                  navigation.navigate('SignUp');
                }}
              >
                <Text style={styles.signUp}>
                  Don't Have a Account?{' '}
                  <Text style={{ color: '#f2a412' }}>Sign Up</Text>{' '}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  navigation.navigate('ForgottenPassword');
                }}
              >
                <Text style={styles.forgotPassword}>Forgot Your Password?</Text>
              </Pressable>
            </View>

            <StatusBar style='light' />
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    height: '100%',
  },
  BottomNavigation: {
    marginTop: 60,
    justifyContent: 'center',
    // flexDirection: 'row',
    gap: 15,
  },
  signUp: {
    color: 'white',
    textAlign: 'center',
    fontSize: 13,
    // borderRightColor: 'white',
    // borderRightWidth: 0.6,
    paddingRight: 5,
    fontFamily: 'PoppinsHeader',
  },
  forgotPassword: {
    textAlign: 'center',
    fontFamily: 'PoppinsHeader',
    color: 'white',
    fontSize: 13,
    // marginTop:15,
  },
  signContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 14,
    marginTop: 60,
  }
});

export default SignInScreen;
