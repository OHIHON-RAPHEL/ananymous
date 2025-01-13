import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';

const Tab = ({ title, active, setIsActive, name }) => {
  const tabOperation = () => {
    setIsActive(() => {
      const defaultValue = {
        zeroToOne: false,
        oneToTwo: false,
        threePlus: false,
      };

      if (name === 'zeroToOne') {
        if (active) return defaultValue;

        return {
          zeroToOne: true,
          oneToTwo: false,
          threePlus: false,
        };
      }
      if (name === 'oneToTwo') {
        if (active) return defaultValue;

        return {
          zeroToOne: false,
          oneToTwo: true,
          threePlus: false,
        };
      }
      if (name === 'threePlus') {
        if (active) return defaultValue;

        return {
          zeroToOne: false,
          oneToTwo: false,
          threePlus: true,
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

const Input = ({ questionAnswers,setQuestionAnswers }) => {
  const [isActive, setIsActive] = useState({
    zeroToOne: false,
    oneToTwo: false,
    threePlus: false,
  });

  useEffect(() => {
    let active;
    if (isActive.zeroToOne) active = '0 - 1 liters';
    if (isActive.oneToTwo) active = '1 - 2 liters';
    if (isActive.threePlus) active = '3+ liters';
    if (
      isActive.zeroToOne === false &&
      isActive.oneToTwo === false &&
      isActive.threePlus === false
    )
      active = '';
    setQuestionAnswers((prev) => {
      return {
        ...prev,
        waterAmount: active,
      };
    });
    const saveQuestionAnswers = async () => {
      try {
        const jsonValue = JSON.stringify(questionAnswers);
        await AsyncStorage.setItem('questionAnswers', jsonValue);
      } catch (e) {
        console.error('Error saving data:', e);
      }
    }
    saveQuestionAnswers();
  }, [isActive]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How much water do you drink daily?</Text>
      <View style={styles.tabsContainer}>
        <Tab
          title={'0 - 1 liter'}
          name={'zeroToOne'}
          active={isActive.zeroToOne}
          setIsActive={setIsActive}
        />
        <Tab
          title={'1 - 2 liters'}
          name={'oneToTwo'}
          active={isActive.oneToTwo}
          setIsActive={setIsActive}
        />
        <Tab
          title={'3+ liters'}
          name={'threePlus'}
          active={isActive.threePlus}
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
    fontSize: 16,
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
    height: 50,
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
    marginTop: 2,
    marginLeft: 21,
    fontSize: 14,
  },
});

export default Input;
