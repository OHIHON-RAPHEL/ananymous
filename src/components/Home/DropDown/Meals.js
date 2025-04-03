import React, { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { Checkbox } from 'react-native-elements';
import riceImage from '../../../../assets/images/riceImage.png';
import uncookedRice from '../../../../assets/images/uncooked_rice.jpeg';
import greenVeggies from '../../../../assets/images/greenVeggies.jpeg';
import grilledChicken from '../../../../assets/images/grilledChicken2.jpeg';
import Svg, { Circle } from 'react-native-svg';

const nutritionalContent = [
  {
    name: 'Rice',
    image: uncookedRice,
    calories: '270',
    carbs: '100',
    proteins: '2',
    fats: '0.5',
    dietaryFibre: '4',
  },
  {
    name: 'Stir fried veggies',
    image: greenVeggies,
    calories: '100',
    carbs: '10',
    proteins: '2',
    fats: '1',
    dietaryFibre: '4',
  },
  {
    name: 'Grilled Chicken',
    image: grilledChicken,
    calories: '270',
    carbs: '100',
    proteins: '2',
    fats: '0.5',
    dietaryFibre: '4',
  },
  {
    name: 'Grilled Chicken',
    image: grilledChicken,
    calories: '270',
    carbs: '100',
    proteins: '2',
    fats: '0.5',
    dietaryFibre: '4',
  },
  {
    name: 'Grilled Chicken',
    image: grilledChicken,
    calories: '270',
    carbs: '100',
    proteins: '2',
    fats: '0.5',
    dietaryFibre: '4',
  },
  {
    name: 'Grilled Chicken',
    image: grilledChicken,
    calories: '270',
    carbs: '100',
    proteins: '2',
    fats: '0.5',
    dietaryFibre: '4',
  },
  {
    name: 'Grilled Chicken',
    image: grilledChicken,
    calories: '270',
    carbs: '100',
    proteins: '2',
    fats: '0.5',
    dietaryFibre: '4',
  },
];

const Meals = ({ meal, innerTextColor }) => {
  return (
    <View style={{ flex: 1,gap: 15 }}>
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
        <Image style={styles.mealImage} source={riceImage} alt='rice image' />
        <View style={{ width: '50%', justifyContent: 'center' }}>
          <Text style={{ fontFamily: 'PoppinsHeader', fontSize: 12 }}>
            Rice,Vegetable and Chicken/diced beef
          </Text>
        </View>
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
              <Text style={styles.numberText}>577</Text>
              <Text style={styles.labelText}>kcal</Text>
            </View>
          </View>
        </View>
      </View>
      <View>
        <Text style={{ fontFamily: 'PoppinsHeader' }}>
          Nutritional Content:
        </Text>
      </View>
      <View style={styles.nutritionContainer}>
        {nutritionalContent.map((nutrition, index) => (
          <View key={index} style={styles.mainMealContainer}>
            <Image
              style={styles.mealImage}
              source={nutrition.image}
              alt='rice image'
            />
            <View style={{ width: '75%' }}>
              <Text style={{ fontFamily: 'Poppins', fontSize: 10 }}>
                Calorie content:{' '}
                <Text style={{ fontWeight: 700 }}>
                  {nutrition.calories}kcal
                </Text>
                , carbs:{' '}
                <Text style={{ fontWeight: 700 }}>{nutrition.carbs}g</Text>,
                proteins:{' '}
                <Text style={{ fontWeight: 700 }}>{nutrition.proteins}g</Text>,
                fats: <Text style={{ fontWeight: 700 }}>{nutrition.fats}g</Text>
                , dietary-fiber:{' '}
                <Text style={{ fontWeight: 700 }}>
                  {nutrition.dietaryFibre}g
                </Text>
              </Text>
            </View>
            <View style={styles.nutritionNameBox}>
              <Text style={{ fontSize: 10, fontFamily: 'PoppinsHeader' }}>
                {nutrition.name}
              </Text>
            </View>
            <View style={styles.idNum}>
              <Text
                style={{
                  color: 'white',
                  fontSize: 8,
                  fontFamily: 'PoppinsHeader',
                }}
              >
                {index + 1}
              </Text>
            </View>
          </View>
        ))}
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
    height: 60,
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
    width: '20%',
    height: '100%',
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
    marginVertical: 7,
  },
  nutritionNameBox: {
    width: '35%',
    height: 15,
    backgroundColor: '#F2A412',
    position: 'absolute',
    right: 0,
    top: 0,
    borderBottomLeftRadius: 10,
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 6,
  },
  idNum: {
    position: 'absolute',
    left: 0,
    top: 0,
    backgroundColor: 'black',
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderBottomRightRadius: 10,
  },
});

export default Meals;
