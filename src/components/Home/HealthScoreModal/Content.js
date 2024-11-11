import { View, Text, StyleSheet, Image } from "react-native";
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
      style={[styles.container, { backgroundColor: innerBackgroundColoring }]}
    >
      <Image source={healthScore} style={styles.image} />
      <View style={styles.container2}>
        <Text
          style={[
            styles.title,
            {
              color: innerTextColor,
            },
          ]}
        >
          Your Health Score
        </Text>
        <Text style={[styles.healthScoreText, { color: innerTextColor }]}>
          Follow your fitness plan consistently to improve your health score
        </Text>
        <View style={styles.contents}>
          <GradeTabs
            innerTextColor={innerTextColor}
            grades={grades}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    // height: '70%',
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    // bottom: '-60%',
    bottom: 50,
    zIndex: 2,
    overflow: "hidden",
  },
  container2: {
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25
  },
  title: {
    marginTop: 25,
    marginLeft: 25,
    fontSize: 19,
    fontFamily: "PoppinsHeader",
  },
  healthScoreText: {
    fontFamily: "Poppins",
    fontSize: 12,
    marginTop: 3,
    marginLeft: 26,
  },
  contents: {
    // height: '70%',
    marginTop: 25,
  },
  image: {
    zIndex: 2,
    width: "100%",
  },
});

export default Content;
