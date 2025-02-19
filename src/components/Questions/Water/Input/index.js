import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

const Tab = ({ title, active, setIsActive, name }) => {
  const tabOperation = () => {
    setIsActive(() => {
      const defaultValue = {
        zeroToOne: false,
        oneToTwo: false,
        threePlus: false,
      };

      // If this tab is already active, clear the selection.
      if (active) return defaultValue;

      // Otherwise, set only this tab as active.
      if (name === 'zeroToOne') {
        return { ...defaultValue, zeroToOne: true };
      }
      if (name === 'oneToTwo') {
        return { ...defaultValue, oneToTwo: true };
      }
      if (name === 'threePlus') {
        return { ...defaultValue, threePlus: true };
      }
      return defaultValue;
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

const Input = ({ questionAnswers, setQuestionAnswers }) => {
  // Initialize local state from parent's waterAmount.
  // If questionAnswers.waterAmount is already set,
  // mark the corresponding option as active.
  const [isActive, setIsActive] = useState(() => {
    const selected = questionAnswers.waterAmount || '';
    return {
      zeroToOne: selected === '0 - 1 liters',
      oneToTwo: selected === '1 - 2 liters',
      threePlus: selected === '3+ liters',
    };
  });

  useEffect(() => {
    // Determine which option is active.
    let active = '';
    if (isActive.zeroToOne) active = '0 - 1 liters';
    else if (isActive.oneToTwo) active = '1 - 2 liters';
    else if (isActive.threePlus) active = '3+ liters';
    else active = '';

    // Update parent's state only if there's a change.
    if (active !== questionAnswers.waterAmount) {
      setQuestionAnswers((prev) => ({
        ...prev,
        waterAmount: active,
      }));
    }

    // Save the updated questionAnswers to AsyncStorage.
    const saveQuestionAnswers = async () => {
      try {
        const jsonValue = JSON.stringify({
          ...questionAnswers,
          waterAmount: active,
        });
        await AsyncStorage.setItem('questionAnswers', jsonValue);
      } catch (e) {
        console.error('Error saving data:', e);
      }
    };
    saveQuestionAnswers();
  }, [isActive, questionAnswers.waterAmount, setQuestionAnswers]);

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
    height: 50,
    width: '93%',
    borderRadius: 15,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  tabTitle: {
    color: 'black',
    fontFamily: 'Poppins',
    marginTop: 2,
    marginLeft: 21,
    fontSize: 14,
  },
});

export default Input;
