import { View, Text, StyleSheet, TextInput } from "react-native";

const Input = ({ questionAnswers, setQuestionAnswers }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        We don't focus on numbers, but on progress
      </Text>
      <Text style={styles.title2}>What is your current weight?</Text>
      <View style={styles.innerContainer}>
        <TextInput
          placeholder="0"
          style={styles.inputBox}
          value={questionAnswers.currentKG}
          onChangeText={(e) => {
            setQuestionAnswers((prev) => {
              if (e === "0")
                return {
                  ...prev,
                  currentKG: "",
                };
              return {
                ...prev,
                currentKG: e,
              };
            });
          }}
          maxLength={4}
          keyboardType="numeric"
        />
        <Text
          style={{
            color: "#a6a6a6",
            fontFamily: "PoppinsHeader",
            fontSize: 18,
          }}
        >
          KG
        </Text>
      </View>
      <Text style={styles.reason}>
        Your weight today is just a number. Every choice you make brings you
        closer to a healthier you!
      </Text>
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
    fontSize: 18,
    color: "white",
    marginBottom: 10,
    marginLeft: 30,
  },
  title2: {
    fontFamily: "PoppinsHeader",
    fontSize: 18,
    color: "white",
    marginTop: 10,
    marginBottom: 30,
    marginLeft: 30,
  },
  innerContainer: {
    flexDirection: "row",
    gap: 15,
    marginLeft: "7%",
    marginTop: 10,
    alignItems: "center",
  },
  inputBox: {
    backgroundColor: "white",
    width: "25%",
    height: 60,
    textAlign: "center",
    borderRadius: 10,
    fontSize: 15,
    fontFamily: "Poppins",
  },
  reason: {
    color: "#A6A6A6",
    fontSize: 15,
    fontFamily: "Poppins",
    marginLeft: 30,
    marginTop: 40,
  },
});

export default Input;
