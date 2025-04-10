import { View, Text, StyleSheet } from 'react-native';
import Lists from './Lists';


const Content = ({
  innerTextColor,
  innerBackgroundColoring,
}) => {

  return (
    <View
      style={[styles.container, { backgroundColor: innerBackgroundColoring }]}
    >
      <Text
        style={[
          styles.title,
          {
            color: innerTextColor,
          },
        ]}
      >
        Meet Your Coaches
      </Text>
      <Text style={[styles.healthScoreText, { color: innerTextColor }]}>
        Fitness Space Coaches
      </Text>
      <View style={styles.contents}>
        <Lists
          innerTextColor={innerTextColor}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '70%',
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    // bottom: '-60%',
    zIndex: 2,
    overflow: 'hidden',
    paddingHorizontal: 25
  },
  title: {
    marginTop: 25,
    fontSize: 19,
    fontFamily: 'PoppinsHeader',
  },
  healthScoreText: {
    fontFamily: 'Poppins',
    fontSize: 12,
    marginTop: 3,
  },
  contents: {
    // height: '70%',
    marginTop: 15,
  },
});

export default Content;
