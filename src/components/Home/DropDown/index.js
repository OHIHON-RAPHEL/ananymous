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
import Snacks from './Snacks';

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
  mealImage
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
          style={[styles.contentContainer, { maxHeight: 200 }]} // sets a maximum height
          contentContainerStyle={{ flexGrow: 1 }}
          nestedScrollEnabled
          showsVerticalScrollIndicator={true}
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
                      <Snacks meal={meal} innerTextColor={innerTextColor} />
                    )
                  ) : (
                    <Meals meal={meal} mealImage={mealImage} innerTextColor={innerTextColor} />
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

// const ErrorMsg = ({ innerTextColor }) => {
//   return (
//     <Text style={{ color: innerTextColor }}>
//       <Text style={{ color: 'red', fontSize: 17 }}>⚠</Text> No Meal Found{' '}
//     </Text>
//   );
// };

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
    // marginLeft: 10,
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
