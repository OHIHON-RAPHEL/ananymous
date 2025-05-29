import React from "react";
import { useState } from "react";
import { View, StyleSheet , Image , useWindowDimensions} from "react-native";
import HomeHeader from "../../../components/Home/HomeHeader";
import HomeMessage from "../../../components/Home/HomeMessage";
import UpcomingTasks from "../../../components/Home/UpcomingTasks";
import CommunityBottom from "./CommunityBottom";
import Jogging from '../../../../assets/images/jogging.jpg'
import PeopleExcercising from '../../../../assets/images/people_excercising.png'

function CommunityHeader() {
  const [isLight, setisLight] = useState(false);
  let textColor = isLight ? "black" : "white";
  let textColor2 = isLight ? "black" : "#A6A6A6";
  let innerTextColor = isLight ? "white" : "black";
  let backgroundColoring = isLight ? "white" : "black";
  let innerBackgroundColoring = isLight ? "black" : "white";

 
  return (
    <>
    <View style={[styles.container , {backgroundColor:backgroundColoring}] }>
        <View style={[styles.container2 , {backgroundColor:backgroundColoring}]}>
          <HomeHeader
          textColor={textColor}
          innerTextColor={innerTextColor}
          isLight={isLight}
          backgroundColoring={backgroundColoring}
          
           />
          <HomeMessage
          textColor={textColor}
          textColor2={textColor2}
          setIsLight={setisLight}
          isLight={isLight}
           />
          <UpcomingTasks
          textColor={textColor}
           />
           <Image source={PeopleExcercising} style={styles.pic} />
        </View>
         
        <CommunityBottom/>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
   // backgroundColor:isLight ? 'white' : 'black',
   // padding:2,

  },
  container2: {
    flex: 1,
    flexDirection: "column",
  //  backgroundColor:'transparent',
    padding:2,
    columnGap:4
   
  },
  pic:{
    height:'65%',
    width:'100%',
    resizeMode: 'cover',
    borderTopLeftRadius:20,
    borderTopRightRadius:20,
    marginTop:20
  }
});

export default CommunityHeader;
