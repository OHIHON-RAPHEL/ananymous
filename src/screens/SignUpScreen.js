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
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import Logo from '../components/SignUp/Logo';
import SignUpInput from '../components/SignUp/SignUpInput';
import SignUpButton from '../components/SignUp/SignUpButton';
import QuestionScreen from './QuestionScreen';
import { Platform } from 'react-native';
// import SignUpWithGoogleButton from '../components/SignUp/SignUpWithGoogleButton';

const SignUpScreen = () => {
  const [currentInput, setCurrentInput] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    passwordConfirm: '',
  });
  const [isInputEmpty, setIsInputEmpty] = useState({
    fullName: true,
    phoneNumber: true,
    email: true,
    password: true,
    passwordConfirm: true,
  });
  const [isSignUp, setIsSignUp] = useState(true);

  const navigation = useNavigation();

  return isSignUp ? (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.contentContainer}>
            <Logo />
            <SignUpInput
              currentInput={currentInput}
              setCurrentInput={setCurrentInput}
              isInputEmpty={isInputEmpty}
            />
            <View style={styles.signContainer}>
            <SignUpButton
              currentInput={currentInput}
              setIsInputEmpty={setIsInputEmpty}
              setIsSignUp={setIsSignUp}
            />
              {/* <Text style={{ color: 'white' }}>OR</Text>
              <SignUpWithGoogleButton /> */}
            </View>
            <Pressable
              onPress={() => {
                navigation.navigate('SignIn');
              }}
            >
              <Text style={styles.signIn}>
                Already Have a Account?{' '}
                <Text style={{ color: '#f2a412' }}>Sign In</Text>
              </Text>
            </Pressable>
            <StatusBar style='light' />
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </KeyboardAvoidingView>
  ) : (
    <QuestionScreen
      setIsSignUp={setIsSignUp}
      currentInput={currentInput}
      setCurrentInput={setCurrentInput}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    height: '100%',
  },
  contentContainer: {
    flex: 1,
  },
  signIn: {
    color: 'white',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 40,
    marginBottom: '10%',
    fontFamily: 'PoppinsHeader',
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

export default SignUpScreen;
