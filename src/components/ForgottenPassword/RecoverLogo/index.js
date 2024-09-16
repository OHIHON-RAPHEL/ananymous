import { View, Text, StyleSheet, Image } from 'react-native';
import whiteLogo from '../../../../assets/images/accessLogo.png';


const RecoverLogo = () => {
  return (
    <View style={styles.container}>
      <Image source={whiteLogo} style={styles.image} />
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
    fontWeight: "600",
    // letterSpacing:1,
    // marginTop:5,
    textAlign: 'center',
    color: 'white',
    textTransform: 'uppercase',
  },
});

export default RecoverLogo;
