import { View, Text, StyleSheet, Pressable } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";

const Btn = ({
  paused,
  name,
  isLight,
  startTimer,
  breakTimer,
  restartTimer,
}) => {
  let btnStyle;
  if (name === 'Start Fasting') btnStyle = styles.startBtn;
  if (name === 'Break' || name === 'Continue') btnStyle = styles.breakBtn;
  if (name === 'Clear')
    btnStyle = paused ? styles.restartBtn : styles.restartBtnInActive;

  return (
    <Pressable
      style={btnStyle}
      onPress={() => {
        if (name === 'Start Fasting') startTimer();
        if (name === 'Break' || name === 'Continue') breakTimer();
        if (name === 'Clear') paused ? restartTimer() : null;
      }}
      android_ripple={(styles.ripple, { color: isLight ? '#c7bfc7' : 'black' })}
    >
      <Text style={[styles.buttonTitle, { color: 'black' }]}>{name}</Text>
    </Pressable>
  );
};

const StartFastingBtn = ({
  isLight,
  paused,
  isRunning,
  countDown,
  setCountDown,
  setPaused,
  setIsRunning,
  setFasting,
  setDoneFasting,
  wasRunning
}) => {
  // let paused = false;
  const startTimer = useCallback(() => {
    if (countDown === 0) return;
    setPaused(false);
    setIsRunning(true);
    setFasting(true);
  });

  const restartTimer = useCallback(async () => {
    if (countDown === 0) return;

    setPaused(true);
    const storedCountDown = await AsyncStorage.getItem("countDown");
    ////////
    ///////////
    ///////
    // Don't forgot to return this to 288000
    setCountDown(JSON.parse(storedCountDown));
    setIsRunning(false);
    setFasting(false);
    setDoneFasting(false);
  });

  const breakTimer = useCallback(() => {
    if (countDown === 0) return;
    setPaused(!paused);
  });

  return (
    <View style={styles.container}>
      {!isRunning && !wasRunning ? (
        <Btn name="Start Fasting" startTimer={startTimer} isLight={isLight} />
      ) : (
        <View style={styles.breakAndRestart}>
          <Btn
            name={!paused ? 'Break' : 'Continue'}
            breakTimer={breakTimer}
            isLight={isLight}
          />
          {/* <Btn
            name="Clear"
            restartTimer={restartTimer}
            isLight={isLight}
            paused={paused}
          /> */}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },

  startBtn: {
    justifyContent: 'center',
    width: '50%',
    height: '50%',
    borderRadius: 50,
    marginLeft: 20,
    backgroundColor: '#f2a412'
  },
  breakAndRestart: {
    flexDirection: 'row',
    // height: '63%',
    // backgroundColor: 'orange',
    height: '50%',
  },
  breakBtn: {
    height: '100%',
    justifyContent: 'center',
    width: '35%',
    borderRadius: 50,
    marginLeft: 20,
    backgroundColor: '#a6a6a6',
  },
  restartBtn: {
    justifyContent: 'center',
    width: '35%',
    height: '100%',
    borderRadius: 50,
    marginLeft: 20,
    backgroundColor: '#de1616',
  },
  restartBtnInActive: {
    width: '35%',
    height: '100%',
    borderRadius: 50,
    marginLeft: 20,
    backgroundColor: 'green',
    justifyContent: 'center',
  },
  ripple: {
    color: 'black',
    borderless: false,
  },
  buttonTitle: {
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 14,
    fontWeight: "700",
    // marginTop: 11,
    fontFamily: 'Poppins',
  },
});

export default StartFastingBtn;
