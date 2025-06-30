import React, { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { Checkbox } from 'react-native-elements';
import riceImage from '../../../../assets/images/riceImage.png';
import Svg, { Circle } from 'react-native-svg';
import { Video } from 'expo-av';

const Meals = ({ meal, innerTextColor, mealImage }) => {
  console.log(meal?.pairings);
  return (
    <View style={{ flex: 1, gap: 15 }}>
      {/* <Text style={[styles.content, { color: innerTextColor }]}>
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
      </Text> */}
      <View style={styles.mainMealContainer}>
        <Image style={styles.mealImage} source={mealImage} alt='rice image' />
        <View style={{ width: '90%', justifyContent: 'center' }}>
          <Text
            style={{
              fontFamily: 'PoppinsHeader',
              fontSize: 12,
              textAlign: 'center',
            }}
          >
            {meal?.basemeal.name},{' '}
            {meal?.pairings
              ? meal?.pairings.map((data) => data.name).join(', ')
              : ''}
            .
          </Text>
        </View>
        {/* <View style={styles.circleContainer}>
          <Svg width={50} height={50}>
            <Circle
              cx={25}
              cy={25}
              r={20}
              stroke='#F2A412'
              strokeWidth={2}
              fill='none'
              strokeDasharray={[2, 6]}
            />
          </Svg>
          <View style={styles.textOverlay}>
            <View style={styles.calorieTextContainer}>
              <Text style={styles.numberText}>{meal?.basemeal.CalorieContent}</Text>
              <Text style={styles.labelText}>kcal</Text>
            </View>
          </View>
        </View> */}
      </View>
      <View style={{ marginTop: 4 }}>
        <Text style={{ fontFamily: 'PoppinsHeader', fontWeight: '700' }}>
          Nutritional Content:
        </Text>
      </View>
      <View style={styles.nutritionContainer}>
        <View style={styles.mainMealContainer2}>
          <View style={styles.servingBox}>
            <Text style={{ fontFamily: 'PoppinsHeader', fontSize: 12 }}>
              Serving Size
            </Text>
            <View style={styles.circleContainer}>
              <Svg width={50} height={50}>
                <Circle
                  cx={25}
                  cy={25}
                  r={20}
                  stroke='#F2A412'
                  strokeWidth={2}
                  fill='none'
                  strokeDasharray={[2, 6]}
                />
              </Svg>
              {/* Absolutely positioned text on top of the SVG */}
              <View style={styles.textOverlay}>
                <View style={styles.calorieTextContainer}>
                  <Text style={styles.numberText}>
                    {meal?.basemeal.Carbs + meal?.basemeal.DietaryFiber + meal?.basemeal.Fats + meal?.basemeal.Proteins}
                  </Text>
                  <Text style={styles.labelText}>grams</Text>
                </View>
              </View>
            </View>
          </View>
          <View style={{ width: '60%', paddingRight: 4 }}>
            <Text style={{ fontFamily: 'Poppins', fontSize: 10 }}>
              Calorie content: <Text style={{ fontWeight: 700 }}>{meal?.basemeal.CalorieContent}kcal</Text>,
              carbs: <Text style={{ fontWeight: 700 }}>{meal?.basemeal.Carbs}g</Text>, proteins:{' '}
              <Text style={{ fontWeight: 700 }}>{meal?.basemeal.Proteins}g</Text>, fats:{' '}
              <Text style={{ fontWeight: 700 }}>{meal?.basemeal.Fats}g</Text>, dietary-fiber:{' '}
              <Text style={{ fontWeight: 700 }}>{meal?.basemeal.DietaryFiber}g</Text>
            </Text>
          </View>
          <View style={styles.nutritionNameBox}>
            <Text
              style={{
                fontSize: 10,
                fontFamily: 'PoppinsHeader',
                color: 'white',
              }}
            >
              Macro Nutrients
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  content: {
    fontFamily: 'Poppins',
    fontSize: 11,
    textAlign: 'left',
  },
  mainMealContainer: {
    width: '100%',
    backgroundColor: '#f9f9f9',
    borderBottomRightRadius: 13,
    borderBottomLeftRadius: 13,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 15,
  },
  mainMealContainer2: {
    width: '100%',
    backgroundColor: '#f9f9f9',
    borderBottomRightRadius: 13,
    borderBottomLeftRadius: 13,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  mealImage: {
    width: 150,
    height: 120,
    borderRadius: 8,
  },
  circleContainer: {
    width: 50,
    height: 50,
    position: 'relative', // allows absolute positioning inside
  },
  textOverlay: {
    ...StyleSheet.absoluteFillObject, // Fills the circle container
    justifyContent: 'center',
    alignItems: 'center',
  },
  calorieTextContainer: {
    alignItems: 'center', // Aligns text components vertically centered
  },
  numberText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
  },
  labelText: {
    fontSize: 10,
    color: '#000',
  },
  nutritionContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
    position: 'relative',
    marginVertical: 1,
  },
  nutritionNameBox: {
    width: '35%',
    height: 15,
    backgroundColor: 'black',
    position: 'absolute',
    right: 0,
    top: 0,
    borderBottomLeftRadius: 4,
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 6,
  },
  servingBox: {
    height: '100%',
    backgroundColor: '#c4fddc',
    paddingHorizontal: 15,
    paddingVertical: 5,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
});

export default Meals;
