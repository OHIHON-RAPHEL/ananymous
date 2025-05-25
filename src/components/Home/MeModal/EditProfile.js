import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const EditProfile = ({editProfileModalShow,
    setEditProfileModalShow}) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.button, { backgroundColor: '#ecf0f1' }]}
        onPress={() => setEditProfileModalShow(!editProfileModalShow)}
        android_ripple={styles.ripple}
      >
        <Text style={[styles.buttonTitle, { color: 'black' }]}>EDIT PROFILE </Text>
      </Pressable>
    </View>
  );
};

export default EditProfile;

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
