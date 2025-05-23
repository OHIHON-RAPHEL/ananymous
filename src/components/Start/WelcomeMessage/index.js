import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
// import  { useContext } from 'react';
// import { register } from 'swiper/element/bundle';
// import { register } from 'swiper/element';
// register();
import Swiper from "react-native-swiper";
// import { AuthContext } from '../../../../utils/AuthContext';

const WelcomeMessage = ({ setIndex }) => {
  // const {setIndex}=useContext(AuthContext)
  return (
    <Swiper
      onIndexChanged={(index) => setIndex(index)}
      autoplay={true}
      style={[styles.wrapper]}
      loop={true}
      showsPagination={false}
      autoplayTimeout={6}
      bounces={true}
      loadMinimalLoader={<ActivityIndicator />}
    >
      <View style={styles.container}>
        <Text style={styles.header}>Welcome to Fitness Space</Text>
        <Text style={styles.message}>
          Where your fitness journey takes flight.Get back in shape and hit your
          weight loss goals with our expertly crafted guide to a healthier,
          happier you.
        </Text>
      </View>
      <View style={styles.container}>
        <Text style={styles.header}>What We Offer?</Text>
        <Text style={styles.message}>
          Our app is made for people like YOU! Real people. Real results
        </Text>
      </View>
    </Swiper>
  );
};


const styles = StyleSheet.create({
  wrapper: {
    // backgroundColor:'red',
    marginTop: 100,
    // top:100,
  },
  container: {
    // backgroundColor:'red',
    // height:'20%',
    marginHorizontal: 60,
  },
  header: {
    // marginHorizontal:'20%',
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 5,
    textAlign: "center",
    fontFamily: "PoppinsHeader",
  },
  message: {
    fontSize: 14,
    fontFamily: "Poppins",
    color: 'grey',
    // marginTop: 13,
    // paddingTop: 5,
    textAlign: "center",
    // backgroundColor: 'red',
  },
});

export default WelcomeMessage;
