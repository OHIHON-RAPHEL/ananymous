import { View, Text, StyleSheet } from 'react-native';
// import whiteLogo from '../../../../assets/images/accessLogo.png';
import { Image } from 'expo-image';

const CLOUDINARY_BASE = 'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515704/accessLogo_b4zkst.png';

const RecoverLogo = () => {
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
    marginTop: 100,
    height: 130,
  },
  image: {
    width: '100%',
    height: '80%',
  },
  title: {
    fontFamily: 'PoppinsHeader',
    fontSize: 18,
    fontWeight: '600',
    // letterSpacing:1,
    // marginTop:5,
    textAlign: 'center',
    color: 'white',
    textTransform: 'uppercase',
  },
});

export default RecoverLogo;
