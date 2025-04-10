// import { faCheck } from '@fortawesome/free-solid-svg-icons';
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

const Tab = ({ title, innerTextColor, active, setIsActive, name }) => {
  return (
    <Pressable
      style={[
        styles.tabContainer,
        {
          borderColor: active ? '#f2a412' : '#d9d9d9',
          borderWidth: active ? 2.2 : 1,
        },
      ]}
      onPress={() =>
        setIsActive(() => {
          if (name === 'lose')
            return {
              lose: true,
              maintain: false,
            };

          if (name === 'maintain')
            return {
              lose: false,
              maintain: true,
            };
        })
      }
    >
      {active ? (
        <View style={styles.iconContainer}>
          {/* <FontAwesomeIcon
            style={{ color: 'white', marginLeft: 1.5 }}
            icon={faCheck}
            size={13}
          /> */}
          <FontAwesome name="check" size={13} style={{ color: 'white', marginLeft: 1.5 }} />
        </View>
      ) : (
        ''
      )}
      <Text
        style={[
          styles.tabTitle,
          {
            color: innerTextColor,
            fontFamily: active ? 'PoppinsHeader' : 'Poppins',
          },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
};

const HealthPlans = ({ setSetting, innerTextColor }) => {
  const [isActive, setIsActive] = useState({
    lose: true,
    maintain: false,
  });

  useEffect(() => {
    let active;
    if (isActive.lose) active = 'lose weight';
    if (isActive.maintain) active = 'maintain weight';
    if (isActive.lose === false && isActive.maintain === false) active = '';
    setSetting(prev => {
      return {
        ...prev,
        healthPlans: active,
      };
    });
  }, [isActive]);

  return (
    <View style={{ height: '36%' }}>
      <Text
        style={[
          styles.subTitle,
          {
            color: innerTextColor,
          },
        ]}
      >
        Health Plans
      </Text>
      <View style={styles.tabsContainer}>
        <Tab
          innerTextColor={innerTextColor}
          title={'Lose Weight'}
          name={'lose'}
          active={isActive.lose}
          setIsActive={setIsActive}
        />
        <Tab
          innerTextColor={innerTextColor}
          title={'Maintain Weight'}
          name={'maintain'}
          active={isActive.maintain}
          setIsActive={setIsActive}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  subTitle: {
    fontSize: 15,
    fontFamily: 'PoppinsHeader',
  },
  tabsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginTop: 10,
    marginBottom: 40,
  },
  tabContainer: {
    width: '43%',
    height: 110,
    borderRadius: 10,
    justifyContent: 'flex-end',
  },
  iconContainer: {
    position: 'absolute',
    top: 7,
    right: 9,
    backgroundColor: '#e8a8f8',
    width: 15,
    height: 15,
    borderRadius: 30,
  },
  tabTitle: {
    fontSize: 12,
    textAlign: 'left',
    marginLeft: 15,
    marginBottom: 10,
  },
});

export default HealthPlans;
