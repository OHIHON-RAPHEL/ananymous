import { useContext, useEffect, useState } from "react";
import { View, Text } from "react-native";
import { CalendarList } from "react-native-calendars";
import { AuthContext } from "../../../../utils/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CalendarHeader = ({ textColor, months, date }) => {
  return (
    <View
      style={{
        width: "100%",
      }}
    >
      <Text style={{ color: textColor, fontSize: 18 }}>
        {months[date.getMonth()]}
      </Text>
    </View>
  );
};

const CalendarListing = ({ textColor, backgroundColoring, isLight,meal,setMeal, smoothie, setSmoothie, firstDate }) => {
  const theme = {
    backgroundColor: "#000",
    calendarBackground: backgroundColoring,
    textSectionTitleColor: "brown",
    textSectionTitleDisabledColor: "green",
    selectedDayBackgroundColor: "#575353",
    selectedDayTextColor: "white",
    indicatorColor: "pink",
    dayTextColor: textColor,
    textDisabledColor: isLight ? "#d9d9d9" : "#423e3e",
    monthTextColor: textColor,
    textDayFontFamily: "Poppins",
    textDayFontSize: 16.4,
    textMonthFontSize: 18,
    textMonthFontFamily: "PoppinsHeader",
  };
  const { getMealByDate, getSmoothieByDate } = useContext(AuthContext);
  const date = new Date();
  const currentDate = date.toISOString().split("T")[0]
  const months = [
    "January",
    "Febuary",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "Octorber",
    "November",
    "December",
  ];
  const markedDates = {};
  const [selectedday, setSelectedDay] = useState("");
  const [minDate, setMinDate] = useState("");
  const [maxDate, setMaxDate] = useState("");

  const getMealForDay = async (day) => {
    // console.log(day)
    setSelectedDay(day.dateString)
    let selectedDay = day.dateString
    try {
      let id = await AsyncStorage.getItem("userID");
      const dayMealData = await getMealByDate({selectedDay,id})
      const daySmoothieData = await getSmoothieByDate({selectedDay, id})
      setSmoothie(daySmoothieData.data)
      setMeal(dayMealData.data)
    } catch (error) {
      console.log(error)
    }
  };

  // Get current year
  const year = date.getFullYear();

  useEffect(() => {
    const inputDate = new Date(firstDate); // replace this with your input date
    const minDateStr = inputDate.toISOString().split("T")[0];
    const maxDate = new Date(inputDate);
    maxDate.setDate(maxDate.getDate() + 29);
    const maxDateStr = maxDate.toISOString().split("T")[0];
    setMinDate(minDateStr);
    setMaxDate(maxDateStr);
  }, []);

  // Iterate through all Sundays in the year
  for (let month = 0; month < 12; month++) {
    for (let day = 1; day <= 31; day++) {
      const date = new Date(year, month, day);

      // if (date.getDay() === 0) {
      //   // Sunday is represented by 0 in JavaScript
      //   const dateString = date.toISOString().split('T')[0];
      //   markedDates[dateString] = {
      //     customStyles: {
      //       container: {
      //         backgroundColor: '#f2a412',
      //         width: 40,
      //         borderRadius: 50,
      //         height: 40,
      //         paddingTop: 4,
      //       },
      //       text: {
      //         fontFamily: 'Poppins',
      //         color: 'black',
      //         textAlign: 'center',
      //         fontSize:16.4
      //       },
      //     },
      //   };
      // }
    }
  }

  return (
    <View>
      <CalendarList
        onVisibleMonthsChange={(data) => {
          console.log("now these data are visible", data.dateString);
        }}
        pastScrollRange={0}
        futureScrollRange={1}
        scrollEnabled={true}
        renderHeader={(date) => (
          <CalendarHeader textColor={textColor} months={months} date={date} />
        )}
        disableAllTouchEventsForDisabledDays={true}
        theme={theme}
        monthFormat={"MMMM"}
        hideDayNames={true}
        minDate={minDate}
        maxDate={maxDate}
        // minDate={`${date}`}
        // maxDate={`${new Date(year, date.getMonth(), date.getDate() + 28)}`}
        markingType={"custom"}
        markedDates={{
          [`${currentDate}`]: {
            customStyles: {
              container: {
                backgroundColor: "#f2a412",
                borderRadius: 50,
                textAlign: "center",
                paddingBottom: 4,
              },
              text: {
                fontFamily: "Poppins",
                color: "black",
                textAlign: "center",
                fontSize: 16.4,
              },
            },
          },
          ...markedDates,
          [selectedday]: {selected: true, disableTouchEvent: true, selectedDotColor: 'red'}
        }}
        onDayPress={(day) => getMealForDay(day)}
      />
    </View>
  );
};

export default CalendarListing;
