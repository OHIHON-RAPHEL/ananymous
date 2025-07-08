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
import UploadImage from "./UploadImage";

const Content = ({ innerTextColor, textColor, backgroundColoring,editProfileModalShow,
  setEditProfileModalShow, setIsSettingsModalVisible }) => {
  const [setting, setSetting] = useState({
    healthPlans: "",
    price: 0,
    subscription: "",
    subscriptionLifeSpan: "",
    subscriptionExpiring: "",
  });

  const { verifyPlan,user } = useContext(AuthContext);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const verifyTrans = async () => {
      try {
        let ID = user?._id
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
        <UploadImage setIsSettingsModalVisible={setIsSettingsModalVisible} />
        <LogOut textColor={textColor} backgroundColoring={backgroundColoring} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginLeft: 25,
    marginBottom: 40,
  },
  title: {
    fontSize: 19,
    fontFamily: "PoppinsHeader",
  },
  contents: {
    // height: '70%',
    marginTop: 25,
    gap: 30,
  },
  buttons: {
    gap: 10,
    width: "93%",
    marginTop: 25,
  },
});

export default Content;
