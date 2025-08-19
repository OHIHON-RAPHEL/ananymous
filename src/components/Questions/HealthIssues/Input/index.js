import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
// import highBloodSugar from '../../../../../assets/images/highBloodSugar.png';
// import highBloodPressure from '../../../../../assets/images/highBloodPressure.png';
// import diabetes from '../../../../../assets/images/diabetes.png';
// import PCOS from '../../../../../assets/images/pcos.png';
// import stomachUlcer from '../../../../../assets/images/stomachulcer.png';
// import endometritis from '../../../../../assets/images/endometritis.png';
// import fibroid from '../../../../../assets/images/fibroid.png';
// import kneePains from '../../../../../assets/images/kneepain.png';

const CLOUDINARY_BASE_SUGAR =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1755010916/highBloodSugar_mgxvmn.png';
const CLOUDINARY_BASE_PRESSURE =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1755010916/highBloodPressure_slz95e.png';
const CLOUDINARY_BASE_DIABETES =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1755010916/diabetes_htdqpw.png';
const CLOUDINARY_BASE_PCOS =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515711/pcos_q5twva.png';
const CLOUDINARY_BASE_STOMACH =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515712/stomachUlcer_rfzdpa.png';
const CLOUDINARY_BASE_ENDOMETRITIS =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515708/endometritis_sywtej.png';
const CLOUDINARY_BASE_FIBROID =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1755011007/fibroid_cqze4b.png';
const CLOUDINARY_BASE_KNEEPAIN =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1755011007/kneepain_thmgfe.png';

const Tab = ({ src, title, active, setIsActive, name, questionAnswers }) => {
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
      {name !== 'none' && (
        <Image
          source={{ uri: src }}
          style={styles.image}
          transition={200}
          cachePolicy='immutable'
        />
      )}
      <Text style={styles.tabTitle}>{title}</Text>
    </Pressable>
  );
};

const Input = ({ questionAnswers, setQuestionAnswers }) => {
  const [isActive, setIsActive] = useState(() => ({
    pcos: questionAnswers.healthIssues?.includes('pcos') || false,
    stomachulcer:
      questionAnswers.healthIssues?.includes('stomachulcer') || false,
    endometritis:
      questionAnswers.healthIssues?.includes('endometritis') || false,
    highbloodpressure:
      questionAnswers.healthIssues?.includes('highbloodpressure') || false,
    diabetes: questionAnswers.healthIssues?.includes('diabetes') || false,
    fibroid: questionAnswers.healthIssues?.includes('fibroid') || false,
    kneepains: questionAnswers.healthIssues?.includes('kneepains') || false,
    highbloodsugar:
      questionAnswers.healthIssues?.includes('highbloodsugar') || false,
    none: questionAnswers.healthIssues?.includes('none') || false,
  }));

  useEffect(() => {
    const activeTabs = Object.keys(isActive).filter((key) => isActive[key]);
    console.log(activeTabs);

    // If "none" is selected, enforce that only "none" is active.
    if (activeTabs.includes('none')) {
      // Only update if parent's state is not already exactly ["none"]
      if (
        JSON.stringify(questionAnswers.healthIssues) !==
        JSON.stringify(['none'])
      ) {
        setQuestionAnswers((prev) => ({
          ...prev,
          healthIssues: ['none'],
        }));
        // Also update local state so that only "none" remains active.
        setIsActive({
          pcos: false,
          stomachulcer: false,
          endometritis: false,
          highbloodpressure: false,
          diabetes: false,
          fibroid: false,
          kneepains: false,
          highbloodsugar: false,
          none: true,
        });
      }
    } else if (
      JSON.stringify(activeTabs) !==
      JSON.stringify(questionAnswers.healthIssues)
    ) {
      setQuestionAnswers((prev) => ({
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
          src={CLOUDINARY_BASE_PCOS}
          active={isActive.pcos}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Stomach Ulcer'}
          name={'stomachulcer'}
          src={CLOUDINARY_BASE_STOMACH}
          active={isActive.stomachulcer}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Endometritis'}
          name={'endometritis'}
          src={CLOUDINARY_BASE_ENDOMETRITIS}
          active={isActive.endometritis}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'High Blood Sugar'}
          name={'highbloodsugar'}
          src={CLOUDINARY_BASE_SUGAR}
          active={isActive.highbloodsugar}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'High Blood Pressure'}
          name={'highbloodpressure'}
          src={CLOUDINARY_BASE_PRESSURE}
          active={isActive.highbloodpressure}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Diabetes'}
          name={'diabetes'}
          src={CLOUDINARY_BASE_DIABETES}
          active={isActive.diabetes}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Fibroid'}
          name={'fibroid'}
          src={CLOUDINARY_BASE_FIBROID}
          active={isActive.fibroid}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Knee/Joints Pains'}
          name={'kneepains'}
          src={CLOUDINARY_BASE_KNEEPAIN}
          active={isActive.kneepains}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'None'}
          name={'none'}
          src={CLOUDINARY_BASE_KNEEPAIN}
          active={isActive.none}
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
    width: 50,
    height: 50,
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
