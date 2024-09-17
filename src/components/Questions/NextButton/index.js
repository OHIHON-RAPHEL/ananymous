import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, Pressable } from 'react-native';

const FinishedButton = ({ counter, setCounter }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={() => {
          setCounter(++counter);
        }}
        android_ripple={styles.ripple}
      >
        <Text style={styles.buttonTitle}>Next</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  button: {
    backgroundColor: 'white',
    width: '45%',
    height: '25%',
    borderRadius: 50,
    marginLeft: '48%',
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
    fontWeight: "500",
    // marginTop: 12,
  },
});

export default FinishedButton;
