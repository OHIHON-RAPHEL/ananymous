import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Keyboard } from 'react-native';
import { Image } from 'expo-image';

const CLOUDINARY_BASE_BELLY =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515703/belly_fmiccl.png';
const CLOUDINARY_BASE_WAIST =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515714/waist_w3dpqw.png';
const CLOUDINARY_BASE_THIGHS =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515713/thighs_batixd.png';
const CLOUDINARY_BASE_ARMS =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515704/arms_sijuzg.png';
const CLOUDINARY_BASE_FACE =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515709/face_w5jgvb.png';
const CLOUDINARY_BASE_SHOULDERS =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515712/shoulders_fyuwlt.png';
const CLOUDINARY_BASE_GLUTES =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515709/glutes_hytrsa.png';
const CLOUDINARY_BASE_LOVEANGLES =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515710/loveAngles_bfrug4.png';
const CLOUDINARY_BASE_GENERAL =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515710/general_drullw.png';

const Tab = ({ src, title, active, setIsActive, name, questionAnswers }) => {
  return (
    <Pressable
      style={[
        styles.tabContainer,
        {
          backgroundColor: questionAnswers?.weightLossLocation.includes(name)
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
  const [isActive, setIsActive] = useState(() => ({
    belly: questionAnswers.weightLossLocation?.includes('belly') || false,
    waist: questionAnswers.weightLossLocation?.includes('waist') || false,
    face: questionAnswers.weightLossLocation?.includes('face') || false,
    thighs: questionAnswers.weightLossLocation?.includes('thighs') || false,
    arms: questionAnswers.weightLossLocation?.includes('arms') || false,
    shoulders:
      questionAnswers.weightLossLocation?.includes('shoulders') || false,
    glutes: questionAnswers.weightLossLocation?.includes('glutes') || false,
    loveAngles:
      questionAnswers.weightLossLocation?.includes('loveAngles') || false,
    general: questionAnswers.weightLossLocation?.includes('general') || false,
  }));
  console.log(questionAnswers);

  useEffect(() => {
    const activeTabs = Object.keys(isActive).filter((key) => isActive[key]);

    // Only update if there's a difference
    if (
      JSON.stringify(activeTabs) !==
      JSON.stringify(questionAnswers.weightLossLocation)
    ) {
      setQuestionAnswers((prev) => ({
        ...prev,
        weightLossLocation: activeTabs,
      }));
    }
  }, [isActive, questionAnswers.weightLossLocation, setQuestionAnswers]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        What parts of your body do you want to lose weight in?
      </Text>
      <View style={styles.tabsContainer}>
        <Tab
          title={'Belly'}
          name={'belly'}
          src={CLOUDINARY_BASE_BELLY}
          active={isActive.belly}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Waist'}
          name={'waist'}
          src={CLOUDINARY_BASE_WAIST}
          active={isActive.waist}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Face'}
          name={'face'}
          src={CLOUDINARY_BASE_FACE}
          active={isActive.face}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Thighs'}
          name={'thighs'}
          src={CLOUDINARY_BASE_THIGHS}
          active={isActive.thighs}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Arms'}
          name={'arms'}
          src={CLOUDINARY_BASE_ARMS}
          active={isActive.arms}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Shoulders'}
          name={'shoulders'}
          src={CLOUDINARY_BASE_SHOULDERS}
          active={isActive.shoulders}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Glutes+'}
          name={'glutes'}
          src={CLOUDINARY_BASE_GLUTES}
          active={isActive.glutes}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'Love Angles'}
          name={'loveAngles'}
          src={CLOUDINARY_BASE_LOVEANGLES}
          active={isActive.loveAngles}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
        <Tab
          title={'General'}
          name={'general'}
          src={CLOUDINARY_BASE_GENERAL}
          active={isActive.general}
          setIsActive={setIsActive}
          questionAnswers={questionAnswers}
        />
      </View>
      <Text style={styles.reason}>
        <Text style={{ fontFamily: 'PoppinsHeader' }}>Why do we ask? </Text>You
        will still see progress in other areas but we will streamline our plan
        to give you the most progress in these areas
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
  },
  tabsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 30,
    marginHorizontal: 30,
    marginTop: 20,
    marginBottom: 20,
    justifyContent: 'center',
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
    // position: 'absolute',
    // right: 128,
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
    marginTop: 20,
  },
});

export default Input;
