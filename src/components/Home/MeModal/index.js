import { View, Modal, StyleSheet, Pressable } from 'react-native';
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
  return (
    <>
      <Modal
        animationType='slide'
        onRequestClose={() => {
          console.log('Modal has been closed from navigation.');
          setIsSettingsModalVisible(!isSettingsModalVisible);
        }}
        transparent={true}
        visible={isSettingsModalVisible}
      >
        <Pressable
          onPress={() => {
            console.log('Modal has been closed from tap.');
            setIsSettingsModalVisible(!isSettingsModalVisible);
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
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    width: '100%',
    // height: '75%',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    borderbottomRightRadius: 20,
    borderbottomLeftRadius: 20,
    position: 'absolute',
    // bottom: '-25%',
    bottom: 0,
    zIndex: 2,
  },
  modalContainerBackground: {
    position: 'absolute',
    // top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
});

export default MeModal;
