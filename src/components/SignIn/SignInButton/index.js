import { useNavigation } from '@react-navigation/native';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator
} from 'react-native';
import { AuthContext } from '../../../../utils/AuthContext';
import { useContext } from 'react';
import Toast from 'react-native-toast-message';

const SignInButton = ({ currentInput, setCurrentInput, setIsInputEmpty }) => {
  const navigation = useNavigation();
  const { signIn, userToken, loading } = useContext(AuthContext);

  const showToast = () => {
    Toast.show({
      type: 'error',
      text1: 'Wrong email or password',
      position: "bottom"
    });
  }

  const login = async () => {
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

      if (!currentInput.email || !currentInput.password) {
        settingEmptyInputCheck(!currentInput.email, 'email');
        settingEmptyInputCheck(!currentInput.password, 'password');

        return;
      } else {
        settingEmptyInputCheck(!currentInput.email, 'email');
        settingEmptyInputCheck(!currentInput.password, 'password');
      }

      await signIn(currentInput);


      userToken && navigation.navigate('Home');

      setCurrentInput({
        email: '',
        password: '',
      });
    } catch (err) {
      // console.log(err.message);
      Toast.show({
        type: 'error',
        text1: err.message
      });
    }
  };
  return (
    <View 
    style={styles.container}>
      <Pressable
        style={styles.button}
        // onPress={showToast}
        onPress={login}
        android_ripple={styles.ripple}
      >
        <Text style={styles.buttonTitle}>
          {loading ? (
            <ActivityIndicator size="small" color="black" />
          ) : (
            'Sign In'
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
    fontSize: 14,
    fontWeight: "500",
    // marginTop: 12,
    fontFamily: 'Poppins',
  },
});

export default SignInButton;
