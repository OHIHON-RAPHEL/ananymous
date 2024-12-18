import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import blackLogo from "../../../../assets/images/LOGO_1.png";
import whiteLogo from "../../../../assets/images/LOGO_2.png";
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
// import { faGear } from '@fortawesome/free-solid-svg-icons';
import FontAwesome from "@expo/vector-icons/FontAwesome";
import StepCounter from "./StepCounter";
// import { useEffect } from 'react';

const HomeHeader = ({
  backgroundColoring,
  textColor,
  isLight,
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
    <View style={[styles.container, { backgroundColor: backgroundColoring }]}>
      <View
        style={{
          // width: '62%',
          // paddingTop: 20,
          // marginRight: 10,
          // backgroundColor: 'green',
          justifyContent: "center",
        }}
      >
        <Image source={isLight ? blackLogo : whiteLogo} style={styles.image} />
      </View>
      <View style={styles.headerRight}>
        <StepCounter textColor={textColor} />
        <Pressable
          onPress={() => {
            setIsSettingsModalVisible(!isSettingsModalVisible);
          }}
        >
          {/* <FontAwesomeIcon
            style={{ color: textColor, marginRight: 30, marginTop: 10 }}
            icon={faGear}
            size={20}
          /> */}
          <FontAwesome
            name="gear"
            size={20}
            style={{ color: textColor, marginRight: 30, marginTop: 10 }}
          />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: 'yellow',
    paddingTop: 10,
    width: "100%",
    height: "10%",
    // paddingLeft: 20,
    flexDirection: "row",
    alignItems: "center",
    // gap:15,
    justifyContent: "space-between",
    position: "absolute",
    zIndex: 3,
  },
  image: {
    // width: '80%',
    // height: '64%',
    width: 190,
    height: 20,
    marginTop: 9,
    marginLeft: 20,
    bottom: 0,
  },
  headerRight: {
    flexDirection: "row",
    gap: 25,
    alignItems: "center",
    // backgroundColor: 'yellow'
    // marginRight: 10,
  },
});

export default HomeHeader;
