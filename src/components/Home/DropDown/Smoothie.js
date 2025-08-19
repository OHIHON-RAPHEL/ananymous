import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React from 'react';
import { Video } from 'expo-av';
import { Image } from 'expo-image';
// import goldenZestElixirImg from '../../../../assets/images/smoothiesImage.png';

const CLOUDINARY_BASE =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1755015067/smoothiesImage_bylytr.png';

const remoteSource =
  'https://res.cloudinary.com/dltwxrndj/video/upload/v1750801898/IMG_0906_ihwaug.mov';

const Smoothie = ({ innerTextColor, smoothies }) => {
  return (
    <View style={{ flex: 1, gap: 5 }}>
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
        <Image
          source={{ uri: CLOUDINARY_BASE }}
          style={styles.mealImage}
          transition={200}
          cachePolicy='immutable'
        />
        <View style={{ width: '50%', justifyContent: 'center' }}>
          <Text style={{ fontFamily: 'PoppinsHeader', fontSize: 12 }}>
            {smoothies?.weightLossDrink.name}
          </Text>
        </View>
      </View>
      <View style={{ marginTop: 4 }}>
        <Text style={{ fontFamily: 'PoppinsHeader' }}>
          Ingredients and preparation:
        </Text>
      </View>
      <View style={styles.videoContainer}>
        <Video
          source={{ uri: remoteSource }}
          rate={1.0}
          volume={1.0}
          isMuted={true}
          resizeMode='cover'
          shouldPlay
          isLooping
          style={styles.video}
        />
      </View>
      <Text style={{ fontFamily: 'PoppinsHeader', fontSize: 12, marginTop: 3 }}>
        Note!! Don't add pineapple if you have ulcer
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
    marginTop: 1,
    width: '100%',
  },
  video: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
});

export default Smoothie;
