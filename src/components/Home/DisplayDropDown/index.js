import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import DropDown from '../DropDown';
import { AuthContext } from '../../../../utils/AuthContext';
import { CheckBox } from 'react-native-elements';
import firstMealImage from '../../../../assets/images/firstMealImage.jpg'
import secondMealImage from '../../../../assets/images/secondMealImage.jpg'

const AllDropDowns = ({
  innerTextColor,
  isLight,
  dropDownIsActive,
  setDropDownIsActive,
  meal,
  smoothies,
}) => {
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    setChecked(!checked);
  };

  return (
    <>
      <DropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title={'First Meal'}
        dropDownIsActive={dropDownIsActive?.firstMeal}
        setDropDownIsActive={setDropDownIsActive}
        meal={meal}
        mealImage={firstMealImage}
      />
      <DropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title={'Second Meal'}
        dropDownIsActive={dropDownIsActive?.secondMeal}
        setDropDownIsActive={setDropDownIsActive}
        meal={meal}
        mealImage={secondMealImage}
      />
      <DropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title={'Weight Loss Drink'}
        dropDownIsActive={dropDownIsActive?.weightLossDrink}
        setDropDownIsActive={setDropDownIsActive}
        smoothies={smoothies}
      />
      <DropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title={'Snacks'}
        dropDownIsActive={dropDownIsActive?.snacks}
        setDropDownIsActive={setDropDownIsActive}
        meal={meal}
      />
    </>
  );
};

const DisplayDropDown = ({
  innerTextColor,
  isLight,
  dropDownIsActive,
  setDropDownIsActive,
  innerBackgroundColoring,
}) => {
  const { loading, getMealPlan, getSmoothies,user } = useContext(AuthContext);
  const [meal, setMeal] = useState({});
  const [smoothies, setSmoothies] = useState({});

  useEffect(() => {
    const fetchMealAndSmoothiePlan = async () => {
      try {
        const mealPlanData = await getMealPlan(user?._id);
        const smoothiesData = await getSmoothies(user?._id);
        const newDate = new Date();
        const date = new Date(newDate);
        const dateInMilliseconds = date.getTime();
        const formattedToday = date.getDate();
        const formattedMonth = date.getMonth();
        // console.log(formattedToday)
        // Format today's date to match the date format in your meal plan data
        // const formattedToday = today.toISOString(); // Adjust the formatting as needed

        // // Find the meal plan with the date corresponding to today's date
        const todayMealPlan = mealPlanData.find((plan) => {
          let newDate = new Date(plan[2].date);
          let getDay = newDate.getDate();
          let getMonth = newDate.getMonth();
          // console.log(getDay)
          return getDay === formattedToday && getMonth === formattedMonth;
        });

        //   let todaySmoothiesPlan = null;

        // // Find the smoothie plan that falls within the range of today's date
        // for (let i = 0; i < smoothiesData.length; i++) {
        //   const smoothieDate = new Date(smoothiesData[i].dateGenerated);
        //   const smoothieDay = smoothieDate.getDate();
        //   const smoothieMonth = smoothieDate.getMonth();

        //   if (smoothieMonth === formattedMonth) {
        //     const dayDifference = formattedToday - smoothieDay;
        //     // Check if the smoothie falls within the 7-day interval
        //     if (dayDifference >= 0 && dayDifference < 7) {
        //       todaySmoothiesPlan = smoothiesData[i];
        //       break; // Exit the loop once the smoothie plan is found
        //     }
        //   }
        // }
        const todaySmoothies = smoothiesData.find((smoothy) => {
          let smoothieDate = new Date(smoothy.dateGenerated);
          let smoothieDay = smoothieDate.getDate();
          let smoothieMonth = smoothieDate.getMonth();
          let smoothieDateInMilliseconds = smoothieDate.getTime();
          let millisecondsDifference =
            dateInMilliseconds - smoothieDateInMilliseconds;
          let dayDifference = Math.floor(
            millisecondsDifference / (1000 * 60 * 60 * 24)
          );
          return dayDifference >= 0 && dayDifference < 7;
        });
        console.log(todayMealPlan)

        setMeal(todayMealPlan);
        setSmoothies(todaySmoothies);
      } catch (err) {
        console.log(err);
      }
    };
    fetchMealAndSmoothiePlan();
  }, []);

  return (
    <View
      style={[
        styles.dropDownContainer,
        { backgroundColor: innerBackgroundColoring },
      ]}
    >
      {loading ? (
        <View style={[styles.loaderContainer]}>
          <ActivityIndicator color={innerTextColor} size={'large'} />
        </View>
      ) : (
        <>
          {dropDownIsActive.firstMeal && (
            <AllDropDowns
              innerTextColor={innerTextColor}
              isLight={isLight}
              dropDownIsActive={dropDownIsActive}
              setDropDownIsActive={setDropDownIsActive}
              meal={meal[0]}
            />
          )}
          {dropDownIsActive.secondMeal && (
            <AllDropDowns
              innerTextColor={innerTextColor}
              isLight={isLight}
              dropDownIsActive={dropDownIsActive}
              setDropDownIsActive={setDropDownIsActive}
              meal={meal[1]}
            />
          )}
          {dropDownIsActive.weightLossDrink && (
            <AllDropDowns
              innerTextColor={innerTextColor}
              isLight={isLight}
              dropDownIsActive={dropDownIsActive}
              setDropDownIsActive={setDropDownIsActive}
              smoothies={smoothies}
            />
          )}
          {dropDownIsActive.snacks && (
            <AllDropDowns
              innerTextColor={innerTextColor}
              isLight={isLight}
              dropDownIsActive={dropDownIsActive}
              setDropDownIsActive={setDropDownIsActive}
              meal={meal}
            />
          )}
          {!dropDownIsActive.snacks &&
            !dropDownIsActive.firstMeal &&
            !dropDownIsActive.secondMeal &&
            !dropDownIsActive.weightLossDrink && (
              <AllDropDowns
                innerTextColor={innerTextColor}
                isLight={isLight}
                dropDownIsActive={dropDownIsActive}
                setDropDownIsActive={setDropDownIsActive}
              />
            )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    marginTop: 70,
    marginBottom: 70,
  },
  dropDownContainer: {
    marginTop: 15,
    marginLeft: 20,
    borderRadius: 7,
    width: '90%',
    minHeight: 200,
    maxHeight: '100%',
    flexDirection: 'column',
    // justifyContent: 'space-between',
    // gap: 5,
    // alignItems: 'center',
    paddingHorizontal: 20,
    overflow: 'hidden',
    paddingVertical: 15,
    // paddingTop:20,
    // paddingBottom:20,
  },
  checkContainer: {
    // display: 'flex',
    // flexDirection: 'row',
    // alignItems: 'center'
  },
});

export default DisplayDropDown;
