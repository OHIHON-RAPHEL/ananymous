import { View, Text, StyleSheet, TextInput } from "react-native";

const Input = ({ questionAnswers, setQuestionAnswers }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Age is just a number when it comes to reaching your wellness and weight
        loss goals
      </Text>
      <Text style={styles.title2}>
        Since age is just a number, what number represents your best?
      </Text>
      <View style={styles.innerContainer}>
        <TextInput
          placeholder="DD"
          style={[
            styles.inputBox,
            {
              width: "25%",
            },
          ]}
          value={questionAnswers.age.DD}
          onChangeText={(e) => {
            setQuestionAnswers((prev) => {
              if (e > 31 || e === "0")
                return {
                  ...prev,
                  age: { ...prev.age, DD: "" },
                };
              return {
                ...prev,
                age: { ...prev.age, DD: e },
              };
            });
          }}
          maxLength={2}
          keyboardType="numeric"
        />
        <TextInput
          placeholder="MM"
          style={[
            styles.inputBox,
            {
              width: "25%",
            },
          ]}
          value={questionAnswers.age.MM}
          onChangeText={(e) => {
            setQuestionAnswers((prev) => {
              if (e > 12 || e === "0")
                return {
                  ...prev,
                  age: { ...prev.age, MM: "" },
                };
              return {
                ...prev,
                age: { ...prev.age, MM: e },
              };
            });
          }}
          maxLength={2}
          keyboardType="numeric"
        />
        <TextInput
          placeholder="YYYY"
          style={styles.inputBox}
          value={questionAnswers.age.YYYY}
          onChangeText={(e) => {
            setQuestionAnswers((prev) => {
              return {
                ...prev,
                age: { ...prev.age, YYYY: e },
              };
            });
          }}
          maxLength={4}
          keyboardType="numeric"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "97%",
    paddingTop: 10,
  },
  title: {
    fontFamily: "PoppinsHeader",
    fontSize: 16,
    color: "white",
    marginBottom: 10,
    marginLeft: 30,
  },
  title2: {
    fontFamily: "PoppinsHeader",
    fontSize: 16,
    color: "white",
    marginTop: 10,
    marginBottom: 30,
    marginLeft: 30,
  },
  innerContainer: {
    flexDirection: "row",
    gap: 10,
    marginLeft: "7%",
    marginTop: 10,
  },
  inputBox: {
    backgroundColor: "white",
    width: "35%",
    height: 45,
    textAlign: "center",
    borderRadius: 10,
    fontSize: 15,
    fontFamily: "Poppins",
  },
});

export default Input;
