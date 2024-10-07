import {
  Image,
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";

const EditProfileModal = ({
  editProfileModalShow,
  setEditProfileModalShow,
  name,
  userId,
}) => {
  const [currentInput, setCurrentInput] = useState({
    name: name,
    newPassword: "",
    confirmPassword: "",
  });
  return (
    <SafeAreaView>
      <Modal
        animationType="fade"
        style={styles.modalContainer}
        transparent
        onRequestClose={() => setEditProfileModalShow(!editProfileModalShow)}
        visible={editProfileModalShow}
      >
        <Pressable
          onPress={() => setEditProfileModalShow(false)}
          style={styles.inner}
        ></Pressable>
        <View style={styles.outer}>
          <Pressable
            android_ripple={styles.ripple}
            onPress={() => setEditProfileModalShow(false)}
            style={{ position: "relative" }}
          >
            <AntDesign
              style={{ position: "absolute", right: 10, top: 8 }}
              name="closecircle"
              size={26}
              color="black"
            />
          </Pressable>
          <View style={styles.editContent}>
            <Text style={styles.editProfileTitle}>Edit Profile</Text>
            <View style={styles.inputsContainer}>
              <View style={styles.inputBoxContainer}>
                <Text>Name:</Text>
                <TextInput
                  autoCapitalize="none"
                  style={styles.inputBox}
                  value={currentInput.name}
                  onChangeText={(e) => {
                    setCurrentInput((prev) => {
                      return {
                        ...prev,
                        name: e,
                      };
                    });
                  }}
                />
              </View>
              <View style={styles.inputBoxContainer}>
              <Text>New Password:</Text>
                <TextInput
                  autoCapitalize="none"
                  style={styles.inputBox}
                  value={currentInput.password}
                  onChangeText={(e) => {
                    setCurrentInput((prev) => {
                      return {
                        ...prev,
                        password: e,
                      };
                    });
                  }}
                />
              </View>
              <View style={styles.inputBoxContainer}>
              <Text>Confirm Password:</Text>
                <TextInput
                  autoCapitalize="none"
                  style={styles.inputBox}
                  value={currentInput.confirmPassword}
                  onChangeText={(e) => {
                    setCurrentInput((prev) => {
                      return {
                        ...prev,
                        confirmPassword: e,
                      };
                    });
                  }}
                />
              </View>
            </View>
            <Pressable style={styles.submitContainer}>
              <Text style={{ fontSize: 14, fontWeight: 600 }}>Submit</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default EditProfileModal;

const styles = StyleSheet.create({
  modalContainer: {
    position: "relative",
  },
  inner: {
    height: "100%",
    backgroundColor: "black",
    opacity: 0.8,
  },
  outer: {
    backgroundColor: "white",
    borderRadius: 10,
    width: "80%",
    height: "38%",
    top: "30%",
    left: "10%",
    position: "absolute",
  },
  ripple: {
    color: "white",
    borderless: false,
  },
  details: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  header: {
    fontFamily: "PoppinsHeader",
    fontWeight: "700",
    fontSize: 16,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginTop: 10,
  },
  about: {
    paddingHorizontal: 50,
    fontSize: 12,
    fontWeight: "400",
    marginTop: 10,
    color: "#A6A6A6",
    textAlign: "center",
  },
  whatsapButton: {
    backgroundColor: "#f2a412",
    marginTop: 15,
    borderRadius: 10,
    paddingHorizontal: 90,
    paddingVertical: 8,
  },
  contactButton: {
    fontSize: 12,
    fontWeight: "700",
  },
  editProfileTitle: {
    color: "black",
    marginTop: 40,
    fontSize: 20,
    fontWeight: "600",
  },
  inputBox: {
    color: "black",
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 3,
    paddingHorizontal: 10,
    width: 100,
    flexGrow: 1
  },
  inputsContainer: {
    display: "flex",
    gap: 15,
    marginTop: 15,
  },
  editContent: {
    display: "flex",
    alignItems: "center",
  },
  submitContainer: {
    marginTop: 20,
    paddingVertical: 4,
    paddingHorizontal: 30,
    backgroundColor: "#f2a412",
    borderRadius: 7,
  },
  inputBoxContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap:8,
  }
});
