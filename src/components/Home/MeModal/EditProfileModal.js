import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  StyleSheet,
  Button,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";

const EditProfileModal = ({ editProfileModalShow, setEditProfileModalShow }) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [favoriteMeal, setFavoriteMeal] = useState("");

  return (
    <Modal transparent visible={editProfileModalShow} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <Pressable style={styles.closeButton} onPress={() => setEditProfileModalShow(false)}>
            <AntDesign name="close" size={24} color="black" />
          </Pressable>

          {/* Profile Picture Section */}

          {/* Change Phone Number */}
          <Text style={styles.sectionTitle}>Change phone number</Text>
          <View style={styles.phoneInputContainer}>
            <View style={styles.countryCode}>
              <Text style={styles.countryCodeText}>+234</Text>
            </View>
            <TextInput
              placeholder="New phone number"
              style={styles.phoneInput}
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>

          {/* Change Password */}
          <Text style={styles.sectionTitle}>Change password</Text>
          <View style={styles.passwordInputContainer}>
            <TextInput
              placeholder="Old Password"
              secureTextEntry
              style={styles.passwordInput}
              value={oldPassword}
              onChangeText={setOldPassword}
            />
            <TextInput
              placeholder="New Password"
              secureTextEntry
              style={[styles.passwordInput, {marginLeft: 5}]}
              value={newPassword}
              onChangeText={setNewPassword}
            />
          </View>

          {/* Change Favorite Meals */}
          {/* <Text style={styles.sectionTitle}>Change favourite meals</Text>
          <TextInput
            placeholder="Replace a favorite meal"
            style={styles.favMealInput}
            value={favoriteMeal}
            onChangeText={setFavoriteMeal}
          /> */}
          {/* <Button>done</Button> */}
        </View>
      </View>
    </Modal>
  );
};

export default EditProfileModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "white",
    width: "85%",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: 15,
    right: 15,
  },
  profileContainer: {
    marginTop: 10,
    marginBottom: 10,
    position: "relative",
    alignItems: "center",
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  overlayIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#f2a412",
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 14,
    marginTop: 8,
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#d8d7d0",
    borderRadius: 8,
    marginBottom: 12,
    width: "100%",
    height: 40,
  },
  countryCode: {
    backgroundColor: "#f2a412",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginRight: 10,
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  countryCodeText: {
    color: "black",
    fontWeight: "bold",
    fontSize: 12
  },
  phoneInput: {
    flex: 1,
    fontSize: 12,
  },
  passwordInputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 12,
    height: 40
  },
  passwordInput: {
    flex: 1,
    backgroundColor: "#d8d7d0",
    padding: 10,
    borderRadius: 8,
    fontSize: 12,
  },
  favMealInput: {
    backgroundColor: "#d8d7d0",
    width: "100%",
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    marginBottom: 12,
    height: 40
  },
});
