import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import React from 'react';
import { Video } from 'expo-av';
import goldenZestElixirImg from '../../../../assets/images/goldenZestElixir.jpeg'

const remoteSource = 'https://www.w3schools.com/html/mov_bbb.mp4';

const Smoothie = ({ innerTextColor, smoothies }) => {
  return (
      <View style={{ flex:1,gap: 5 }}>
        {/* <View>
            <Text
              style={[
                styles.content,
                {
                  color: innerTextColor,
                  fontFamily: 'PoppinsHeader',
                  fontSize: 12,
                },
              ]}
            >
              Weight Loss Drink :
            </Text>
            <Text style={[styles.content, { color: innerTextColor,marginTop: 5 }]}>
              <Text
                style={{
                  color: innerTextColor,
                  fontFamily: 'PoppinsHeader',
                  
                }}
              >
                Recipe:
              </Text>{' '}
              {smoothies.weightLossDrink.name}
            </Text>
          </View>
          <View>
            <Text
              style={[
                styles.content,
                {
                  color: innerTextColor,
                  fontFamily: 'PoppinsHeader',
                },
              ]}
            >
              Ingredients:
            </Text>
            <View>
              {smoothies.weightLossDrink.Ingredients.map((data, i) => (
                <Text
                  style={[styles.content, { color: innerTextColor }]}
                  key={i}
                >
                  - {data}.
                </Text>
              ))}
            </View>
          </View>
          <View>
            <Text
              style={[
                styles.content,
                {
                  color: innerTextColor,
                  fontFamily: 'PoppinsHeader',
                },
              ]}
            >
              Preparation:
            </Text>
            <View>
              {Object.keys(smoothies.weightLossDrink.Preparation).map(key => (
                <Text
                  style={[styles.content, { color: innerTextColor }]}
                  key={key}
                >
                  {key}. {smoothies.weightLossDrink.Preparation[key]}.
                </Text>
              ))}
            </View>
          </View>
          <View>
            <Text
              style={[
                styles.content,
                {
                  color: innerTextColor,
                  fontFamily: 'PoppinsHeader',
                },
              ]}
            >
              Benefits:
            </Text>
            <Text style={[styles.content, { color: innerTextColor }]}>
              {smoothies.weightLossDrink.Benefits}.
            </Text>
          </View> */}
        <View style={styles.mainMealContainer}>
          <Image style={styles.mealImage} source={goldenZestElixirImg} alt='smoothie image' />
          <View style={{ width: '50%', justifyContent: 'center' }}>
            <Text style={{ fontFamily: 'PoppinsHeader', fontSize: 12 }}>
              Golden Zest Elixir
            </Text>
          </View>
        </View>
        <View>
          <Text style={{ fontFamily: 'PoppinsHeader' }}>
            Ingredients and preparation:
          </Text>
        </View>
        <View style={styles.videoContainer}>
          <Video
            source={{ uri: remoteSource }}
            rate={1.0}
            volume={1.0}
            isMuted={false}
            resizeMode='contain'
            shouldPlay
            isLooping
            style={styles.video}
          />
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
  videoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8
  },
  video: {
    width: '100%',
    height: 100,
  },
});

export default Smoothie;
