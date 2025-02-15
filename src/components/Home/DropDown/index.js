// import {
//   faArrowDown,
//   faArrowLeft,
//   faChevronDown,
//   faChevronUp,
// } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Animated,
  UIManager,
  LayoutAnimation,
  ActivityIndicator,
} from 'react-native';
import Meals from './Meals';
import Smoothie from './Smoothie';
import { CheckBox } from 'react-native-elements';
import { Platform } from 'react-native';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const DropDown = ({
  innerTextColor,
  isLight,
  title,
  dropDownIsActive,
  setDropDownIsActive,
  meal,
  smoothies,
}) => {
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    setChecked(!checked);
  };

  const iconAnimationController = useRef(new Animated.Value(0)).current;

  const openDropDown = () => {
    // const config = {
    //   duration: 300,
    //   toValue: dropDownIsActive ? 1 : 0,
    //   useNativeDriver: true,
    // };

    // Animated.timing(iconAnimationController, config).start();
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    // console.log(arrowTransform, dropDownIsActive);
    const defaultValue = {
      snacks: false,
      firstMeal: false,
      secondMeal: false,
      weightLossDrink: false,
    };
    const finalReturnObject = (value) => {
      return {
        ...defaultValue,
        [value]: !dropDownIsActive,
      };
    };
    setDropDownIsActive(() => {
      if (title === 'Snacks') return finalReturnObject('snacks');
      if (title === 'First Meal') return finalReturnObject('firstMeal');
      if (title === 'Second Meal') return finalReturnObject('secondMeal');
      if (title === 'Weight Loss Drink')
        return finalReturnObject('weightLossDrink');
    });
  };
  useEffect(() => {
    Animated.timing(iconAnimationController, {
      duration: 300,
      toValue: dropDownIsActive ? 1 : 0,
      useNativeDriver: true,
    }).start();
  }, [dropDownIsActive]);

  const arrowTransform = iconAnimationController.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View style={[styles.container]}>
      <View style={styles.clickable}>
        <Text style={[styles.dropDownTitle, { color: innerTextColor }]}>
          {title}
        </Text>
        <Pressable onPress={() => openDropDown()}>
          <Animated.View
            style={{
              transform: [{ rotateZ: arrowTransform }, { perspective: 1000 }],
            }}
          >
            {/* <FontAwesomeIcon
              icon={faChevronDown}
              size={20}
              style={[{ color: innerTextColor }]}
            /> */}
            <FontAwesome6
              name='chevron-down'
              size={20}
              style={[{ color: innerTextColor }]}
            />
          </Animated.View>
        </Pressable>
      </View>
      {dropDownIsActive ? (
        <ScrollView
          style={[
            styles.contentContainer,
            title === 'Weight Loss Drink' ||
            title === 'First Meal' ||
            title === 'Second Meal'
              ? { height: 200 }
              : {},
          ]}
          nestedScrollEnabled
          // showsVerticalScrollIndicator={false}
        >
          {title === 'Weight Loss Drink' ? (
            <>
              {smoothies.length === 0 ? (
                  <ActivityIndicator size='small' color={innerTextColor} />
              ) : (
                <View style={{ gap: 15 }}>
                  <Smoothie
                    innerTextColor={innerTextColor}
                    smoothies={smoothies}
                  />
                </View>
              )}
            </>
          ) : (
            <>
              {meal ? (
                <>
                  {title === 'Snacks' ? (
                    meal.length === 0 ? (
                      <ActivityIndicator size='small' color={innerTextColor} />
                    ) : (
                      <>
                        <Text
                          style={[styles.content, { color: innerTextColor }]}
                        >
                          <Text
                            style={{
                              color: innerTextColor,
                              fontFamily: 'PoppinsHeader',
                            }}
                          >
                            Snack 1:
                          </Text>{' '}
                          {meal[0]?.snack1}
                        </Text>
                        <Text
                          style={[
                            styles.content,
                            { color: innerTextColor, marginTop: 5 },
                          ]}
                        >
                          <Text
                            style={{
                              color: innerTextColor,
                              fontFamily: 'PoppinsHeader',
                            }}
                          >
                            Snack 2:
                          </Text>{' '}
                          {meal[1]?.snack2}
                        </Text>
                      </>
                    )
                  ) : (
                    <Meals meal={meal} innerTextColor={innerTextColor} />
                  )}
                </>
              ) : (
                <ActivityIndicator size='small' color={innerTextColor} />
              )}
            </>
          )}
        </ScrollView>
      ) : (
        ''
      )}
    </View>
  );
};

const ErrorMsg = ({ innerTextColor }) => {
  return (
    <Text style={{ color: innerTextColor }}>
      <Text style={{ color: 'red', fontSize: 17 }}>⚠</Text> No Meal Found{' '}
    </Text>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor:'red',
    // paddingHorizontal:10,
    width: '100%',
    // marginBottom:18
    padding: 10,
  },
  clickable: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    // // backgroundColor: 'red',
    alignItems: 'center',
    // marginLeft: -20,
    height: 30,
  },
  dropDownTitle: {
    // marginTop:1,
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
    // marginLeft: -10,
  },
  contentContainer: {
    // backgroundColor: 'green',
    marginVertical: 7,
    marginLeft: 10,
    // height: '55%',
  },
  content: {
    fontFamily: 'Poppins',
    fontSize: 11,
    textAlign: 'left',
  },
  checkContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default DropDown;
