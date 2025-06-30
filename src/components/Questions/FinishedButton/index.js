import { useNavigation } from '@react-navigation/native';
import { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { AuthContext } from '../../../../utils/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FinishedButton = ({ questionAnswers }) => {
  const navigation = useNavigation();
  const { updateUserData } = useContext(AuthContext);


  const { loading } = useContext(AuthContext);

  // const register = async () => {
  //   try {
  //     // await signUp(currentInput);
  //     // userToken && navigation.navigate('Home');
  //     // setCurrentInput({
  //     //   fullName: '',
  //     //   phoneNumber: '',
  //     //   email: '',
  //     //   password: '',
  //     // });
  //     await registerUser()
  //   } catch (err) {
  //     console.log(err.message);
  //     setIsSignUp(true);
  //   }
  // };
  const finishedFunction = async () => {
    try {
      let userData = await AsyncStorage.getItem('userData');
      userData = JSON.parse(userData)
      const email = userData.email;
      await updateUserData({email,profileData: questionAnswers});
      await AsyncStorage.setItem('questionAnswers', JSON.stringify(questionAnswers));
      navigation.navigate('AiBibi');
    } catch (error) {
      console.log(error)
    }
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={finishedFunction}
        android_ripple={styles.ripple}
      >
        <Text style={styles.buttonTitle}>
          {loading ? (
            <ActivityIndicator size='small' color='black' />
          ) : (
            'Finish'
          )}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  button: {
    backgroundColor: 'white',
    width: 100,
    height: 40,
    borderRadius: 50,
    // marginLeft: '48%',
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
    fontSize: 13,
    fontFamily: 'Poppins',
    fontWeight: '700',
    // marginTop: 12,
  },
});

export default FinishedButton;
