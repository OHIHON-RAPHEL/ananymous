import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';

const CLOUDINARY_BASE_AFRICAN =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515703/african_nozpqq.png';
const CLOUDINARY_BASE_CHRISTIAN =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515705/christian_hozopj.png';
const CLOUDINARY_BASE_MUSLIM =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515711/muslim_vqvrwf.png';
const CLOUDINARY_BASE_OTHERS =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515711/others_ub7lvd.png';

const Tab = ({ src, title, active, setIsActive, name }) => {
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
            christian: false,
            muslim: false,
            nativeAfrican: false,
            others: false,
          };

          // If this tab is already active, clear the selection.
          if (active) return defaultValue;

          // Otherwise, set only this tab as active.
          if (name === 'christian') {
            return { ...defaultValue, christian: true };
          }
          if (name === 'muslim') {
            return { ...defaultValue, muslim: true };
          }
          if (name === 'nativeAfrican') {
            return { ...defaultValue, nativeAfrican: true };
          }
          if (name === 'others') {
            return { ...defaultValue, others: true };
          }
          return defaultValue;
        });
      }}
    >
      <Image
        source={{ uri: src }}
        style={styles.image}
        transition={200}
        cachePolicy='immutable'
      />
      <Text style={styles.tabTitle}>{title}</Text>
    </Pressable>
  );
};

const Input = ({ questionAnswers, setQuestionAnswers }) => {
  // Initialize local state from parent's questionAnswers.religion.
  // For "nativeAfrican" the parent's value is stored as 'african native'.
  const [isActive, setIsActive] = useState(() => {
    const selected = questionAnswers.religion || '';
    return {
      christian: selected === 'christian',
      muslim: selected === 'muslim',
      nativeAfrican: selected === 'african native',
      others: selected === 'others',
    };
  });

  useEffect(() => {
    let active = '';
    if (isActive.christian) active = 'christian';
    else if (isActive.muslim) active = 'muslim';
    else if (isActive.nativeAfrican) active = 'african native';
    else if (isActive.others) active = 'others';
    // Only update if there's a change.
    if (active !== questionAnswers.religion) {
      setQuestionAnswers((prev) => ({
        ...prev,
        religion: active,
      }));
    }
  }, [isActive, questionAnswers.religion, setQuestionAnswers]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What is your religion?</Text>
      <View style={styles.tabsContainer}>
        <Tab
          title={'Christian'}
          name={'christian'}
          src={CLOUDINARY_BASE_CHRISTIAN}
          active={isActive.christian}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Muslim'}
          name={'muslim'}
          src={CLOUDINARY_BASE_MUSLIM}
          active={isActive.muslim}
          setIsActive={setIsActive}
        />
        <Tab
          title={'African Native'}
          name={'nativeAfrican'}
          src={CLOUDINARY_BASE_AFRICAN}
          active={isActive.nativeAfrican}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Others'}
          name={'others'}
          src={CLOUDINARY_BASE_OTHERS}
          active={isActive.others}
          setIsActive={setIsActive}
        />
      </View>
      <Text style={styles.reason}>
        <Text style={{ fontFamily: 'PoppinsHeader' }}>Why do we ask? </Text>
        Some religions forbid some meals. We want to know which meals are safe
        to recommend for you.
      </Text>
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
    fontSize: 18,
    color: 'white',
    marginBottom: 10,
    marginLeft: 40,
  },
  tabsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 30,
    marginTop: 20,
    marginBottom: 40,
    justifyContent: 'center',
  },
  tabContainer: {
    height: 140,
    width: 135,
    borderRadius: 15,
    overflow: 'hidden',
    flexDirection: 'column',
  },
  image: {
    width: 393,
    height: 105,
    right: 128,
  },
  tabTitle: {
    color: 'black',
    textAlign: 'center',
    fontFamily: 'PoppinsHeader',
    fontSize: 10.8,
  },
  reason: {
    color: '#A6A6A6',
    fontSize: 14,
    fontFamily: 'Poppins',
    marginHorizontal: 38,
  },
});

export default Input;
