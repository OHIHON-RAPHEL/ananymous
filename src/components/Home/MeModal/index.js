import {
  View,
  Modal,
  StyleSheet,
  Pressable,
  ImageBackground,
  Image,
  Text,
  Button,
} from "react-native";
import userImg from "../../../../assets/images/userImg2.png";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import EditProfileModal from "./EditProfileModal";

const MeModal = ({
  isLight,
  isMeModalVisible,
  setIsMeModalVisible,
  innerTextColor,
  innerBackgroundColoring,
  textColor,
  backgroundColoring,
}) => {
  const [user, setUser] = useState("");
  const [editProfileModalShow, setEditProfileModalShow] = useState(false)
  useEffect(() => {
    const getLocalStorageItem = async () => {
      let token = await AsyncStorage.getItem("user");
      const decoded = jwtDecode(token);
      setUser(decoded);
      console.log(user)
    };
    getLocalStorageItem();
  }, []);
  return (
    <Modal
      animationType="slide"
      onRequestClose={() => {
        console.log("Modal has been closed from navigation.");
        setIsMeModalVisible(!isMeModalVisible);
      }}
      transparent={true}
      visible={isMeModalVisible}
    >
      <Pressable
        onPress={() => {
          setIsMeModalVisible(!isMeModalVisible);
        }}
        style={[
          styles.modalContainerBackground,
          {
            backgroundColor: isLight
              ? "rgba(0, 0, 0, 0.58)"
              : "rgba(0, 0, 0, 0.78)",
          },
        ]}
      ></Pressable>

      <View
        style={[
          styles.modalContainer,
          {
            backgroundColor: innerBackgroundColoring,
          },
        ]}
      >
        <View style={styles.imageContainer}>
          <Image source={userImg} style={styles.image} />
          <Text style={styles.nameStyle}>{user.name}</Text>
          <Text style={styles.emailStyle}>{user.email}</Text>
          <Text style={styles.emailStyle}>{user.password}</Text>
          <Pressable onPress={() => setEditProfileModalShow(true)} style={styles.editButton}><Text style={{fontSize: 14,fontWeight:600}}>Edit Profile</Text></Pressable>
        </View>
      </View>
      <EditProfileModal editProfileModalShow={editProfileModalShow} setEditProfileModalShow={setEditProfileModalShow} name={user.name} userId={user._id} />
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainerBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    width: "100%",
    height: "100%",
    zIndex: 1,
  },
  modalContainer: {
    width: "100%",
    height: "40%",
    borderTopRightRadius: 50,
    borderTopLeftRadius: 50,
    bottom: "-60%",
    zIndex: 2,
    overflow: "hidden",
  },
  image: {
    width: 80,
    height: 80,
  },
  imageContainer: {
    textAlign: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 70,
  },
  nameStyle: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: "600",
  },
  emailStyle: {
    marginTop: 4,
    fontSize: 16,
  },
  editButton: {
    paddingVertical: 5,
    paddingHorizontal: 25,
    borderRadius: 8,
    backgroundColor: '#f2a412',
  }
});

export default MeModal;
