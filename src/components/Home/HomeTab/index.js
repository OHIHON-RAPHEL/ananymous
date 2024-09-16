import { View, Text, StyleSheet, Pressable, Image } from 'react-native';

const HomeTab = ({
  innerTextColor,
  innerBackgroundColoring,
  src,
  isLight,
  title,
  redirectTo,

  setIsHealthScoreModalVisible,
  isHealthScoreModalVisible,
  setIsCommunityModalVisible,
  isCommunityModalVisible,
}) => {
  return (
    <Pressable
      style={[
        styles.tabContainer,
        { backgroundColor: innerBackgroundColoring },
      ]}
      android_ripple={(styles.ripple, { color: isLight ? '#c7bfc7' : 'black' })}
      onPress={() => {
        if (redirectTo === 'HealthScore')
          setIsHealthScoreModalVisible(!isHealthScoreModalVisible);
        if (redirectTo === 'Community')
          setIsCommunityModalVisible(!isCommunityModalVisible);
        console.log(redirectTo);
      }}
    >
      <Image style={styles.image} source={src} />
      <Text style={[styles.tabTitle, { color: innerTextColor }]}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    // backgroundColor: 'white',
    flexDirection: 'column',
    height: 170,
    width: '46%',
    borderRadius: 15,
    overflow: 'hidden',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 70,
    // position: 'absolute',
    // left: 55,
    marginTop: 35,
  },
  tabTitle: {
    // color: 'black',
    // textAlign: 'center',
    fontFamily: 'PoppinsHeader',
    fontSize: 10.8,
    marginBottom: 20,
  },
  ripple: {
    color: 'black',
    borderless: false,
  },
});

export default HomeTab;
