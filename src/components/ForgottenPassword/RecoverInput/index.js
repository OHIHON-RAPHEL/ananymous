import { View, Text, StyleSheet, TextInput } from 'react-native';

const RecoverInput = ({ email, setEmail, isInputEmpty }) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email Address"
        style={[
          styles.inputBox,
          isInputEmpty
            ? {}
            : {
                borderColor: 'red',
                borderWidth: 1,
              },
        ]}
        value={email}
        onChangeText={e => {
          setEmail(e);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 60,
    color: 'white',
    gap: 20,
  },
  inputBox: {
    backgroundColor: 'white',
    width: '90%',
    height: 60,
    paddingLeft: 20,
    paddingRight: 50,
    marginLeft: '5%',
    borderRadius: 10,
    fontSize: 12,
    fontFamily: 'Poppins',
  },
});

export default RecoverInput;
