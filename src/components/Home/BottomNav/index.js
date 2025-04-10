import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { FontAwesome } from '@expo/vector-icons';
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { Link, useNavigation } from '@react-navigation/native';
import { Linking } from 'react-native';

const BottomNav = ({
  isCommunityModalVisible,
  setIsCommunityModalVisible,
  setIsHealthScoreModalVisible,
  isHealthScoreModalVisible,
  isMeModalVisible,
  setIsMeModalVisible,
  setTodaysTaskShow,
  setIsSettingsModalVisible,
  isSettingsModalVisible,
  isCoachesModalVisible,
  setIsCoachesModalVisible
}) => {
  const navigation = useNavigation();
  return (
    <View style={styles.navContainer}>
      <Pressable
        // onPress={() =>
        //   Linking.openURL('https://chat.whatsapp.com/CjGIIXmod6C3jHm2Ru1Znn')
        // }
        onPress={() =>
          setIsCommunityModalVisible(!isCommunityModalVisible)
        }
        android_ripple={styles.ripple}
        style={styles.navItem}
      >
        <FontAwesome name='users' size={20} color='white' />
        <Text style={styles.navText}>Community</Text>
      </Pressable>
      <Pressable
        onPress={() => setIsHealthScoreModalVisible(!isHealthScoreModalVisible)}
        android_ripple={styles.ripple}
        style={styles.navItem}
      >
        <FontAwesome name='heart' size={20} color='white' />
        <Text style={styles.navText}>Health Score</Text>
      </Pressable>
      <Pressable
        android_ripple={styles.ripple}
        onPress={() => setTodaysTaskShow(false)}
        style={[styles.navItem, styles.navItemHome]}
      >
        <FontAwesome name='home' size={35} color='black' />
      </Pressable>
      <Pressable
        onPress={() => setIsCoachesModalVisible(!isCoachesModalVisible)}
        android_ripple={styles.ripple}
        style={styles.navItem}
      >
        <FontAwesome6 name='people-group' size={20} color='white' />
        <Text style={styles.navText}>Coaches</Text>
      </Pressable>
      <Pressable
        onPress={() => setIsSettingsModalVisible(!isSettingsModalVisible)}
        android_ripple={styles.ripple}
        style={styles.navItem}
      >
        <Ionicons name='person' size={20} color='white' />
        <Text style={styles.navText}>Me</Text>
      </Pressable>
    </View>
  );
};

export default BottomNav;

const styles = StyleSheet.create({
  navContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'black',
    height: 55,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  navItem: {
    // backgroundColor: 'white',
    // width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
    // backgroundColor: 'red'
  },
  navItemHome: {
    borderRadius: 27.5,
    height: '120%',
    marginTop: -20,
    width: 55,
    backgroundColor: '#f2a412',
    borderColor: 'white',
    borderWidth: 4,
  },
  navText: {
    fontSize: 10,
    textAlign: 'center',
    color: 'white',
  },
  iconImage: {
    width: 20,
    height: 20,
    tintColor: 'white',
  },
  ripple: {
    color: 'white',
    borderless: false,
  },
});
