import { View, Text, StyleSheet, TextInput } from 'react-native';

const Input = ({ questionAnswers, setQuestionAnswers }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>What is your occupation?</Text>
      <TextInput
        placeholder="eg. Lawyer"
        style={styles.inputBox}
        value={questionAnswers.occupation}
        onChangeText={e => {
          setQuestionAnswers(prev => {
            return {
              ...prev,
              occupation: e,
            };
          });
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '97%',
    paddingTop: 10,
  },
  title: {
    fontFamily: 'PoppinsHeader',
    fontSize: 18,
    color: 'white',
    marginBottom: 10,
    marginLeft: 30,
  },
  inputBox: {
    backgroundColor: 'white',
    marginTop: 10,
    width: '85%',
    height: 50,
    paddingLeft: 20,
    paddingRight: 50,
    marginLeft: '7%',
    borderRadius: 10,
    fontSize: 15,
    fontFamily: 'Poppins',
  },
});

export default Input;
