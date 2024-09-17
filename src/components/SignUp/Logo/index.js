import { View, Text, StyleSheet, Image } from 'react-native';
import whiteLogo from '../../../../assets/images/accessLogo.png';

const Logo = () => {
  return (
    <View style={styles.container}>
      <Image source={whiteLogo} style={styles.image} />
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
    fontWeight: "600",
    // letterSpacing:1,
    // marginTop:5,
    fontFamily: 'PoppinsHeader',
    textAlign: 'center',
    color: 'white',
  },
});

export default Logo;
