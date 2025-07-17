import { View, StyleSheet, ScrollView } from 'react-native';
import React from 'react';
import List from './List';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import CoachPrecious from '../../../../assets/images/PreciousImg.jpeg';
import QueenImage from '../../../../assets/images/QueenImg.png';
import ClaireImage from '../../../../assets/images/claireImg.png';
import SupportUche from '../../../../assets/images/SupportUche.jpg';

const coaches = [
  {
    name: 'Precious',
    role: 'Head Coach',
    image: CoachPrecious,
    about:
      'Precious is the Head Coach at Fitness Space, helping users with easy to follow fitness and wellness routines, motivating energy, and personalized coaching. She’s passionate about helping women lose weight, tone their bodies, and build confidence from the comfort of their homes. Coach Presh ensures every workout is effective, safe, and empowering for women. She reads for fun.',
    whatsapLink: 'https://wa.me/2348039805628',
  },
  {
    name: 'Claire',
    role: 'Nutritionist',
    image: ClaireImage,
    about:
      'Claire is the in-house Nutritionist at Fitness Space, dedicated to creating healthy, high fiber and balanced meal plans tailored to each client’s weight loss goals. She focuses on portion control, digestive wellness, and food that fuels the body without restricting joy. Claire helps clients eat smarter, not less. She makes healthy eating simple, enjoyable, and sustainable.',
    whatsapLink: 'https://wa.me/2348149067259',
  },
  {
    name: 'Queen',
    role: 'Workout Coach',
    image: QueenImage,
    about:
      'Queen is the brain behind every sweat session in the Fitness Space community. She helps users with effective home workouts and keeps them motivated through daily tasks and challenges. Queen loves God.',
    whatsapLink: 'https://wa.me/2348161847597',
  },
  {
    name: 'Uche',
    role: 'User Support',
    image: SupportUche,
    about:
      'Uche heads the customer care unit Fitness Space and is committed to helping every user get the support they need during their journey. Uche’s warm and friendly approach ensures users get timely responses, personalized assistance, and the motivation they need to stay consistent and reach their wellness and fitness goals.',
    whatsapLink: 'https://wa.me/2348054573444',
  },
];

const Lists = ({ innerTextColor }) => {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={true} // Ensures the scrollbar is shown
      persistentScrollbar={true} // Keeps the scrollbar visible always
    >
      {coaches.map((coach, index, array) => (
        <View key={coach.name}>
          <List
            innerTextColor={innerTextColor}
            name={coach.name}
            role={coach.role}
            image={coach.image}
            about={coach.about}
            whatsapLink={coach.whatsapLink}
          />
          {index !== array.length - 1 && (
            <View
              style={{
                width: '90%',
                height: 1,
                borderRadius: 50,
                backgroundColor: 'gray',
                marginRight: 32,
              }}
            ></View>
          )}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    // marginLeft: 20,
    width: '100%',
    height: 150,
    marginBottom: 50,
    // overflow: 'hidden',
    // alignItems: "center",
    gap: 5,
    // justifyContent:'center'
  },
});

export default Lists;
