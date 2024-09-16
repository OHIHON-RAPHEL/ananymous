import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, Pressable } from 'react-native';

 const GetStarted = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={() => {
          navigation.navigate('SignIn');
        }}
        android_ripple={styles.ripple}
      >
        <Text style={styles.buttonTitle}>Get Started</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    top: 60,
    // backgroundColor:'red'
  },
  button: {
    backgroundColor: 'black',
    width: '50%',
    height: '25%',
    borderRadius: 50,
    marginHorizontal: '25%',
    justifyContent:'center',
  },
  ripple: {
    color: 'white',
    borderless: false,
  },
  buttonTitle: {
    color: 'white',
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 12,
    fontFamily:'Poppins',
    fontWeight: "500",
    // marginTop: '6%',
  },
});

export default GetStarted;
