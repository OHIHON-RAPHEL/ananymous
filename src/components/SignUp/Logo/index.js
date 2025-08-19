import { View, Text, StyleSheet } from 'react-native';
// import whiteLogo from '../../../../assets/images/accessLogo.png';
import { Image } from 'expo-image';

const CLOUDINARY_BASE =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515704/accessLogo_b4zkst.png';

const Logo = () => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: CLOUDINARY_BASE }}
        style={styles.image}
        transition={200}
        cachePolicy='immutable'
      />
      <Text style={styles.title}>Fitness Space</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 60,
    height: 80,
  },
  image: {
    width: '50%',
    height: '80%',
    marginLeft: '24%',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    // letterSpacing:1,
    // marginTop:5,
    fontFamily: 'PoppinsHeader',
    textAlign: 'center',
    color: 'white',
  },
});

export default Logo;
