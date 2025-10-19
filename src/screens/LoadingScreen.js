import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Easing, ActivityIndicator, Text } from 'react-native';
import { Image } from 'expo-image';
import iconImage from '../../assets/icon.png';

const LoadingScreen = () => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    pulse.start();

    return () => pulse.stop();
  }, [scaleAnim]);

  return (
    <View style={styles.container}>
      {/* Animated Icon */}
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Image source={iconImage} style={styles.icon} contentFit="contain" />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // White background for black icon
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 60,
    height: 60,
  },
  text: {
    color: '#000',
    fontSize: 16,
    marginTop: 15,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});

export default LoadingScreen;
