import { useNavigation } from '@react-navigation/native';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { AuthContext } from '../../../../utils/AuthContext';
import { useContext } from 'react';

const RecoverButton = ({ email, setEmail, setIsInputEmpty }) => {
  const navigation = useNavigation();
  const { forgotPassword, userToken, loading } = useContext(AuthContext);

  const recoverPassword = async () => {
    try {
      if (!email) {
        setIsInputEmpty(false);
        return;
      } else {
        setIsInputEmpty(true);
      }
      await forgotPassword({ email });
      // navigation.navigate('SignIn');

      setEmail('');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={recoverPassword}
        android_ripple={styles.ripple}
      >
        <Text style={styles.buttonTitle}>
          {loading ? <ActivityIndicator color="black" /> : 'Recover Password'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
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
    marginHorizontal: '25%',
    justifyContent: 'center',
  },
  ripple: {
    color: 'black',
    borderless: false,
  },
  buttonTitle: {
    color: 'black',
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 12,
    // marginTop: 12,
    fontFamily: 'Poppins',
  },
});

export default RecoverButton;
