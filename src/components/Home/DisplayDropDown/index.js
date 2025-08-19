import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import DropDown from '../DropDown';
import { AuthContext } from '../../../../utils/AuthContext';

const CLOUDINARY_BASE_FIRST  = 'https://res.cloudinary.com/duuzix1zh/image/upload/v1755012245/firstMealImage_uikv9g.jpg';
const CLOUDINARY_BASE_SECOND = 'https://res.cloudinary.com/duuzix1zh/image/upload/v1755015347/secondMealImage_cbh19j.jpg';

const AllDropDowns = ({
  innerTextColor,
  isLight,
  dropDownIsActive,
  setDropDownIsActive,
  meal,
  smoothies,
}) => {
  return (
    <>
      <DropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title="First Meal"
        dropDownIsActive={dropDownIsActive?.firstMeal}
        setDropDownIsActive={setDropDownIsActive}
        meal={meal}
        mealImage={CLOUDINARY_BASE_FIRST}
      />
      <DropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title="Second Meal"
        dropDownIsActive={dropDownIsActive?.secondMeal}
        setDropDownIsActive={setDropDownIsActive}
        meal={meal}
        mealImage={CLOUDINARY_BASE_SECOND}
      />
      <DropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title="Weight Loss Drink"
        dropDownIsActive={dropDownIsActive?.weightLossDrink}
        setDropDownIsActive={setDropDownIsActive}
        smoothies={smoothies}
      />
      <DropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title="Snacks"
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
  const { homeData, loading, loadHomeData } = useContext(AuthContext);

  const [mealForToday, setMealForToday] = useState(null);   // array or null
  const [smoothieForWeek, setSmoothieForWeek] = useState(null);
  const [deriveLoading, setDeriveLoading] = useState(false);
  const [error, setError] = useState(null);

  // Kick off fetch once if needed
  useEffect(() => {
    if (!homeData && typeof loadHomeData === 'function' && !loading) {
      loadHomeData();
    }
  }, [homeData, loading, loadHomeData]);

  // Derive today’s items once homeData is present
  useEffect(() => {
    if (!homeData) return;

    const derive = () => {
      setDeriveLoading(true);
      setError(null);

      const mealPlanData  = homeData?.mealPlan  || [];
      const smoothiesData = homeData?.smoothies || [];

      // Guard against unexpected shapes
      const candidates = mealPlanData.filter(
        (plan) => Array.isArray(plan) && plan[2] && plan[2].date
      );

      const now = new Date();
      const today = now.getDate();
      const month = now.getMonth();
      const nowMs = now.getTime();

      const todayMealPlan = candidates.find((plan) => {
        try {
          const d = new Date(plan[2].date);
          return d.getDate() === today && d.getMonth() === month;
        } catch {
          return false;
        }
      }) || null;

      const weekSmoothie = (Array.isArray(smoothiesData) ? smoothiesData : []).find((s) => {
        try {
          if (!s?.dateGenerated) return false;
          const d = new Date(s.dateGenerated);
          const diffDays = Math.floor((nowMs - d.getTime()) / (1000 * 60 * 60 * 24));
          return diffDays >= 0 && diffDays < 7;
        } catch {
          return false;
        }
      }) || null;

      setMealForToday(todayMealPlan);
      setSmoothieForWeek(weekSmoothie);
      setDeriveLoading(false);
    };

    try {
      derive();
    } catch (e) {
      setError('Could not compute today’s plan.');
      setMealForToday(null);
      setSmoothieForWeek(null);
      setDeriveLoading(false);
    }
  }, [homeData]);

  const isBusy = loading || deriveLoading;

  return (
    <View style={[styles.dropDownContainer, { backgroundColor: innerBackgroundColoring }]}>
      {isBusy ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator color={innerTextColor} size="large" />
          <Text style={{ color: innerTextColor, marginTop: 8 }}>Loading your plan…</Text>
        </View>
      ) : error ? (
        <View style={styles.loaderContainer}>
          <Text style={{ color: innerTextColor }}>{error}</Text>
        </View>
      ) : !mealForToday && !smoothieForWeek ? (
        <View style={styles.loaderContainer}>
          <Text style={{ color: innerTextColor }}>No plan available yet. Please check back later.</Text>
        </View>
      ) : (
        <>
          {dropDownIsActive.firstMeal && (
            <AllDropDowns
              innerTextColor={innerTextColor}
              isLight={isLight}
              dropDownIsActive={dropDownIsActive}
              setDropDownIsActive={setDropDownIsActive}
              meal={Array.isArray(mealForToday) ? mealForToday[0] : mealForToday}
            />
          )}
          {dropDownIsActive.secondMeal && (
            <AllDropDowns
              innerTextColor={innerTextColor}
              isLight={isLight}
              dropDownIsActive={dropDownIsActive}
              setDropDownIsActive={setDropDownIsActive}
              meal={Array.isArray(mealForToday) ? mealForToday[1] : null}
            />
          )}
          {dropDownIsActive.weightLossDrink && (
            <AllDropDowns
              innerTextColor={innerTextColor}
              isLight={isLight}
              dropDownIsActive={dropDownIsActive}
              setDropDownIsActive={setDropDownIsActive}
              smoothies={smoothieForWeek}
            />
          )}
          {dropDownIsActive.snacks && (
            <AllDropDowns
              innerTextColor={innerTextColor}
              isLight={isLight}
              dropDownIsActive={dropDownIsActive}
              setDropDownIsActive={setDropDownIsActive}
              meal={mealForToday}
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropDownContainer: {
    marginTop: 15,
    marginLeft: 20,
    borderRadius: 7,
    width: '90%',
    minHeight: 200,
    maxHeight: '100%',
    paddingHorizontal: 20,
    overflow: 'hidden',
    paddingVertical: 15,
  },
});

export default DisplayDropDown;
