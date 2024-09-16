import React, { View, Text, StyleSheet } from 'react-native';
import {Checkbox} from 'react-native-elements'

const Meals = ({ meal,innerTextColor }) => {
  return (
    <View style={{ gap: 15 }}>
      <Text style={[styles.content, { color: innerTextColor }]}>
        {meal?.basemeal.serving_size.portionSizes}{' '}
        {meal?.basemeal.serving_size.unitOfMeasurement} of {meal?.basemeal.name}{' '}
        with{' '}
        {meal?.pairings ? meal?.pairings.map(data => data.name).join(', ') : ''}
      </Text>
      <View style={{ gap: 7 }}>
        <Text
          style={[
            styles.content,
            { color: innerTextColor, fontFamily: 'PoppinsHeader' },
          ]}
        >
          Nutrition content:
        </Text>
        <Text style={[styles.content, { color: innerTextColor }]}>
          <Text
            style={{
              color: innerTextColor,
              fontFamily: 'PoppinsHeader',
            }}
          >
            1: {meal?.basemeal.name}:
          </Text>{' '}
          Calorie content: {meal?.basemeal.CalorieContent}kcal, carbs: {meal?.basemeal.Carbs}g,
          proteins: {meal?.basemeal.Proteins}
          g, fats: {meal?.basemeal.Fats}g, dietary-fiber:{' '}
          {meal?.basemeal.DietaryFiber}g.
        </Text>
        {meal?.pairings
          ? meal?.pairings?.map((data, i) => {
              return (
                <Text
                  style={[styles.content, { color: innerTextColor }]}
                  key={i}
                >
                  <Text
                    style={{
                      color: innerTextColor,
                      fontFamily: 'PoppinsHeader',
                    }}
                  >
                    {i + 2}: {data.name}:
                  </Text>{' '}
                  serving size: {data['serving size']}g, Calorie content: {data?.CalorieContent}
                  kcal: carbs: {data?.Carbs}g, proteins: {data?.Proteins}
                  g, fats: {data?.Fats}g, dietary-fiber: {data?.DietaryFiber}
                  g.
                </Text>
              );
            })
          : ''}
      </View>
      <Text
        style={[
          styles.content,
          { color: innerTextColor, fontFamily: 'PoppinsHeader' },
        ]}
      >
        Meals endorsed by Ms. Okpoko Chioma Frances, a distinguished
        nutritionist, registered dietitian, and valued member of the Dieticians
        Association of Nigeria
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  content: {
    fontFamily: 'Poppins',
    fontSize: 11,
    textAlign: 'left',
  },
});

export default Meals;
