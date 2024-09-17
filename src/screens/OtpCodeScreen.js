import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    TouchableWithoutFeedback,
    Keyboard,
    Pressable,
    ScrollView,
  } from 'react-native';
  import RecoverLogo from '../components/ForgottenPassword/RecoverLogo';
//   import RecoverInput from '../components/ForgottenPassword/RecoverInput';
  import { useState } from 'react';
//   import RecoverButton from '../components/ForgottenPassword/RecoverButton';
  import { useNavigation } from '@react-navigation/native';
  import OtpCodeInput from '../components/OtpCode/OtpCodeInput';
  import OtpCodeButton from '../components/OtpCode/OtpCodeButton';
  import { Platform } from "react-native"
  
  const OtpCodeScreen = () => {
    // const [email, setEmail] = useState('gospelchukwu.me@gmail.com');
    const [otpCode, setOtpCode] = useState('')
    const navigation = useNavigation();
    const [isInputEmpty, setIsInputEmpty] = useState(true);
  
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.container}>
              <RecoverLogo />
              <OtpCodeInput
                otpCode={otpCode}
                setOtpCode={setOtpCode}
                isInputEmpty={isInputEmpty}
              />
              <OtpCodeButton
                otpCode={otpCode}
                setOtpCode={setOtpCode}
                setIsInputEmpty={setIsInputEmpty}
              />
              {/* <Pressable
                onPress={() => {
                  navigation.navigate('SignIn');
                }}
              >
                <Text style={styles.signIn}>Remember your password? Sign In</Text>
              </Pressable> */}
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
    }
    // signIn: {
    //   color: 'white',
    //   fontSize: 13,
    //   textAlign: 'center',
    //   marginTop: '75%',
    //   fontFamily: 'PoppinsHeader',
    // },
  });
  
  export default OtpCodeScreen;
  