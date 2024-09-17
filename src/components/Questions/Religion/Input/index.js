import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import christian from '../../../../../assets/images/christian.png';
import muslim from '../../../../../assets/images/muslim.png';
import african from '../../../../../assets/images/african.png';
import others from '../../../../../assets/images/others.png';

const Tab = ({ src, title, active, setIsActive, name }) => {
  return (
    <Pressable
      style={[
        styles.tabContainer,
        { backgroundColor: active ? '#f2a412' : 'white' },
      ]}
      onPress={() => {
        setIsActive(prev => {
          const defaultValue = {
            christian: false,
            muslim: false,
            nativeAfrican: false,
            others: false,
          };

          if (name === 'christian') {
            if (active) return defaultValue;

            return {
              christian: true,
              muslim: false,
              nativeAfrican: false,
              others: false,
            };
          }
          if (name === 'muslim') {
            if (active) return defaultValue;

            return {
              christian: false,
              muslim: true,
              nativeAfrican: false,
              others: false,
            };
          }
          if (name === 'nativeAfrican') {
            if (active) return defaultValue;

            return {
              christian: false,
              muslim: false,
              nativeAfrican: true,
              others: false,
            };
          }
          if (name === 'others') {
            if (active) return defaultValue;

            return {
              christian: false,
              muslim: false,
              nativeAfrican: false,
              others: true,
            };
          }
        });
      }}
    >
      <Image style={styles.image} source={src} />
      <Text style={styles.tabTitle}>{title}</Text>
    </Pressable>
  );
};

const Input = ({ setQuestionAnswers }) => {
  const [isActive, setIsActive] = useState({
    christian: false,
    muslim: false,
    nativeAfrican: false,
    others: false,
  });

  useEffect(() => {
    let active;
    if (isActive.christian) active = 'christian';
    if (isActive.muslim) active = 'muslim';
    if (isActive.nativeAfrican) active = 'african native';
    if (isActive.others) active = 'others';
    if (
      isActive.christian === false &&
      isActive.muslim === false &&
      isActive.nativeAfrican === false &&
      isActive.others === false
    )
      active = '';
    setQuestionAnswers(prev => {
      return {
        ...prev,
        religion: active,
      };
    });
  }, [isActive]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What is your religion?</Text>
      <View style={styles.tabsContainer}>
        <Tab
          title={'Christian'}
          name={'christian'}
          src={christian}
          active={isActive.christian}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Muslim'}
          name={'muslim'}
          src={muslim}
          active={isActive.muslim}
          setIsActive={setIsActive}
        />
        <Tab
          title={'African Native'}
          name={'nativeAfrican'}
          src={african}
          active={isActive.nativeAfrican}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Others'}
          name={'others'}
          src={others}
          active={isActive.others}
          setIsActive={setIsActive}
        />
      </View>
      <Text style={styles.reason}>
        <Text style={{ fontFamily: 'PoppinsHeader' }}>Why do we ask? </Text>Some
        religions forbid some meals. We want to know which meals are safe to
        recommend for you.
      </Text>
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
    marginLeft: 40,
  },
  tabsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 30,
    marginTop: 20,
    marginBottom: 40,
    justifyContent: 'center'
    // marginLeft: 60,
  },
  tabContainer: {
    // backgroundColor: 'white',
    height: 140,
    width: 135,
    borderRadius: 15,
    overflow: 'hidden',
    flexDirection: 'column',
  },
  image: {
    width: 393,
    height: 105,
    // position: 'absolute',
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
    marginHorizontal: 30,
  },
});

export default Input;
