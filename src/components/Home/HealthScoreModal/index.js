import {
  View,
  Modal,
  StyleSheet,
  Pressable,
  Text,
  ImageBackground,
  
} from 'react-native';
import { useCallback } from 'react';
import healthScore from '../../../../assets/images/healthScore.png';
import Content from './Content';

const HealthScoreModal = ({
  isLight,
  isHealthScoreModalVisible,
  setIsHealthScoreModalVisible,
  innerTextColor,
  innerBackgroundColoring,
  textColor,
  backgroundColoring,
  Navigation

}) => {

  return (
    <Modal
      animationType="slide"
      onRequestClose={() => {
        console.log('Modal has been closed from navigation.');
        setIsHealthScoreModalVisible(!isHealthScoreModalVisible);
      }}
      transparent={true}
      visible={isHealthScoreModalVisible}
    >
      <Pressable
        onPress={() => {
          console.log('Modal has been closed from tap.');
          setIsHealthScoreModalVisible(!isHealthScoreModalVisible);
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
    // top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: ' 100%',
    height: '20%',
    zIndex: 1,
  },
  modalContainer: {
    width: '100%',
     height: '65%',
    borderTopRightRadius: 50,
    borderTopLeftRadius: 50,
    // bottom: '-35%',
    bottom: 0,
    position: 'absolute',
    zIndex: 2,
    overflow: 'hidden',
  },
  image: {
    zIndex: 2,
    width:'100%',
    height: 600,
  },
  backBtn:{
    paddingHorizontal:10,
    paddingVertical:20,
    backgroundColor: '#eee',
    margin:20,
    borderRadius:10,
    justifyContent: 'center'
  }
});

export default HealthScoreModal;
