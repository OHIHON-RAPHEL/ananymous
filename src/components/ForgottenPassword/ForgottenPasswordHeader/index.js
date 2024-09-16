import { View, Text, StyleSheet, Pressable } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';
import { useNavigation } from '@react-navigation/native';

const ForgottenPasswordHeader = () => {
  const navigation = useNavigation();

  return (
    // <KeyboardAvoidingView
    //   behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    //   style={styles.container}
    // >
    //   <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View style={styles.container}>
      {/* //FontAwesome */}
      <Pressable
        style={styles.leftAngleContainer}
        onPress={() => navigation.goBack()}
      >
        <FontAwesomeIcon
          icon={faAngleLeft}
          size={22}
          style={styles.leftAngle}
        />
      </Pressable>
      <Text style={styles.title}>Recover Password</Text>
    </View>
    //   </TouchableWithoutFeedback>
    // </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    // paddingTop: 40,
    paddingLeft: 20,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  leftAngleContainer: {
    // backgroundColor:'red',
    // width: 40,
    // height: 35,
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
