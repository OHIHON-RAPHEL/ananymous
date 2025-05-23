import { View, StyleSheet, ScrollView } from "react-native";
import React from "react";
import List from './List'
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import CoachPrecious from "../../../../assets/images/CoachPrecious.jpg";
import ChelseaInstructor from "../../../../assets/images/ChelseaInstructor.jpg";
import NutritionistChinaza from "../../../../assets/images/NutritionistChinaza.jpg";
import SupportUche from "../../../../assets/images/SupportUche.jpg";

export const coaches = [
  {
    name: "Precious",
    role: "Head Coach",
    image: CoachPrecious,
    about:
      "Precious leads the coaching team with a focus on creating personalized fitness plans that motivate and inspire users to reach their fitness and wellness goals.",
    whatsapLink: "https://wa.me/234803980562",
  },
  {
    name: "Chinaza",
    role: "Nutritionist",
    image: NutritionistChinaza,
    about:
      "Chinaza provides expert nutritional guidance, helping users make informed food choices that support their overall wellness and fitness objectives.",
    whatsapLink: "https://wa.me/2348149067259",
  },
  {
    name: "Chelsea",
    role: "Fitness Instructor",
    image: ChelseaInstructor,
    about:
      "Chelsea designs and leads engaging workout routines that are tailored to each user's fitness level, ensuring safe and effective exercise practices.",
    whatsapLink: "https://wa.me/2348161847597",
  },
  {
    name: "Uche",
    role: "Customer Support",
    image: SupportUche,
    about:
      "Uche offers dedicated support, addressing user inquiries and ensuring a smooth and satisfying user experience towards helping users stay committed to their fitness and wellness journey.",
    whatsapLink: "https://wa.me/2348054573444",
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
                width: "90%",
                height: 1,
                borderRadius: 50,
                backgroundColor: "gray",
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
    width: "100%",
    height: 150,
    marginBottom: 50,
    // overflow: 'hidden',
    // alignItems: "center",
    gap: 5,
    // justifyContent:'center'
  },
});

export default Lists;
