import React , {useState , useEffect} from 'react'; 
import { View , SafeAreaView , StyleSheet , Image , Text} from 'react-native';
import Person from '../../../../assets/images/NutritionistChinaza.jpg';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import { ActivityIndicator } from 'react-native';

function ProfileAvatar() {

    const[user , setUser] = useState('')
    const[loading , setLoading] = useState(true)

   
    useEffect(()=>{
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

    },[])
  return (
    <>
    <SafeAreaView style={styles.container}>
    <View style={styles.container2}>
    <Image source={Person} style={styles.avatar} />
    <View>
    { loading ? <ActivityIndicator color={'white'} /> : (
        <>
    <Text style={styles.text1}> Hello {user.name} </Text>
    <Text style={{color: 'gold'}}> {user.email} </Text>
    </>
    )
    }
    </View>
    </View>
    
    </SafeAreaView>
    
    </>
  )
}

const styles = StyleSheet.create({
    container:{
        height: '100%',
     //   width:'50%',
       backgroundColor: 'transparent',
    gap:2,
    },
    container2:{
        flexDirection: 'row'
    },
    avatar:{
        height: 50,
        width:50,
        borderRadius:30,
    },
    text1:{
        fontWeight:'500',
        color: 'white',
        fontSize:24
    }
  
})

export default ProfileAvatar