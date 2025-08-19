import {
  View,
  Modal,
  StyleSheet,
  Pressable,
  ImageBackground,
} from 'react-native';
import Content from './Content';
import { Image } from 'expo-image';
// import FitnessTeam from '../../../../assets/images/coachGroup.jpg';

const CLOUDINARY_BASE_FITNESS =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1755008371/coachGroup_togsff.jpg';

const CoachesModal = ({
  isLight,
  innerTextColor,
  innerBackgroundColoring,
  textColor,
  backgroundColoring,
  isCoachesModalVisible,
  setIsCoachesModalVisible,
}) => {
  return (
    <Modal
      animationType='slide'
      onRequestClose={() => {
        console.log('Modal has been closed from navigation.');
        setIsCoachesModalVisible(!isCoachesModalVisible);
      }}
      transparent={true}
      visible={isCoachesModalVisible}
    >
      <Pressable
        onPress={() => {
          setIsCoachesModalVisible(!isCoachesModalVisible);
        }}
        style={[
          styles.modalContainerBackground,
          {
            backgroundColor: isLight
              ? 'rgba(0, 0, 0, 0.58)'
              : 'rgba(0, 0, 0, 0.78)',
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
          <Image
            source={{ uri: CLOUDINARY_BASE_FITNESS }}
            style={styles.image}
            transition={200}
            cachePolicy='immutable'
          />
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
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  modalContainer: {
    width: '100%',
    height: '65%',
    borderTopRightRadius: 50,
    borderTopLeftRadius: 50,
    bottom: '-35%',
    zIndex: 2,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageContainer: {
    width: '100%',
    height: '47%',
  },
});

export default CoachesModal;
