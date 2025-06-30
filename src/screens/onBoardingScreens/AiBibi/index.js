import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import AiBibiImage from '../../../../assets/images/aiBibi.png';
import { useNavigation } from '@react-navigation/native';

const AiBibi = () => {
    const navigation = useNavigation()
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.imageContainer}>
        <Image style={styles.image} source={AiBibiImage} alt='ai bibi image' />
      </View>
      {/* <View style={styles.textContainer}>
        <Text style={{ color: 'white', fontSize: 40,fontWeight: 'bold' }}>
          Meet <Text style={{ color: '#f2a412' }}>BIBI</Text>
        </Text>
        <Text style={{ color: 'white', fontSize: 35,fontWeight: 'bold' }}>
          your AI Coach
        </Text>
      </View> */}
      <View style={styles.buttonContainer}>
        <Pressable
          style={styles.button}
          onPress={() => {navigation.navigate('UploadImages')}}
          android_ripple={styles.ripple}
        >
          <Text style={styles.buttonTitle}>Next</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AiBibi;

const styles = StyleSheet.create({
  container: {
    height: '100%',
    backgroundColor: 'black',
  },
  image: {
    width: 350,
    height: 550,
  },
  imageContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 70,
  },
  textContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    marginTop: 50,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: 'white',
    width: 100,
    height: 40,
    borderRadius: 50,
    // marginLeft: '48%',
    justifyContent: 'center',
  },
  ripple: {
    color: 'black',
    borderless: false,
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
