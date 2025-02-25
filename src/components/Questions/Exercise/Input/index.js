import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';

const Tab = ({ title, active, setIsActive, name }) => {
 
  return (
    <Pressable
      style={[
        styles.tabContainer,
        { backgroundColor: active ? '#f2a412' : 'white' },
      ]}
      onPress={() => {
        setIsActive((prev) => {
          // Define a default value with no selection.
          const defaultValue = {
            oncedaily: false,
            twicedaily: false,
            threetimesdaily: false,
            almosteveryday: false,
            newtoexercise: false
          };

          // If this tab is already active, clear the selection.
          if (active) return defaultValue;

          // Otherwise, set only this tab as active.
          if (name === 'oncedaily') {
            return { ...defaultValue, oncedaily: true };
          }
          if (name === 'twicedaily') {
            return { ...defaultValue, twicedaily: true };
          }
          if (name === 'threetimesdaily') {
            return { ...defaultValue, threetimesdaily: true };
          }
          if (name === 'almosteveryday') {
            return { ...defaultValue, almosteveryday: true };
          }
          if (name === 'newtoexercise') {
            return { ...defaultValue, newtoexercise: true };
          }
          return defaultValue;
        });
      }}
    >
      <Text style={styles.tabTitle}>{title}</Text>
    </Pressable>
  );
};

const Input = ({ questionAnswers,setQuestionAnswers }) => {
  const [isActive, setIsActive] = useState(() => {
    const selected = questionAnswers.exerciseAmount || '';
    return {
      oncedaily: selected === 'oncedaily',
      twicedaily: selected === 'twicedaily',
      threetimesdaily: selected === 'threetimesdaily',
      almosteveryday: selected === 'almosteveryday',
      newtoexercise: selected === 'newtoexercise'
    };
  });

  useEffect(() => {
    let active = '';
    if (isActive.oncedaily) active = 'oncedaily';
    else if (isActive.twicedaily) active = 'twicedaily';
    else if (isActive.threetimesdaily) active = 'threetimesdaily';
    else if (isActive.almosteveryday) active = 'almosteveryday';
    else if (isActive.newtoexercise) active = 'newtoexercise'
    // Only update if there's a change.
    if (active !== questionAnswers.exerciseAmount) {
      setQuestionAnswers((prev) => ({
        ...prev,
        exerciseAmount: active,
      }));
    }
  }, [isActive, questionAnswers.exerciseAmount, setQuestionAnswers]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How often do you exercise?</Text>
      <View style={styles.tabsContainer}>
      <Tab
          title={'New to exercise'}
          name={'newtoexercise'}
          active={isActive.newtoexercise}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Once weekly'}
          name={'oncedaily'}
          active={isActive.oncedaily}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Twice weekly'}
          name={'twicedaily'}
          active={isActive.twicedaily}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Three times weekly'}
          name={'threetimesdaily'}
          active={isActive.threetimesdaily}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Almost every day'}
          name={'almosteveryday'}
          active={isActive.almosteveryday}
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
    marginTop: 1,
    marginLeft: 21,
    fontSize: 14,
  },
});

export default Input;
