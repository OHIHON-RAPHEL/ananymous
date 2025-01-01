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

const FinishedButton = ({ setIsSignUp, currentInput, setCurrentInput }) => {
  const navigation = useNavigation();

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

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('generatingPlan')}
        android_ripple={styles.ripple}
      >
        <Text style={styles.buttonTitle}>
          {loading ? (
            <ActivityIndicator size="small" color="black" />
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
    flexDirection: "row",
    justifyContent: "flex-end"
  },
  button: {
    backgroundColor: 'white',
    width: '40%',
    height: 40,
    borderRadius: 50,
    // marginLeft: '48%',
    marginRight: 5,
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
    fontWeight: "700",
    // marginTop: 12,
  },
});

export default FinishedButton;
