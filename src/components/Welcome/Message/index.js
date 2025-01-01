import { View, Text, StyleSheet } from "react-native";

const Message = () => {
  return (
    <View style={styles.container}>
      <View style={styles.messageContainer}>
        <Text style={styles.title}>A new YOU is just 10 questions away</Text>
        <Text style={styles.message}>
          We will ask you 10 questions to personalize your experience and help
          you achieve your health and weight loss goals.
        </Text>
        <Text style={styles.ready}>Are you ready?</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "black",
    marginTop: "10%",
    // backgroundColor:'red'
  },
  messageContainer: {
    gap: 25,
  },
  title: {
    color: "white",
    fontSize: 21,
    marginHorizontal: 25,
    fontWeight: "600",
    fontFamily: "PoppinsHeader",
  },
  message: {
    color: "#A6A6A6",
    fontSize: 17,
    marginHorizontal: 25,
    fontWeight: "600",
    fontFamily: "Poppins",
  },
  ready: {
    color: "#A6A6A6",
    fontSize: 25,
    marginHorizontal: 25,
    fontWeight: "600",
    fontFamily: "Poppins",
  },
});

export default Message;
