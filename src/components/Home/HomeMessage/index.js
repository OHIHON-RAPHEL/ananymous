import {
  ActivityIndicator,
  LayoutAnimation,
  Pressable,
  StyleSheet,
  UIManager,
} from 'react-native';
import { View, Text, Image } from 'react-native';
import light from '../../../../assets/images/light.png';
import dark from '../../../../assets/images/dark.png';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { Platform } from "react-native"
import { ScrollView } from 'react-native-gesture-handler';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const HomeMessage = ({
  textColor,
  textColor2,
  setIsLight,
  isLight,
  message,
}) => {

  const [user, setUser] = useState("")
  const[loading , setLoading] = useState(true)
  useEffect(() => {
    const getLocalStorageItem = async () => {
      setLoading(true)
      try{
      let token = await AsyncStorage.getItem('user')
      const decoded = jwtDecode(token);
      setUser(decoded)
      setLoading(false)
     
      }catch(e){
        setLoading(true)
      }
    }
    getLocalStorageItem()
    
    console.log(loading)
  },[])
  return (

    <View style={styles.container}>
   
      <View style={styles.titleSection}>
      { loading ? <ActivityIndicator size={'small'} color={'#eee'} /> : (
        <Text style={[styles.headerTitle, { color: textColor }]}>
         { user && `Hello ${user.name}`}
        </Text>
      )
      }
        <Pressable
          onPress={() => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);

            setIsLight(!isLight);
          }}
        >
          <Image source={isLight ? dark : light} />
        </Pressable>
      </View>
      <Text style={[styles.message, { color: textColor2 }]}>{message}</Text>
 
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop:30,
    paddingRight: 20,
  },
  titleSection: {
    flexDirection: 'row',
    gap: 15,
    alignItems: "center",
    justifyContent: 'space-between',
    marginLeft: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: 'PoppinsHeader',
  },
  message: {
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 8,
    marginHorizontal: 20,
  },
});

export default HomeMessage;
