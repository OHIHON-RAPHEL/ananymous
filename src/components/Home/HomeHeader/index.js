import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import blackLogo from "../../../../assets/images/LOGO_1.png";
import whiteLogo from "../../../../assets/images/LOGO_2.png";
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
// import { faGear } from '@fortawesome/free-solid-svg-icons';
import FontAwesome from "@expo/vector-icons/FontAwesome";
import StepCounter from "./StepCounter";
import Notification from "./Notification";
// import { useEffect } from 'react';

const HomeHeader = ({
  backgroundColoring,
  textColor,
  isLight,
  innerTextColor,
  setIsSettingsModalVisible,
  isSettingsModalVisible,
}) => {
  // useEffect(() => {
  //   (async () => {
  //     const { status } = await Contacts.requestPermissionsAsync();
  //     if (status === 'granted') {
  //       let { data } = await Contacts.getContactsAsync();
  //       if (data.length > 0) {
  //         setContacts(data);
  //       }
  //     }
  //   })();
  // }, []);

  return (
    <View style={[styles.container]}>
    {/*  <View 
        style={{
          // justifyContent: "center",
        }}
      >
      */}
      
        <Image source={isLight ? blackLogo : whiteLogo} style={styles.image} />
      {/* </View> */ }
     {/*  <View style={styles.headerRight}>  */}
        <StepCounter textColor={textColor} innerTextColor={innerTextColor} />
        <Notification textColor={textColor} />
        
        {/* <Pressable
          onPress={() => {
            setIsSettingsModalVisible(!isSettingsModalVisible);
          }}
        >
          
          <FontAwesome
            name="gear"
            size={20}
            style={{ color: textColor, marginRight: 30, marginTop: 10 }}
          />
        </Pressable> */}
      </View>
  
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: 'red',
    width: "100%",
    // paddingLeft: 20,
    display: 'flex',
    flexDirection: "row",
    paddingHorizontal: 20,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 3,
  },
  image: {
    // width: '80%',
    // height: '64%',
    width: 130,
    height: 14,
  //  backgroundColor: 'red'
  },
  headerRight: {
    flexDirection: "row",
    gap: 25,
    alignItems: "center",
     backgroundColor: 'yellow'
    // marginRight: 10,
  },
});

export default HomeHeader;
