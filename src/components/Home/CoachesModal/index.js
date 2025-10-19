import {
  View,
  Modal,
  StyleSheet,
  Pressable,
} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign'; // ⬅️ add this
import Content from './Content';
import { Image } from 'expo-image';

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
      animationType="slide"
      transparent
      visible={isCoachesModalVisible}
      onRequestClose={() => setIsCoachesModalVisible(false)}
    >
      {/* Backdrop */}
      <Pressable
        onPress={() => setIsCoachesModalVisible(false)}
        style={[
          styles.modalContainerBackground,
          {
            backgroundColor: isLight
              ? 'rgba(0, 0, 0, 0.58)'
              : 'rgba(0, 0, 0, 0.78)',
          },
        ]}
      />

      {/* Bottom sheet */}
      <View
        style={[
          styles.modalContainer,
          { backgroundColor: innerBackgroundColoring },
        ]}
      >
        {/* Close button */}
        <Pressable
          onPress={() => setIsCoachesModalVisible(false)}
          style={styles.closeBtn}
          android_ripple={{ color: '#ddd', borderless: true }}
          hitSlop={10}
        >
          <AntDesign name="closecircle" size={26} color="black" />
        </Pressable>

        <View style={styles.imageContainer}>
          <Image
            source={{ uri: CLOUDINARY_BASE_FITNESS }}
            style={styles.image}
            transition={200}
            cachePolicy="immutable"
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
    top: 0, left: 0, right: 0, bottom: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  modalContainer: {
    position: 'absolute',
    bottom: 0,                  // ⬅️ replaces bottom:'-35%'
    width: '100%',
    height: '65%',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    zIndex: 2,
    overflow: 'hidden',
  },
  closeBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 5,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 16,
    padding: 2,
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  imageContainer: {
    width: '100%',
    height: '47%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

export default CoachesModal;
