import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';

const Tab = ({ title, active, setIsActive, name }) => {
  const tabOperation = () => {
    setIsActive(() => {
      const defaultValue = {
        onceDaily: false,
        twiceDaily: false,
        threeTimesDaily: false,
        almostEveryDay: false,
      };

      if (name === 'onceDaily') {
        if (active) return defaultValue;

        return {
          onceDaily: true,
          twiceDaily: false,
          threeTimesDaily: false,
          almostEveryDay: false,
        };
      }
      if (name === 'twiceDaily') {
        if (active) return defaultValue;

        return {
          onceDaily: false,
          twiceDaily: true,
          threeTimesDaily: false,
          almostEveryDay: false,
        };
      }
      if (name === 'threeTimesDaily') {
        if (active) return defaultValue;

        return {
          onceDaily: false,
          twiceDaily: false,
          threeTimesDaily: true,
          almostEveryDay: false,
        };
      }
      if (name === 'almostEveryDay') {
        if (active) return defaultValue;

        return {
          onceDaily: false,
          twiceDaily: false,
          threeTimesDaily: false,
          almostEveryDay: true,
        };
      }
    });
  };
  return (
    <Pressable
      style={[
        styles.tabContainer,
        { backgroundColor: active ? '#f2a412' : 'white' },
      ]}
      onPress={tabOperation}
    >
      <Text style={styles.tabTitle}>{title}</Text>
    </Pressable>
  );
};

const Input = ({ setQuestionAnswers }) => {
  const [isActive, setIsActive] = useState({
    onceDaily: false,
    twiceDaily: false,
    threeTimesDaily: false,
    almostEveryDay: false,
  });

  useEffect(() => {
    let active;
    if (isActive.onceDaily) active = 'once weekly';
    if (isActive.twiceDaily) active = 'twice weekly';
    if (isActive.threeTimesDaily) active = 'three times weekly';
    if (isActive.almostEveryDay) active = 'almost everyday';
    if (
      isActive.onceDaily === false &&
      isActive.twiceDaily === false &&
      isActive.threeTimesDaily === false &&
      isActive.almostEveryDay === false
    )
      active = '';
    setQuestionAnswers(prev => {
      return {
        ...prev,
        exerciseAmount: active,
      };
    });
  }, [isActive]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How often do you exercise?</Text>
      <View style={styles.tabsContainer}>
        <Tab
          title={'Once weekly'}
          name={'onceDaily'}
          active={isActive.onceDaily}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Twice weekly'}
          name={'twiceDaily'}
          active={isActive.twiceDaily}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Three times weekly'}
          name={'threeTimesDaily'}
          active={isActive.threeTimesDaily}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Almost every day'}
          name={'almostEveryDay'}
          active={isActive.almostEveryDay}
          setIsActive={setIsActive}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '97%',
    // backgroundColor: 'blue',
    paddingTop: 10,
  },
  title: {
    fontFamily: 'PoppinsHeader',
    fontSize: 18,
    color: 'white',
    marginBottom: 10,
    marginLeft: 22,
  },
  tabsContainer: {
    gap: 30,
    marginTop: 30,
    marginBottom: 40,
    marginLeft: 20,
  },
  tabContainer: {
    // backgroundColor: 'white',
    height: 70,
    width: '93%',
    borderRadius: 15,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  tabTitle: {
    color: 'black',
    // textAlign: 'center',
    // fontFamily: 'PoppinsHeader',
    fontFamily: 'Poppins',
    marginTop: 1,
    marginLeft: 21,
    fontSize: 16,
  },
});

export default Input;
