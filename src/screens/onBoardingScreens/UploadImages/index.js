import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useState, useEffect, useContext } from 'react';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../../../../utils/AuthContext';

const UploadImages = () => {
  const navigation = useNavigation();

  const [firstImage, setFirstImage] = useState(null);
  const [secondImage, setSecondImage] = useState(null);
  const [thirdImage, setThirdImage] = useState(null);

  const { saveUploadedImages } = useContext(AuthContext);

  const pickImage = async ({ setImage }) => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const saveImages = async () => {
    const formData = new FormData();
    const storedData = await AsyncStorage.getItem('userData');
    const userData = storedData ? JSON.parse(storedData) : null;
    console.log(userData);
    const email = userData.email;

    formData.append('email', email); // Replace with actual user ID from context or storage

    if (firstImage) {
      formData.append('images', {
        uri: firstImage,
        name: 'image1.jpg',
        type: 'image/jpeg',
      });
    }
    if (secondImage) {
      formData.append('images', {
        uri: secondImage,
        name: 'image2.jpg',
        type: 'image/jpeg',
      });
    }
    if (thirdImage) {
      formData.append('images', {
        uri: thirdImage,
        name: 'image3.jpg',
        type: 'image/jpeg',
      });
    }
    console.log(formData._parts[0]);

    try {
      const response = await saveUploadedImages({ formData });

      const result = await response.json();
      console.log('Upload result:', result);
      // navigation.navigate('generatingPlan');
    } catch (error) {
      console.error('Image upload failed:', error);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={{ marginTop: 20, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontSize: 30, fontWeight: 'bold' }}>
          Image/Video
        </Text>
      </View>
      <View style={{ marginTop: 20, alignItems: 'center' }}>
        {firstImage ? (
          <Image
            source={{ uri: firstImage }}
            style={{ width: 250, height: 270, borderRadius: 15 }}
          />
        ) : (
          <Pressable
            style={styles.uploadPicker}
            onPress={() => pickImage({ setImage: setFirstImage })}
            android_ripple={styles.ripple}
          >
            <FontAwesome5 name='plus' size={70} color='#a6a6a6' />
          </Pressable>
        )}
      </View>
      <View
        style={{
          marginTop: 10,
          flexDirection: 'row',
          justifyContent: 'center',
          gap: 10,
          alignItems: 'center',
        }}
      >
        {secondImage ? (
          <Image
            source={{ uri: secondImage }}
            style={{ width: 120, height: 110, borderRadius: 15 }}
          />
        ) : (
          <Pressable
            style={styles.uploadPicker2}
            onPress={() => pickImage({ setImage: setSecondImage })}
            android_ripple={styles.ripple}
          >
            <FontAwesome5 name='plus' size={40} color='#a6a6a6' />
          </Pressable>
        )}
        {thirdImage ? (
          <Image
            source={{ uri: thirdImage }}
            style={{ width: 120, height: 110, borderRadius: 15 }}
          />
        ) : (
          <Pressable
            style={styles.uploadPicker2}
            onPress={() => pickImage({ setImage: setThirdImage })}
            android_ripple={styles.ripple}
          >
            <FontAwesome5 name='plus' size={40} color='#a6a6a6' />
          </Pressable>
        )}
      </View>
      <Text
        style={{
          color: 'white',
          fontSize: 25,
          fontWeight: 'bold',
          textAlign: 'center',
          marginTop: 15,
        }}
      >
        Share With <Text style={{ color: '#f2a412' }}>BIBI</Text>
      </Text>
      <Text style={styles.reason}>
        Our AI coach analyzes your photos and tailors your routines according to
        your igoals, preferences, and medical conditions, all under the careful
        supervision of our certified coaches. This approach helps you achieve
        your goals 3x faster.
      </Text>
      <View style={styles.buttonContainer}>
        <Text style={{ color: '#f2a412' }}>SKIP</Text>
        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('generatingPlan')}
          android_ripple={styles.ripple}
        >
          <Text style={styles.buttonTitle}>Next</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default UploadImages;

const styles = StyleSheet.create({
  container: {
    height: '100%',
    backgroundColor: 'black',
  },
  ripple: {
    color: 'black',
    borderless: false,
  },
  uploadPicker: {
    width: 250,
    height: 270,
    backgroundColor: '#e8e8e8',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  uploadPicker2: {
    width: 120,
    height: 110,
    backgroundColor: '#e8e8e8',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  reason: {
    color: '#A6A6A6',
    fontSize: 14,
    fontFamily: 'Poppins',
    marginHorizontal: 30,
    marginTop: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 30,
  },
  button: {
    backgroundColor: 'white',
    width: 100,
    height: 40,
    borderRadius: 50,
    // marginLeft: '48%',
    justifyContent: 'center',
  },
  buttonTitle: {
    color: 'black',
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 13,
    fontFamily: 'Poppins',
    fontWeight: '700',
    // marginTop: 12,
  },
});
