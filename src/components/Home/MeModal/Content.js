import { View, Text, StyleSheet } from "react-native";
import HealthPlans from "./HealthPlans";
import Price from "./Price";
import Subscription from "./Subscription";
import PrivateClass from "./PrivateClass";
import JoinPrivateClassBtn from "./JoinPrivateClassBtn";
import { useContext, useEffect, useState } from "react";
import LogOut from "./Logout";
import { AuthContext } from "../../../../utils/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import EditProfile from "./EditProfile";

const Content = ({ innerTextColor, textColor, backgroundColoring,editProfileModalShow,
  setEditProfileModalShow }) => {
  const [setting, setSetting] = useState({
    healthPlans: "",
    price: 0,
    subscription: "",
    subscriptionLifeSpan: "",
    subscriptionExpiring: "",
  });

  const { verifyPlan } = useContext(AuthContext);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const verifyTrans = async () => {
      try {
        let ID = await AsyncStorage.getItem("userID");
        console.log(ID)
        const planData = await verifyPlan(ID);
        if (planData.status === false) {
          setVerified(false);
          
        } else {
          setVerified(true);
        }
      } catch (error) {
        throw new Error(error);
      }
    };
    verifyTrans();
  }, []);

  return (
    <View style={styles.container}>
      {/* <Text
        style={[
          styles.title,
          {
            color: innerTextColor,
          },
        ]}
      >
        Account Settings
      </Text> */}
      
      <View style={styles.contents}>
        {/* <HealthPlans
          innerTextColor={innerTextColor}
          setSetting={setSetting}
          setting={setting}
        /> */}
        <PrivateClass verified={verified} innerTextColor={innerTextColor} />
        <Price innerTextColor={innerTextColor} />
        <Subscription verified={verified} innerTextColor={innerTextColor} />
      </View>
      <View style={styles.buttons}>
        {!verified && (
          <JoinPrivateClassBtn
          verified={verified}
          textColor={textColor}
          backgroundColoring={backgroundColoring}
        />
        )}
        <EditProfile
        editProfileModalShow={editProfileModalShow}
        setEditProfileModalShow={setEditProfileModalShow}
        />
        <LogOut textColor={textColor} backgroundColoring={backgroundColoring} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
   marginTop: 100,
    marginLeft: 25,
    marginBottom: 40,
    padding:10,
    flex:1,
  //  backgroundColor:'blue',
  //  height:'100%'
    
  },
  title: {
    fontSize: 19,
    fontFamily: "PoppinsHeader",
  },
  contents: {
   //  height: '100%',
     marginTop: 25,
    gap: 30,
   // backgroundColor: 'pink'
  },
  buttons: {
    gap: 10,
    width: "93%",
    marginTop: 25,
  },
});

export default Content;
