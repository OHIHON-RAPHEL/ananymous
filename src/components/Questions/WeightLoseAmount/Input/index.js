import { View, Text, StyleSheet, TextInput } from "react-native";

const Input = ({ questionAnswers, setQuestionAnswers }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        We believe in setting SMART & REALISTICS goals!
      </Text>
      <Text style={styles.title2}>
        How many KGs do you want to lose in 30 days?
      </Text>
      <View style={styles.innerContainer}>
        <TextInput
          placeholder="0"
          style={styles.inputBox}
          value={questionAnswers.loseKG}
          onChangeText={(e) => {
            setQuestionAnswers((prev) => {
              if (e === "0")
                return {
                  ...prev,
                  loseKG: "",
                };
              return {
                ...prev,
                loseKG: e,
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
            fontSize: 16,
          }}
        >
          KG
        </Text>
      </View>
      <Text style={styles.reason}>
        We’ve predicted you will hit your target based on the progress of 5,000+
        users like YOU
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
    fontSize: 16,
    color: "white",
    marginBottom: 10,
    marginLeft: 30,
    marginRight: 20,
  },
  title2: {
    fontFamily: "PoppinsHeader",
    fontSize: 16,
    color: "white",
    marginTop: 10,
    marginBottom: 30,
    marginLeft: 30,
    marginRight: 20,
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
    height: 45,
    textAlign: "center",
    borderRadius: 10,
    fontSize: 15,
    fontFamily: "Poppins",
  },
  reason: {
    color: '#A6A6A6',
    fontSize: 15,
    fontFamily: 'Poppins',
    marginLeft: 30,
    marginTop: 40
  },
});

export default Input;
