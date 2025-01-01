import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';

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
            PCOS: false,
            stomachUlcer: false,
            endometritis: false,
            asthma: false,
          };

          if (name === 'PCOS') {
            if (active) return defaultValue;

            return {
              PCOS: true,
              stomachUlcer: false,
              endometritis: false,
              asthma: false,
            };
          }
          if (name === 'stomachUlcer') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: true,
              endometritis: false,
              asthma: false,
            };
          }
          if (name === 'endometritis') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: false,
              endometritis: true,
              asthma: false,
            };
          }
          if (name === 'asthma') {
            if (active) return defaultValue;

            return {
              PCOS: false,
              stomachUlcer: false,
              endometritis: false,
              asthma: true,
            };
          }
        });
      }}
    >
      <Image style={styles.image} source={{ uri: src }} />
      <Text style={styles.tabTitle}>{title}</Text>
    </Pressable>
  );
};

const Input = ({ setQuestionAnswers }) => {
  const [isActive, setIsActive] = useState({
    PCOS: false,
    stomachUlcer: false,
    endometritis: false,
    asthma: false,
  });

  useEffect(() => {
    let active;
    if (isActive.PCOS) active = 'PCOS';
    if (isActive.stomachUlcer) active = 'stomach ulcer';
    if (isActive.endometritis) active = 'endometritis';
    if (isActive.asthma) active = 'asthma';
    if (
      isActive.asthma === false &&
      isActive.PCOS === false &&
      isActive.stomachUlcer === false &&
      isActive.endometritis === false
    )
      active = '';

    setQuestionAnswers(prev => {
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
          src={"https://res.cloudinary.com/duuzix1zh/image/upload/v1726515711/pcos_q5twva.png"}
          active={isActive.PCOS}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Stomach Ulcer'}
          name={'stomachUlcer'}
          src={"https://res.cloudinary.com/duuzix1zh/image/upload/v1726515712/stomachUlcer_rfzdpa.png"}
          active={isActive.stomachUlcer}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Endometritis'}
          name={'endometritis'}
          src={"https://res.cloudinary.com/duuzix1zh/image/upload/v1726515708/endometritis_sywtej.png"}
          active={isActive.endometritis}
          setIsActive={setIsActive}
        />
        <Tab
          title={'Asthma'}
          name={'asthma'}
          src={"https://res.cloudinary.com/duuzix1zh/image/upload/v1726515703/asthma_kxtvnf.png"}
          active={isActive.asthma}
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
    marginTop: 20,
    marginBottom: 35,
    marginLeft: 30
    // justifyContent: 'center',
  },
  tabContainer: {
    // backgroundColor: 'white',
    height: 130,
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
