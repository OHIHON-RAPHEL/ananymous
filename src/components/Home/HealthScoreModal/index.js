import {
  View,
  Modal,
  StyleSheet,
  Pressable,
  Text,
  ImageBackground,
} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign'; // ⬅️ add this
import Content from './Content';

const HealthScoreModal = ({
  isLight,
  isHealthScoreModalVisible,
  setIsHealthScoreModalVisible,
  innerTextColor,
  innerBackgroundColoring,
  textColor,
  backgroundColoring,
}) => {
  return (
    <Modal
      animationType="slide"
      onRequestClose={() => setIsHealthScoreModalVisible(false)}
      transparent
      visible={isHealthScoreModalVisible}
    >
      <Pressable
        onPress={() => setIsHealthScoreModalVisible(false)}
        style={[
          styles.modalContainerBackground,
          {
            backgroundColor: isLight
              ? 'rgba(0, 0, 0, 0.58)'
              : 'rgba(0, 0, 0, 0.78)',
          },
        ]}
      />
      <View
        style={[
          styles.modalContainer,
          { backgroundColor: innerBackgroundColoring },
        ]}
      >
        {/* Close button */}
        <Pressable
          onPress={() => setIsHealthScoreModalVisible(false)}
          style={styles.closeBtn}
          android_ripple={{ color: '#ddd', borderless: true }}
          hitSlop={10}
        >
          <AntDesign name="closecircle" size={26} color="black" />
        </Pressable>

        {/* <ImageBackground source={healthScore} style={styles.image}> */}
        <Content
          textColor={textColor}
          innerTextColor={innerTextColor}
          backgroundColoring={backgroundColoring}
          innerBackgroundColoring={innerBackgroundColoring}
        />
        {/* </ImageBackground> */}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainerBackground: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',           // ⬅️ fixed stray space
    height: '100%',
    zIndex: 1,
  },
  modalContainer: {
    width: '100%',
    height: '70%',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    position: 'absolute',
    bottom: 0,               // ⬅️ removed duplicate/invalid bottom:'-30%'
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
  image: {
    zIndex: 2,
    width: '100%',
    height: 600,
  },
});

export default HealthScoreModal;
