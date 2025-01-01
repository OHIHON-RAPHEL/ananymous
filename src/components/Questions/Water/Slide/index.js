import { View, Text, StyleSheet } from 'react-native';

const Slide = () => {
  return (
    <View style={styles.container}>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
      <View style={[styles.tabs, { backgroundColor: 'white' }]}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '3%',
    flexDirection: 'row',
    width: '100%',
    gap: 7,
    marginLeft: 11,
  },
  tabs: {
    backgroundColor: '#a6a6a6',
    width: '8%',
    height: 4,
    marginTop: 5,
  },
});

export default Slide;
