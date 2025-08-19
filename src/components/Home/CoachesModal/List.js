import {
  View,
  Text,
  Pressable,
  StyleSheet,
  LayoutAnimation,
  Linking,
} from 'react-native';
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { UIManager } from 'react-native';
import { Platform } from "react-native"
import { useState } from 'react';
import CoachModal from './CoachModal';
import { Image } from 'expo-image';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const List = ({ name,role, innerTextColor,image,about,whatsapLink }) => {
  let phoneNumber = '09037274777';
  const [coachModalShow, setCoachModalShow] = useState(false)
  
  return (
    <Pressable
      style={[styles.ListContainer]}
      onPress={() => setCoachModalShow(true)}
      android_ripple={styles.ripple}
      // onPress={() => {
      //   LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      //   console.log(title);
      //   firstListItem
      //     ? Linking.openURL(
      //         `https://api.whatsapp.com/send/?phone=234${phoneNumber}&text=Good day Ma/Sir, I would love to ask a question.&type=phone_number&app_absent=0`
      //       )
      //     : Linking.openURL('https://chat.whatsapp.com/JGbXWqXDOVT7O4CYYuFPhX');
      // }}
    >
      {/* <FontAwesomeIcon
        style={{
          color: innerTextColor,
        }}
        icon={icon}
        size={24}
      /> */}
      <Image
              source={{ uri: image }}
              style={styles.image}
              transition={200}
              cachePolicy='immutable'
              />
      <View>
        <Text
          style={[
            styles.ListTitle,
            {
              color: innerTextColor,
            },
          ]}
        >
          {name}
        </Text>
        <Text
          style={[
            {
              color: innerTextColor,
              fontFamily: 'Poppins',
              fontSize: 11,
            },
          ]}
        >
          {role}
        </Text>
      </View>
      <CoachModal coachModalShow={coachModalShow} name={name} role={role} image={image} about={about} whatsapLink={whatsapLink} setCoachModalShow={setCoachModalShow} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  ListContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    width: '86%',
    height: 70,
    // marginLeft: 55,
    // paddingVertical:20,
    gap: 20,
  },
  ListTitle: {
    fontSize: 13,
    textAlign: 'left',
    fontFamily: 'PoppinsHeader',
    // marginLeft: 15,
    // marginBottom: 10,
  },
  image: {
    width: 44,
    height: 44,
    borderRadius: 22
  },
  ripple: {
    color: "white",
    borderless: false,
  },
});

export default List;
