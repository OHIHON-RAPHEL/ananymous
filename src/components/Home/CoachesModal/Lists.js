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
      'Coach Precious leads Fitness Space with motivating, personalized routines to help women lose weight, tone up, and build confidence.',
    whatsapLink: 'https://wa.me/2348039805628',
  },
  {
    name: 'Claire',
    role: 'Nutritionist',
    image: ClaireImage,
    about:
      'Claire, Fitness Space’s Nutritionist, crafts balanced, high-fiber meal plans that support weight loss, wellness, and sustainable healthy eating.',
    whatsapLink: 'https://wa.me/2348149067259',
  },
  {
    name: 'Queen',
    role: 'Workout Coach',
    image: QueenImage,
    about:
      "Queen energizes Fitness Space workouts, guiding users through daily challenges and home exercises with faith, passion, and motivation.",
    whatsapLink: 'https://wa.me/2348161847597',
  },
  {
    name: 'Uche',
    role: 'User Support',
    image: SupportUche,
    about:
      'Uche leads customer care at Fitness Space, providing timely, personalized support to help users stay consistent and reach goals.',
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
