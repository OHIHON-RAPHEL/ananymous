import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

const Smoothie = ({ innerTextColor, smoothies }) => {
  return (
    <>
        <View style={{ gap: 5 }}>
          <View>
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
          </View>
        </View>
    </>
  );
};

const styles = StyleSheet.create({
  content: {
    fontFamily: 'Poppins',
    fontSize: 11,
    textAlign: 'left'
  },
});

export default Smoothie;
