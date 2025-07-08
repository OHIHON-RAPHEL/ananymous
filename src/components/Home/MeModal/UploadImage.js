import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const UploadImage = ({setIsSettingsModalVisible}) => {
    const navigation = useNavigation()
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.button, { backgroundColor: '#ecf0f1' }]}
        onPress={() => {navigation.navigate('UploadImages2'); setIsSettingsModalVisible(false)}}
        android_ripple={styles.ripple}
      >
        <Text style={[styles.buttonTitle, { color: 'black' }]}>Upload Your Pictures To Bibi</Text>
      </Pressable>
    </View>
  );
};

export default UploadImage;

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'col',
    gap: 5,
  },
  button: {
    width: '100%',
    // height: '27%',
    padding: 14,
    borderRadius: 20,
    marginRight: '5%',
    justifyContent: 'center',
  },
  ripple: {
    color: 'white',
    borderless: false,
  },
  buttonTitle: {
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 13,
    fontFamily: 'Poppins',
    fontWeight: '500',
  },
  hidden: {
    display: 'hidden',
  },
});
