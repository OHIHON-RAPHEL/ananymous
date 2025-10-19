import React, { useState, useContext } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  Alert,
  ScrollView,
} from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../../../../utils/AuthContext';

const UploadImages = () => {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const { saveUploadedImages } = useContext(AuthContext);

  // Keep your original sizes
  const H_MARGIN = 30;
  const GAP = 10;
  const MAIN_W = Math.min(width * 0.8, 320);
  const MAIN_AR = 4 / 3;
  const THUMB_W = Math.min((width - H_MARGIN * 2 - GAP) / 2, 160);
  const THUMB_AR = 1;

  const MAIN_ICON = Math.round(MAIN_W * 0.28);
  const THUMB_ICON = Math.round(THUMB_W * 0.33);

  const [firstImage, setFirstImage] = useState(null);
  const [secondImage, setSecondImage] = useState(null);
  const [thirdImage, setThirdImage] = useState(null);

  const requestLibraryPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need access to your library to upload images.');
      return false;
    }
    return true;
  };

  const pickImage = async (setImage) => {
    const ok = await requestLibraryPermission();
    if (!ok) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.9,
      selectionLimit: 1,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setImage(result.assets[0].uri);
    }
  };

  const saveImages = async () => {
    try {
      const stored = await AsyncStorage.getItem('userData');
      const userData = stored ? JSON.parse(stored) : null;
      const email = userData?.email;
      if (!email) {
        Alert.alert('Error', 'Unable to find your account email.');
        return;
      }

      const formData = new FormData();
      formData.append('email', email);

      const addIfPresent = (uri, name) => {
        if (!uri) return;
        formData.append('images', { uri, name, type: 'image/jpeg' });
      };
      addIfPresent(firstImage, 'image1.jpg');
      addIfPresent(secondImage, 'image2.jpg');
      addIfPresent(thirdImage, 'image3.jpg');

      await saveUploadedImages({ formData });
      Alert.alert('Success', 'Images uploaded successfully.');
      navigation.navigate('generatingPlan');
    } catch (error) {
      console.error('Image upload failed:', error);
      Alert.alert('Upload failed', error?.message || 'Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Scrollable content */}
      <View style={styles.scrollWrapper}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ marginTop: 20, alignItems: 'center' }}>
            <Text style={styles.title}>Image/Video</Text>
          </View>

          {/* Main picker */}
          <View style={{ marginTop: 20, alignItems: 'center' }}>
            {firstImage ? (
              <Image
                source={{ uri: firstImage }}
                style={{ width: MAIN_W, height: MAIN_W / MAIN_AR, borderRadius: 15 }}
                resizeMode="cover"
              />
            ) : (
              <Pressable
                style={[styles.uploadPicker, { width: MAIN_W, aspectRatio: MAIN_AR }]}
                onPress={() => pickImage(setFirstImage)}
                android_ripple={{ color: '#000' }}
              >
                <FontAwesome5 name="plus" size={MAIN_ICON} color="#a6a6a6" />
              </Pressable>
            )}
          </View>

          {/* Two thumbnails */}
          <View
            style={{
              marginTop: 10,
              flexDirection: 'row',
              justifyContent: 'center',
              gap: GAP,
              alignItems: 'center',
            }}
          >
            {secondImage ? (
              <Image
                source={{ uri: secondImage }}
                style={{ width: THUMB_W, height: THUMB_W / THUMB_AR, borderRadius: 15 }}
                resizeMode="cover"
              />
            ) : (
              <Pressable
                style={[styles.uploadPicker2, { width: THUMB_W, aspectRatio: THUMB_AR }]}
                onPress={() => pickImage(setSecondImage)}
                android_ripple={{ color: '#000' }}
              >
                <FontAwesome5 name="plus" size={THUMB_ICON} color="#a6a6a6" />
              </Pressable>
            )}

            {thirdImage ? (
              <Image
                source={{ uri: thirdImage }}
                style={{ width: THUMB_W, height: THUMB_W / THUMB_AR, borderRadius: 15 }}
                resizeMode="cover"
              />
            ) : (
              <Pressable
                style={[styles.uploadPicker2, { width: THUMB_W, aspectRatio: THUMB_AR }]}
                onPress={() => pickImage(setThirdImage)}
                android_ripple={{ color: '#000' }}
              >
                <FontAwesome5 name="plus" size={THUMB_ICON} color="#a6a6a6" />
              </Pressable>
            )}
          </View>

          <Text style={styles.shareTitle}>
            Share With <Text style={{ color: '#f2a412' }}>BIBI</Text>
          </Text>

          <Text style={styles.reason}>
            Our AI coach analyzes your pictures and tailor your routines according to your
            data and wellness goals.
          </Text>
        </ScrollView>
      </View>

      {/* Fixed footer buttons (always visible) */}
      <View style={styles.footer}>
        <Pressable onPress={() => navigation.navigate('generatingPlan')}>
          <Text style={{ color: '#f2a412' }}>SKIP</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => navigation.navigate('generatingPlan')} android_ripple={{ color: '#ccc' }}>
          <Text style={styles.buttonTitle}>Next</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default UploadImages;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'black',
  },
  scrollWrapper: {
    flex: 1, // Scroll area takes all available space above the footer
  },
  scrollContent: {
    paddingHorizontal: 30,
    paddingBottom: 24, // space inside scroll (footer sits outside)
  },
  title: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },
  uploadPicker: {
    backgroundColor: '#e8e8e8',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    overflow: 'hidden',
  },
  uploadPicker2: {
    backgroundColor: '#e8e8e8',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    overflow: 'hidden',
  },
  shareTitle: {
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 25,
  },
  reason: {
    color: '#A6A6A6',
    fontSize: 14,
    fontFamily: 'Poppins',
    marginHorizontal: 30,
    marginTop: 20,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 30,
    paddingVertical: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.08)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'black',
  },
  button: {
    backgroundColor: 'white',
    width: 100,
    height: 40,
    borderRadius: 50,
    justifyContent: 'center',
  },
  buttonTitle: {
    color: 'black',
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 13,
    fontFamily: 'Poppins',
    fontWeight: '700',
  },
});
