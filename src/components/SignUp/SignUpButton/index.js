import { useNavigation } from '@react-navigation/native';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { AuthContext } from '../../../../utils/AuthContext';
import { useContext, useState } from 'react';
import Toast from 'react-native-toast-message';

const SignUpButton = ({ currentInput, setIsInputEmpty, setIsSignUp }) => {
  const navigation = useNavigation();
  const { loading,signUp } = useContext(AuthContext);
  // const [loading, setLoading] = useState(false);

  const getUserDetails = async () => {
    try {
      const settingEmptyInputCheck = (check, value) => {
        check
          ? setIsInputEmpty(prev => {
              return {
                ...prev,
                [value]: false,
              };
            })
          : setIsInputEmpty(prev => {
              return {
                ...prev,
                [value]: true,
              };
            });
      };

      if (
        !currentInput.fullName ||
        !currentInput.phoneNumber ||
        !currentInput.email ||
        !currentInput.password ||
        !currentInput.passwordConfirm
      ) {
        settingEmptyInputCheck(!currentInput.email, 'email');
        settingEmptyInputCheck(!currentInput.password, 'password');
        settingEmptyInputCheck(!currentInput.fullName, 'fullName');
        settingEmptyInputCheck(!currentInput.phoneNumber, 'phoneNumber');
        settingEmptyInputCheck(
          !currentInput.passwordConfirm,
          'passwordConfirm'
        );

        return;
      } else {
        settingEmptyInputCheck(!currentInput.email, 'email');
        settingEmptyInputCheck(!currentInput.password, 'password');
        settingEmptyInputCheck(!currentInput.fullName, 'fullName');
        settingEmptyInputCheck(!currentInput.phoneNumber, 'phoneNumber');
        settingEmptyInputCheck(
          !currentInput.passwordConfirm,
          'passwordConfirm'
        );
      }
      const data = await signUp(currentInput);
      console.log(data.message)
      Toast.show({
        type: 'success',
        text1: data.message
      })
      navigation.navigate('OtpCode')
      //  navigation.navigate('Welcome');
      // setCurrentInput({
      //   fullName: '',
      //   phoneNumber: '',
      //   email: '',
      //   password: '',
      // });
      // setTimeout(() => {
      //   setLoading(false);
      //   setIsSignUp(false);
      // }, 1000);
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: err.message
      });
    }
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={getUserDetails}
        android_ripple={styles.ripple}
      >
        <Text style={styles.buttonTitle}>
          {loading ? (
            <ActivityIndicator size="small" color="black" />
          ) : (
            'Sign Up'
          )}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 60,
  },
  button: {
    backgroundColor: 'white',
    width: '50%',
    // height: '25%',
    paddingTop: 15,
    paddingRight: 10,
    paddingBottom: 15,
    paddingLeft: 10,
    borderRadius: 50,
    justifyContent: 'center',
    marginHorizontal: '25%',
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
    fontWeight: "600",
    // marginTop: 12,
    fontFamily: 'Poppins',
  },
});

export default SignUpButton;
