import {
  LayoutAnimation,
  Pressable,
  StyleSheet,
  UIManager,
} from 'react-native';
import { View, Text } from 'react-native';
// import light from '../../../../assets/images/light.png';
// import dark from '../../../../assets/images/dark.png';
import { useContext, useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { Platform } from 'react-native';
import { AuthContext } from '../../../../utils/AuthContext';
import { Image } from 'expo-image';

const CLOUDINARY_BASE_DARK =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515706/dark_khc2pq.png';
const CLOUDINARY_BASE_LIGHT =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515710/light_cl9vwe.png';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const HomeMessage = ({
  textColor,
  textColor2,
  setIsLight,
  isLight,
  message,
}) => {
  // const [userData, setUserData] = useState('');
  const { user } = useContext(AuthContext);

  // useEffect(() => {
  //   const getUserData = async () => {
  //     setUserData(user);
  //   };
  //   getUserData();
  // }, []);
  return (
    <View style={styles.container}>
      <View style={styles.titleSection}>
        <Text style={[styles.headerTitle, { color: textColor }]}>
          Hello {user?.name}
        </Text>
        <Pressable
          onPress={() => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);

            setIsLight(!isLight);
          }}
        >
          {/* <Image source={isLight ? dark : light} /> */}
          <Image
            source={{ uri: isLight ? CLOUDINARY_BASE_DARK : CLOUDINARY_BASE_LIGHT }}
            // style={styles.image}
            transition={200}
            cachePolicy='immutable'
          />
        </Pressable>
      </View>
      <Text style={[styles.message, { color: textColor2 }]}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    paddingRight: 20,
  },
  titleSection: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: 'PoppinsHeader',
  },
  message: {
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
    marginTop: 8,
    marginHorizontal: 20,
  },
});

export default HomeMessage;
