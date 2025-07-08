import { Image, Linking, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";

const CoachModal = ({
  coachModalShow,
  setCoachModalShow,
  name,
  role,
  about,
  image,
  whatsapLink,
}) => {
  return (
    <SafeAreaView>
      <Modal
        animationType="fade"
        style={styles.modalContainer}
        transparent
        onRequestClose={() => setCoachModalShow(!coachModalShow)}
        visible={coachModalShow}
      >
        <Pressable
          onPress={() => setCoachModalShow(false)}
          style={styles.inner}
        ></Pressable>
        <View style={styles.outer}>
          <Pressable android_ripple={styles.ripple} onPress={() => setCoachModalShow(false)} style={{position: 'relative'}}>
            <AntDesign style={{position: 'absolute',right: 10, top: 8}} name="closecircle" size={26} color="black" />
          </Pressable>
          <View style={styles.details}>
            <Text style={styles.header}>{name} - {role}</Text>
            <Image style={styles.image} source={image} />
            <Text style={styles.about}>{about}</Text>
            <Pressable onPress={() => Linking.openURL(whatsapLink)} style={styles.whatsapButton}>
                <Text style={styles.contactButton}>Contact</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CoachModal;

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
    height: "34%",
    top: "33%",
    left: "10%",
    position: "absolute",
  },
  ripple: {
    color: "white",
    borderless: false,
  },
  details: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20
  },
  header: {
    fontFamily: 'PoppinsHeader',
    fontWeight: '700',
    fontSize: 16
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginTop: 10
  },
  about: {
    paddingHorizontal: 50,
    fontSize: 12,
    fontWeight: '400',
    marginTop: 10,
    color: "#A6A6A6",
    textAlign: 'center'
  },
  whatsapButton: {
    backgroundColor: '#f2a412',
    marginTop: 15,
    borderRadius: 10,
    paddingHorizontal: 90,
    paddingVertical: 8
  },
  contactButton: {
    fontSize: 12,
    fontWeight: '700'
  }
});
