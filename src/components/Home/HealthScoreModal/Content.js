import { View, Text, StyleSheet, Image , ScrollView } from "react-native";
import GradeTabs from "./GradeTabs";
import { useContext, useEffect, useState } from "react";
import healthScore from "../../../../assets/images/healthScore.png";
import { AuthContext } from "../../../../utils/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";


const Content = ({
  innerTextColor,
  textColor,
  backgroundColoring,
  innerBackgroundColoring,
}) => {

  const { getHealthScore } = useContext(AuthContext);

  const textHealth = {
    textVal : 'follow your fitness plan consistently to improve your health'
  }

  const [grades, setGrades] = useState({
    A: false,
    B: false,
    C: false,
    D: false,
    E: false,
  });

  useEffect(() => {
    const getHealthData = async() => {
      try {
        let id = await AsyncStorage.getItem("userID");
        const healthScoreData = await getHealthScore(id)
        console.log(healthScoreData.grade)
        setGrades((prevGrades) => ({
          ...prevGrades,
          [healthScoreData.grade]: true,
        }));
      } catch (error) {
        console.log(error)
      }
    }
    getHealthData()
  },[])
  return (
    
    <View
      style={[styles.container]}
    >
    <View style={styles.container2}>
    <Image source={healthScore} style={styles.image} />
     </View>
     <Text style={styles.title}>
     your health score
     </Text>
     <Text style={styles.healthScoreText}>
     {textHealth.textVal}
     </Text>
     <View style={styles.contents} >
     <GradeTabs grades={grades} />
     </View>
    </View>
  
  );
};

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    backgroundColor: 'ghostwhite',

  height: '100%',
    width: '100%',
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
   // flex:1,
    // bottom: '-60%',
  //  bottom: 50,
  //  zIndex: 2,
  //  overflow: "hidden",
  paddingBottom:20,
  },
  container2: {
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    height: '60%',
    width:'100%'
  },
  title: {
    marginBottom:9 ,
    marginLeft: 25,
    fontSize: 19,
    fontFamily: "PoppinsHeader",
  },
  healthScoreText: {
    fontFamily: "Poppins",
    fontSize: 12,
    marginBottom:10,
    marginLeft: 26,
  },
  contents: {
     height: '70%',
    marginTop: 25,


   //flex:0.2,
  },
  image: {
   // zIndex: 2,
    width: "100%",
    height: '100%'
  },
});

export default Content;
