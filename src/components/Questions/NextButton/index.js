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
