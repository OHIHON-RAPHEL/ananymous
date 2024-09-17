import { View, Text, Image, StyleSheet } from 'react-native';
import whiteLogo from '../../../../assets/images/accessLogo.png';

const QuestionsHeader = () => {
  return (
    <View style={styles.container}>
      <Image source={whiteLogo} style={styles.image} />
      <Text style={styles.title}>Fitness Space</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    paddingTop: 55,
    // paddingLeft: 20,
    flexDirection: 'row',
    // gap:15,
  },
  image: {
    width: '25%',
    height: '90%',
    marginLeft: -5,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: "600",
    marginLeft: -24,
    marginTop: 5,
    fontFamily: 'PoppinsHeader',
    textTransform: 'uppercase',
  },
});

export default QuestionsHeader;
