import { Image, StyleSheet, Text, View } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../../../utils/AuthContext';

const CLOUDINARY_BASE_CALENDAR =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515703/calendarDayImg_ypfdzp.png';

const CalendarTabOne = ({ textColor, innerTextColor }) => {
  const { getMealPlan, user } = useContext(AuthContext);
  const [meals, setMeals] = useState('');
  const [currentMealIndex, setCurrentMealIndex] = useState(null);

  useEffect(() => {
    const getMeals = async () => {
      try {
        let id = user?._id;
        const selectedDay = new Date();
        const getMealPlanData = await getMealPlan(id);

        setMeals(getMealPlanData.data);

        // Format the current date to the same format as the meal dates
        const formattedCurrentDate = selectedDay.toISOString().split('T')[0];

        // Find the index of the meal whose date matches the current date
        const index = getMealPlanData.findIndex((meal) => {
          const mealDate = meal.find((item) => item.date)?.date;
          return mealDate && mealDate.split('T')[0] === formattedCurrentDate;
        });

        if (index !== -1) {
          setCurrentMealIndex(index + 1);
        }
      } catch (error) {
        console.log(error);
      }
    };

    getMeals();
  }, []);

  return (
    <View style={[styles.calendarTabOne, { backgroundColor: textColor }]}>
      <View style={styles.imgContainer}>
        <Image
          source={{ uri: CLOUDINARY_BASE_CALENDAR }}
          style={styles.img}
          transition={200}
          cachePolicy='immutable'
        />
        <View style={styles.textContainer}>
          <Text style={{ textAlign: 'center', fontWeight: 600 }}>Day</Text>
          <Text
            style={{
              textAlign: 'center',
              color: '#f2a412',
              fontSize: 30,
              fontWeight: 600,
            }}
          >
            {currentMealIndex}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default CalendarTabOne;
const styles = StyleSheet.create({
  calendarTabOne: {
    height: '100%',
    width: '47%',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imgContainer: {
    position: 'relative',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    width: '80%',
    height: '90%',
    backgroundColor: 'red',
  },
  img: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    position: 'absolute',
    textAlign: 'center',
    top: 50,
  },
});
