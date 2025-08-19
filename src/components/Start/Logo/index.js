import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';

const CLOUDINARY_BASE = 'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515713/startLogo_ku7f2l.png';

const Logo = () => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: CLOUDINARY_BASE }}
        style={styles.image}
        transition={200}
        cachePolicy='immutable'
        />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 145,
    width: '100%',
    height: '15%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  // title: {
  //   fontSize: 24,
  //   fontWeight: "600",
  //   fontFamily: 'PoppinsHeader',
  //   // letterSpacing:1,
  //   // marginTop:5,
  //   textAlign: 'center',
  // },
});

export default Logo;
