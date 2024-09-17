import { View, Modal, StyleSheet, Pressable } from "react-native";
import Content from "./Content";
import { StatusBar } from "expo-status-bar";
import { useContext, useEffect, useState } from "react";
import DisplayCalendarDropDown from "./DisplayCalendarDropDown";
import { AuthContext } from "../../../../utils/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CalendarModal = ({
  isLight,
  isCalendarModalVisible,
  setIsCalendarModalVisible,
  innerTextColor,
  innerBackgroundColoring,
  textColor,
  backgroundColoring,
}) => {
  const { getMealByDate, getSmoothieByDate, getMealPlan } = useContext(AuthContext);
  const [meal, setMeal] = useState([]);
  const [smoothie, setSmoothie] = useState([]);
  const [firstDate, setFirstDate] = useState('')

  useEffect(() => {
    const getDayMealSmoothie = async () => {
      try {
        let id = await AsyncStorage.getItem("userID");
        const selectedDay = new Date();
        const dayMealData = await getMealByDate({ selectedDay, id });
        const daySmoothieData = await getSmoothieByDate({ selectedDay, id });
        const getMealPlanData = await getMealPlan(id)
        console.log(getMealPlanData[0][2].date)
        setFirstDate(getMealPlanData[0][2].date)
        setSmoothie(daySmoothieData.data + "this is it");
        setMeal(dayMealData.data);
      } catch (error) {
        console.log(error);
      }
    };
    getDayMealSmoothie();
  }, []);

  return (
    <>
      <Modal
        animationType="slide"
        onRequestClose={() => {
          console.log("Modal has been closed from navigation.");
          setIsCalendarModalVisible(!isCalendarModalVisible);
        }}
        transparent={true}
        visible={isCalendarModalVisible}
      >
        {/* <Pressable
          onPress={() => {
            console.log('Modal has been closed from tap.');
            setIsCalendarModalVisible(!isCalendarModalVisible);
          }}
          style={[
            styles.modalContainerBackground,
            {
              backgroundColor: isLight
                ? 'rgba(0, 0, 0, 0.58)'
                : 'rgba(0, 0, 0, 0.78)',
            },
          ]}
        ></Pressable> */}
        <View
          style={[
            styles.modalContainer,
            {
              backgroundColor: backgroundColoring,
            },
          ]}
        >
          <Content
            textColor={textColor}
            innerTextColor={innerTextColor}
            backgroundColoring={backgroundColoring}
            isCalendarModalVisible={isCalendarModalVisible}
            setIsCalendarModalVisible={setIsCalendarModalVisible}
            isLight={isLight}
            meal={meal}
            setMeal={setMeal}
            smoothie={smoothie}
            setSmoothie={setSmoothie}
            innerBackgroundColoring={innerBackgroundColoring}
            firstDate={firstDate}
          />
          <View
            style={[
              styles.dropDownContainer,
              { backgroundColor: innerBackgroundColoring },
            ]}
          >
            <DisplayCalendarDropDown
              innerTextColor={innerTextColor}
              isLight={isLight}
              meal={meal}
              setMeal={setMeal}
              smoothie={smoothie}
              setSmoothie={setSmoothie}
            />
          </View>
        </View>
        <StatusBar
          animated={true}
          backgroundColor={isLight ? "white" : "black"}
          // backgroundColor={isLight ? '#e3dee3' : 'black'}
          style={isLight ? "dark" : "light"}
        />
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    width: "100%",
    height: "100%",
    // borderTopRightRadius: 20,
    // borderTopLeftRadius: 20,
    // bottom: '-25%',
    zIndex: 4,
  },
  modalContainerBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    width: " 100%",
    height: "100%",
    zIndex: 1,
  },
  dropDownContainer: {
    marginTop: 15,
    marginLeft: 10,
    borderRadius: 7,
    width: "95%",
    minHeight: "25%",
    maxHeight: "45%",
    flexDirection: "column",
    // justifyContent: 'space-between',
    // gap: 0,
    alignItems: "center",
    paddingHorizontal: 20,
    // overflow: 'hidden',
    paddingVertical: 15,
    // paddingTop:20,
    // paddingBottom:20,
  },
});

export default CalendarModal;
