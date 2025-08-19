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
import { useNavigation } from '@react-navigation/native';

const CLOUDINARY_BASE_AIBIBI =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1755005676/aiBibi_g3gano.png';

const AiBibi = () => {
  const navigation = useNavigation();
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: CLOUDINARY_BASE_AIBIBI }}
          style={styles.image}
          transition={200}
          cachePolicy='immutable'
        />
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
          onPress={() => {
            navigation.navigate('UploadImages');
          }}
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
    height: "90%",
    resizeMode: 'contain',
  },
  imageContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 0,
    height: '80%'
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
