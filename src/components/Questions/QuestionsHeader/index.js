import { View, Text, StyleSheet } from 'react-native';
// import whiteLogo from '../../../../assets/images/accessLogo.png';
import { Image } from 'expo-image';

const CLOUDINARY_BASE =
  'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515704/accessLogo_b4zkst.png';

const QuestionsHeader = () => {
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
    fontWeight: '600',
    marginLeft: -24,
    marginTop: 5,
    fontFamily: 'PoppinsHeader',
    textTransform: 'uppercase',
  },
});

export default QuestionsHeader;
