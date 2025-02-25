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

const SignInWithGoogleButton = ({ currentInput, setCurrentInput, setIsInputEmpty }) => {
  const navigation = useNavigation();
  const { signIn, userToken, loading } = useContext(AuthContext);

  const login = async () => {
    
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
            'Sign In With Google'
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
    paddingTop: 12,
    paddingRight: 10,
    paddingBottom: 12,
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
    fontWeight: "700",
    // marginTop: 12,
    fontFamily: 'Poppins',
  },
});

export default SignInWithGoogleButton;
