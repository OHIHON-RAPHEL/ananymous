import React from 'react';
import popcornImage from '../../../../assets/images/popcornImg.jpeg';
import watermelonImage from '../../../../assets/images/watermelonImg.jpeg';
import { StyleSheet, View, Text, Image } from 'react-native';

const snacksData = [
  {
    name: 'Homemade popcorn without sugar',
    image: popcornImage,
  },
  {
    name: 'Well sliced watermelon',
    image: watermelonImage,
  },
];

const Snacks = ({ meal, innerTextColor }) => {
  return (
    <View style={{ flex: 1, gap: 5 }}>
      {/* <Text style={[styles.content, { color: innerTextColor }]}>
        <Text
          style={{
            color: innerTextColor,
            fontFamily: 'PoppinsHeader',
          }}
        >
          Snack 1:
        </Text>{' '}
        {meal[0]?.snack1}
      </Text>
      <Text style={[styles.content, { color: innerTextColor, marginTop: 5 }]}>
        <Text
          style={{
            color: innerTextColor,
            fontFamily: 'PoppinsHeader',
          }}
        >
          Snack 2:
        </Text>{' '}
        {meal[1]?.snack2}
      </Text> */}
      <View style={styles.nutritionContainer}>
        {snacksData.map((nutrition, index) => (
          <View key={index} style={styles.mainMealContainer}>
            <Image
              style={styles.mealImage}
              source={nutrition.image}
              alt='image'
            />
            <View style={{ width: '50%', justifyContent: 'center' }}>
              <Text style={{ fontFamily: 'PoppinsHeader', fontSize: 12 }}>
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

export default Snacks;

const styles = StyleSheet.create({
  content: {
    fontFamily: 'Poppins',
    fontSize: 11,
    textAlign: 'left',
  },
  nutritionContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
    position: 'relative',
    marginVertical: 7,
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
