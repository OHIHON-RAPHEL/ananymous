import {
  View,
  Modal,
  StyleSheet,
  Pressable,
  ImageBackground,
  Image,
} from "react-native";
import Content from "./Content";
import coach from "../../../../assets/images/coach.jpg";
import FitnessTeam from "../../../../assets/images/fitnessTeam2.jpeg";

const CommunityModal = ({
  isLight,
  isCommunityModalVisible,
  setIsCommunityModalVisible,
  innerTextColor,
  innerBackgroundColoring,
  textColor,
  backgroundColoring,
}) => {
  return (
    <Modal
      animationType="slide"
      onRequestClose={() => {
        console.log("Modal has been closed from navigation.");
        setIsCommunityModalVisible(!isCommunityModalVisible);
      }}
      transparent={true}
      visible={isCommunityModalVisible}
    >
      <Pressable
        onPress={() => {
          setIsCommunityModalVisible(!isCommunityModalVisible);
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
          <Image source={FitnessTeam} style={styles.image} />
        </View>
        <Content
          textColor={textColor}
          innerTextColor={innerTextColor}
          backgroundColoring={backgroundColoring}
          innerBackgroundColoring={innerBackgroundColoring}
        />
      </View>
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
    height: "65%",
    borderTopRightRadius: 50,
    borderTopLeftRadius: 50,
    bottom: "-35%",
    zIndex: 2,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imageContainer: {
    width: '100%',
    height: '47%'
  }
});

export default CommunityModal;
