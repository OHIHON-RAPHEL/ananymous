import { View, StyleSheet, Image } from 'react-native';
import blackLogo from '../../../../assets/images/startLogo.png';

const Logo = () => {
  return (
    <View style={styles.container}>
      <Image source={blackLogo} style={styles.image} />
      {/* <Text style={styles.title}>Fitness Space</Text> */}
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
