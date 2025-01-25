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
import RecoverInput from '../components/ForgottenPassword/RecoverInput';
import { useState } from 'react';
import RecoverButton from '../components/ForgottenPassword/RecoverButton';
import { useNavigation } from '@react-navigation/native';
import { Platform } from "react-native"

const ForgottenPassword = () => {
  const [email, setEmail] = useState('gospelchukwu.me@gmail.com');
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
            <RecoverInput
              email={email}
              setEmail={setEmail}
              isInputEmpty={isInputEmpty}
            />
            <RecoverButton
              email={email}
              setEmail={setEmail}
              setIsInputEmpty={setIsInputEmpty}
            />
            <Pressable
              onPress={() => {
                navigation.navigate('SignIn');
              }}
            >
              <Text style={styles.signIn}>Remember your password? <Text style={{color:"#f2a412"}}>Sign In</Text></Text>
            </Pressable>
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
  signIn: {
    color: 'white',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 40,
    fontFamily: 'PoppinsHeader',
  },
});

export default ForgottenPassword;
