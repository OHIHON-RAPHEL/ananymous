import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
// import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';
// import { useNavigation } from '@react-navigation/native';

const WelcomeHeader = () => {
// const navigation = useNavigation()
const [userName, setUserName] = useState('')

useEffect(() => {
  const getUserData = async () => {
    const userDataText = await AsyncStorage.getItem('userData')
    console.log(userDataText)
    const userData = JSON.parse(userDataText)
    console.log(userData)
    console.log(userData.name)
    setUserName(userData.name)
  }
  getUserData()
},[])

  return (
    <View style={styles.container}>
      {
        userName && (
          <Text style={styles.title}>Welcome, {userName}</Text>
        )
      }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    paddingTop: 120,
    paddingLeft: 25,
    flexDirection: 'row',
    // gap:15,
  },
  title: {
    color: 'white',
    fontSize: 23,
    fontFamily: 'PoppinsHeader',
  },
});

export default WelcomeHeader;
