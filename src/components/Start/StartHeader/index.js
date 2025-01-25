import { View, Text, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';

const StartHeader = ({ index }) => {
  const [isSliding, setIsSliding] = useState(false);
  
  useEffect(() => {
    if (index === 0) setIsSliding(false);
    if (index === 1) setIsSliding(true);
  }, [index, setIsSliding]);


  return (
    <View style={styles.container}>
      <View style={styles.outerSlide}>
        <View style={[styles.innerSlide, isSliding ? styles.slide : '']}></View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    // marginVertical: 20,5555555555555555555555
    paddingTop: 20,
    width: '100%',
    display: 'flex',
    alignItems: 'center'
  },
  outerSlide: {
    backgroundColor: '#D9D9D9',
    height: 15,
    width: 70,
    borderRadius: 50,
  },
  slide: {
    marginLeft: '30%',
  },
  innerSlide: {
    backgroundColor: 'black',
    height: 15,
    width: '70%',
    borderRadius: 50,
  },
});

export default StartHeader;
