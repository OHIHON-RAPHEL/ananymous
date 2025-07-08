// import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Animated,
  UIManager,
  LayoutAnimation,
} from 'react-native';
import Meals from '../DropDown/Meals';
import Smoothie from '../DropDown/Smoothie';
import { Platform } from 'react-native';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const ErrorMsg = ({ innerTextColor }) => {
  return (
    <Text style={{ color: innerTextColor }}>
      <Text style={{ color: 'red', fontSize: 17 }}>⚠</Text> No Meal Found{' '}
    </Text>
  );
};

const CalendarDropDown = ({
  innerTextColor,
  isLight,
  title,
  dropDownIsActive,
  setDropDownIsActive,
  meal,
  setMeal,
  smoothie,
}) => {
  const iconAnimationController = useRef(new Animated.Value(0)).current;

  const openDropDown = () => {
    const defaultValue = {
      firstMeal: false,
      secondMeal: false,
      weightLossDrink: false,
      snacks: false,
    };

    const finalReturnObject = (value) => {
      return {
        ...defaultValue,
        [value]: !dropDownIsActive,
      };
    };
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);

    setDropDownIsActive(() => {
      if (title === 'First Meal') return finalReturnObject('firstMeal');
      if (title === 'Second Meal') return finalReturnObject('secondMeal');
      if (title === 'Weight Loss Drink')
        return finalReturnObject('weightLossDrink');
      if (title === 'Snacks') return finalReturnObject('snacks');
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
            <FontAwesome5
              style={[{ color: innerTextColor }]}
              name='chevron-down'
              size={20}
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
              {smoothie[0]?.length === 0 ? (
                <ActivityIndicator size='small' color={innerTextColor} />
              ) : (
                <View style={{ gap: 15 }}>
                  <Smoothie
                    innerTextColor={innerTextColor}
                    smoothies={smoothie[0]}
                  />
                </View>
              )}
            </>
          ) : (
            // <View style={{ gap: 15 }}>
            //   <Smoothie innerTextColor={innerTextColor} smoothies={smoothie[0]} />
            // </View>
            <>
              {meal ? (
                <>
                  {title === 'Snacks' ? (
                    meal?.length === 0 ? (
                      <ErrorMsg innerTextColor={innerTextColor} />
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
                  ) : title === 'First Meal' ? (
                    <Meals meal={meal[0]} innerTextColor={innerTextColor} />
                  ) : (
                    <Meals meal={meal[1]} innerTextColor={innerTextColor} />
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

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 10,
  },
  clickable: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    // backgroundColor: 'red',
    alignItems: 'center',
    height: 30,
  },
  dropDownTitle: {
    // marginTop:1,
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
  },
  contentContainer: {
    // backgroundColor: 'green',
    marginVertical: 7,
    marginLeft: 10,
    // height: 200,
  },
  content: {
    fontFamily: 'Poppins',
    fontSize: 12,
  },
});

export default CalendarDropDown;
