import { View, Text, StyleSheet, Pressable } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const ForgottenPasswordHeader = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.leftAngleContainer}
        onPress={() => navigation.goBack()}
      >
         <FontAwesome style={styles.leftAngle} name="angle-left" size={20} color="black" />
      </Pressable>
      <Text style={styles.title}>Recover Password</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    paddingLeft: 20,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  leftAngleContainer: {
  },
  leftAngle: {
    color: 'white',
    marginTop: 1.5,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: "600",
    marginTop: '1%',
    fontFamily: 'PoppinsHeader',
  },
});

export default ForgottenPasswordHeader;
