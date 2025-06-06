import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { StyleSheet , View , Text, Pressable, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState , useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

function HealthScoreMessage() {
    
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
    <>
    <View style={styles.container}>
    <View style={styles.container2}>
    <View style={styles.headerViewText}>
    {loading ?
     <ActivityIndicator color={'white'} size={'small'} />
    :
     (
    <Text style={[styles.text]}>
        Excellent Job {user.name} 🔥
    </Text>
     )
    }
  
    
    <Text style={{color: 'darkgrey'}}>
    your healthscore is 95
    </Text>
    </View>
    <Pressable>
    <FontAwesome name='share' color={'white'} size={24}  style={{textAlign:'center'}} />
        <Text style={[styles.text2, {justifyContent: 'center'}]}>
            share
        </Text>
    </Pressable>
    </View>
    </View>

    </>
  )
}

const styles = StyleSheet.create({
    container:{
        width:'100',
        height: '5%',
     //   backgroundColor: 'red'
    }

    ,
    text:{
        color: 'grey',
         fontFamily: 'PoppinsHeader',
         fontSize: 18,
         textAlign: 'center',
         fontWeight: 'medium',
         
    },
    container2:{
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingRight:20,
    //    backgroundColor: 'yellow'
    },
    text2:{
        fontFamily: 'PoppinsHeader',
        fontSize:16,
        color: 'orange'
    },
    button:{
        flexDirection:'col',
        padding:10,

    },
    headerViewText:{
        flexDirection: 'col',
        justifyContent: 'space-between'
    }
})
export default HealthScoreMessage;



