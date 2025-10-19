import { View, Modal, StyleSheet, Pressable } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign'; // ⬅️ add this
import Content from './Content';

const MeModal = ({
  isLight,
  isSettingsModalVisible,
  setIsSettingsModalVisible,
  innerTextColor,
  innerBackgroundColoring,
  textColor,
  backgroundColoring,
  editProfileModalShow,
  setEditProfileModalShow,
}) => {
  const close = () => setIsSettingsModalVisible(false);

  return (
    <Modal
      animationType="slide"
      transparent
      visible={isSettingsModalVisible}
      onRequestClose={close}
    >
      {/* Backdrop */}
      <Pressable
        onPress={close}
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
          onPress={close}
          style={styles.closeBtn}
          android_ripple={{ color: '#ddd', borderless: true }}
          hitSlop={10}
        >
          <AntDesign name="closecircle" size={26} color="black" />
        </Pressable>

        <Content
          textColor={textColor}
          innerTextColor={innerTextColor}
          backgroundColoring={backgroundColoring}
          editProfileModalShow={editProfileModalShow}
          setEditProfileModalShow={setEditProfileModalShow}
          setIsSettingsModalVisible={setIsSettingsModalVisible}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    // set a consistent height if you want a sheet feel (optional):
    height: '70%',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    zIndex: 2,
    overflow: 'hidden',
  },
  modalContainerBackground: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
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
});

export default MeModal;
