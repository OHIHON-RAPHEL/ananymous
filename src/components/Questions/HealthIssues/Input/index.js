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

const Tab = ({ src, title, active, setIsActive, name,questionAnswers }) => {
  return (
    <Pressable
    style={[
      styles.tabContainer,
      {
        backgroundColor: questionAnswers?.healthIssues.includes(name)
          ? '#f2a412'
          : 'white',
      },
    ]}

    onPress={() => {
      // Toggle the active state for this tab
      setIsActive((prev) => ({
        ...prev,
        [name]: !prev[name],
      }));
    }}
      
    >
      <Image style={styles.image} source={src} />
      <Text style={styles.tabTitle}>{title}</Text>
    </Pressable>
  );
};

const Input = ({ questionAnswers,setQuestionAnswers }) => {
  const [isActive, setIsActive] = useState(() => ({
    pcos: questionAnswers.healthIssues?.includes('pcos') || false,
    stomachulcer: questionAnswers.healthIssues?.includes('stomachulcer') || false,
    endometritis: questionAnswers.healthIssues?.includes('endometritis') || false,
    highbloodpressure: questionAnswers.healthIssues?.includes('highbloodpressure') || false,
    diabetes: questionAnswers.healthIssues?.includes('diabetes') || false,
    fibroid: questionAnswers.healthIssues?.includes('fibroid') || false,
    kneepains: questionAnswers.healthIssues?.includes('kneepains') || false,
    highbloodsugar: questionAnswers.healthIssues?.includes('highbloodsugar') || false,
  }));
  console.log(questionAnswers)

  useEffect(() => {
    const activeTabs = Object.keys(isActive).filter(key => isActive[key]);
    
    // Only update if there's a difference
    if (JSON.stringify(activeTabs) !== JSON.stringify(questionAnswers.healthIssues)) {
      setQuestionAnswers(prev => ({
        ...prev,
        healthIssues: activeTabs,
      }));
    }
  }, [isActive, questionAnswers.healthIssues, setQuestionAnswers]);


  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Do you have any underlying health issues?
      </Text>
      <View style={styles.tabsContainer}>
        <Tab
          title={'PCOS'}
          name={'pcos'}
          src={PCOS}
          active={isActive.PCOS}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Stomach Ulcer'}
          name={'stomachulcer'}
          src={stomachUlcer}
          active={isActive.stomachUlcer}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Endometritis'}
          name={'endometritis'}
          src={endometritis}
          active={isActive.endometritis}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'High Blood Sugar'}
          name={'highbloodsugar'}
          src={highBloodSugar}
          active={isActive.highBloodSugar}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Pressure'}
          name={'highbloodpressure'}
          src={highBloodPressure}
          active={isActive.highBloodPressure}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Diabetes'}
          name={'diabetes'}
          src={diabetes}
          active={isActive.diabetes}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Fibroid'}
          name={'fibroid'}
          src={fibroid}
          active={isActive.fibroid}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Knee/Joints Pains'}
          name={'kneepains'}
          src={kneePains}
          active={isActive.kneePains}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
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
