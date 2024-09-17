import { View, Text, ScrollView } from "react-native";
import React, { useState } from "react";
import CalendarDropDown from "./CalendarDropDown";

const AllDropDowns = ({
  innerTextColor,
  isLight,
  dropDownIsActive,
  setDropDownIsActive,
  meal,
  setMeal,
  smoothie,
  setSmoothie,
}) => {
  return (
    <>
      <CalendarDropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title={"First Meal"}
        dropDownIsActive={dropDownIsActive?.firstMeal}
        setDropDownIsActive={setDropDownIsActive}
        meal={meal}
        setMeal={setMeal}
        smoothie={smoothie}
        setSmoothie={setSmoothie}
      />
      <CalendarDropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title={"Second Meal"}
        dropDownIsActive={dropDownIsActive?.secondMeal}
        setDropDownIsActive={setDropDownIsActive}
        meal={meal}
        setMeal={setMeal}
        smoothie={smoothie}
        setSmoothie={setSmoothie}
      />
      <CalendarDropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title={"Weight Loss Drink"}
        dropDownIsActive={dropDownIsActive?.weightLossDrink}
        setDropDownIsActive={setDropDownIsActive}
        meal={meal}
        setMeal={setMeal}
        smoothie={smoothie}
        setSmoothie={setSmoothie}
      />
      <CalendarDropDown
        innerTextColor={innerTextColor}
        isLight={isLight}
        title={"Snacks"}
        dropDownIsActive={dropDownIsActive?.snacks}
        setDropDownIsActive={setDropDownIsActive}
        meal={meal}
        setMeal={setMeal}
        smoothie={smoothie}
        setSmoothie={setSmoothie}
      />
    </>
  );
};

const DisplayCalendarDropDown = ({
  innerTextColor,
  isLight,
  meal,
  setMeal,
  smoothie,
  setSmoothie,
}) => {
  const [dropDownIsActive, setDropDownIsActive] = useState({
    firstMeal: false,
    secondMeal: false,
    weightLossDrink: false,
    snacks: false,
  });

  return (
    <>
      {dropDownIsActive.firstMeal && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <AllDropDowns
            innerTextColor={innerTextColor}
            isLight={isLight}
            dropDownIsActive={dropDownIsActive}
            setDropDownIsActive={setDropDownIsActive}
            meal={meal}
            setMeal={setMeal}
            smoothie={smoothie}
            setSmoothie={setSmoothie}
          />
        </ScrollView>
      )}

      {dropDownIsActive.secondMeal && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <AllDropDowns
            innerTextColor={innerTextColor}
            isLight={isLight}
            dropDownIsActive={dropDownIsActive}
            setDropDownIsActive={setDropDownIsActive}
            meal={meal}
            setMeal={setMeal}
            smoothie={smoothie}
            setSmoothie={setSmoothie}
          />
        </ScrollView>
      )}

      {dropDownIsActive.weightLossDrink && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <AllDropDowns
            innerTextColor={innerTextColor}
            isLight={isLight}
            dropDownIsActive={dropDownIsActive}
            setDropDownIsActive={setDropDownIsActive}
            meal={meal}
            setMeal={setMeal}
            smoothie={smoothie}
        setSmoothie={setSmoothie}
          />
        </ScrollView>
      )}

      {dropDownIsActive.snacks && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <AllDropDowns
            innerTextColor={innerTextColor}
            isLight={isLight}
            dropDownIsActive={dropDownIsActive}
            setDropDownIsActive={setDropDownIsActive}
            meal={meal}
            setMeal={setMeal}
            smoothie={smoothie}
        setSmoothie={setSmoothie}
          />
        </ScrollView>
      )}
      {!dropDownIsActive.firstMeal &&
        !dropDownIsActive.secondMeal &&
        !dropDownIsActive.weightLossDrink &&
        !dropDownIsActive.snacks && (
          <AllDropDowns
            innerTextColor={innerTextColor}
            isLight={isLight}
            dropDownIsActive={dropDownIsActive}
            setDropDownIsActive={setDropDownIsActive}
            meal={meal}
            setMeal={setMeal}
            smoothie={smoothie}
        setSmoothie={setSmoothie}
          />
        )}
    </>
  );
};

export default DisplayCalendarDropDown;
