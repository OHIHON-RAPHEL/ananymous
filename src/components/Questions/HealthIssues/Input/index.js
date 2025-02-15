import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import highBloodSugar from '../../../../../assets/images/highBloodSugar.png';
import highBloodPressure from '../../../../../assets/images/highBloodPressure.png';
import diabetes from '../../../../../assets/images/diabetes.png';
import PCOS from '../../../../../assets/images/pcos.png';
import stomachUlcer from '../../../../../assets/images/stomachulcer.png';
import endometritis from '../../../../../assets/images/endometritis.png';
import fibroid from '../../../../../assets/images/fibroid.png';
import kneePains from '../../../../../assets/images/jointKnee.png';

const Tab = ({ src, title, active, setIsActive, name }) => {
  return (
    <Pressable
      style={[
        styles.tabContainer,
        { backgroundColor: active ? '#f2a412' : 'white' },
      ]}
      onPress={() => {
        setIsActive((prev) => {
          const defaultValue = {
            PCOS: false,
            stomachUlcer: false,
            endometritis: false,
            highBloodSugar: false,
            highBloodPressure: false,
            diabetes: false,
            fibroid: false,
            kneePains: false,
          };

          if (name === 'PCOS') {
            if (active) return defaultValue;
            return {
              PCOS: true,
              stomachUlcer: false,
              endometritis: false,
              highBloodSugar: false,
              highBloodPressure: false,
              diabetes: false,
              fibroid: false,
              kneePains: false,
            };
          }
          if (name === 'stomachUlcer') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: true,
              endometritis: false,
              highBloodSugar: false,
              highBloodPressure: false,
              diabetes: false,
              fibroid: false,
              kneePains: false,
            };
          }
          if (name === 'endometritis') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: false,
              endometritis: true,
              highBloodSugar: false,
              highBloodPressure: false,
              diabetes: false,
              fibroid: false,
              kneePains: false,
            };
          }
          if (name === 'highBloodSugar') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: false,
              endometritis: false,
              highBloodSugar: true,
              highBloodPressure: false,
              diabetes: false,
              fibroid: false,
              kneePains: false,
            };
          }
          if (name === 'highBloodPressure') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: false,
              endometritis: false,
              highBloodSugar: false,
              highBloodPressure: true,
              diabetes: false,
              fibroid: false,
              kneePains: false,
            };
          }
          if (name === 'diabetes') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: false,
              endometritis: false,
              highBloodSugar: false,
              highBloodPressure: false,
              diabetes: true,
              fibroid: false,
              kneePains: false,
            };
          }
          if (name === 'fibroid') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: false,
              endometritis: false,
              highBloodSugar: false,
              highBloodPressure: false,
              diabetes: false,
              fibroid: true,
              kneePains: false,
            };
          }
          if (name === 'kneePains') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: false,
              endometritis: false,
              highBloodSugar: false,
              highBloodPressure: false,
              diabetes: false,
              fibroid: false,
              kneePains: true,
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
    PCOS: false,
    stomachUlcer: false,
    endometritis: false,
    highBloodSugar: false,
    highBloodPressure: false,
    diabetes: false,
    fibroid: false,
    kneePains: false,
  });

  useEffect(() => {
    let active;
    if (isActive.PCOS) active = 'PCOS';
    if (isActive.stomachUlcer) active = 'stomach ulcer';
    if (isActive.endometritis) active = 'endometritis';
    if (isActive.highBloodSugar) active = 'high blood sugar';
    if (isActive.highBloodPressure) active = 'high blood pressure';
    if (isActive.diabetes) active = 'diabetes';
    if (isActive.fibroid) active = 'fibroid';
    if (isActive.kneePains) active = 'knee pains';
    if (
      isActive.PCOS === false &&
      isActive.stomachUlcer === false &&
      isActive.endometritis === false &&
      isActive.highBloodSugar === false &&
      isActive.highBloodPressure === false &&
      isActive.diabetes === false &&
      isActive.fibroid === false &&
      isActive.kneePains === false
    )
      active = '';

    setQuestionAnswers((prev) => {
      return {
        ...prev,
        healthIssues: active,
      };
    });
  }, [isActive]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Do you have any underlying health issues?
      </Text>
      <View style={styles.tabsContainer}>
        <Tab
          title={'PCOS'}
          name={'PCOS'}
          src={PCOS}
          active={isActive.PCOS}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Stomach Ulcer'}
          name={'stomachUlcer'}
          src={stomachUlcer}
          active={isActive.stomachUlcer}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Endometritis'}
          name={'endometritis'}
          src={endometritis}
          active={isActive.endometritis}
          setIsActive={setIsActive}
        />
        <Tab
          title={'High Blood Sugar'}
          name={'highBloodSugar'}
          src={highBloodSugar}
          active={isActive.highBloodSugar}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Pressure'}
          name={'highBloodPressure'}
          src={highBloodPressure}
          active={isActive.highBloodPressure}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Diabetes'}
          name={'diabetes'}
          src={diabetes}
          active={isActive.diabetes}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Fibroid'}
          name={'fibroid'}
          src={fibroid}
          active={isActive.fibroid}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Knee/Joints Pains'}
          name={'kneePains'}
          src={kneePains}
          active={isActive.kneePains}
          setIsActive={setIsActive}
        />
      </View>
      <Text style={styles.reason}>
        <Text style={{ fontFamily: 'PoppinsHeader' }}>Why do we ask? </Text>We
        will tailor your meals and workout based on your underlying health
        issues.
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
    fontSize: 16,
    color: 'white',
    marginBottom: 10,
    marginLeft: 30,
    marginRight: 20,
  },
  tabsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 30,
    marginHorizontal: 30,
    marginTop: 20,
    marginBottom: 20,
    // justifyContent: "center",
  },
  tabContainer: {
    height: 80,
    width: 80,
    borderRadius: 15,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 60,
    height: 60,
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
    marginTop: 20,
  },
});

export default Input;
