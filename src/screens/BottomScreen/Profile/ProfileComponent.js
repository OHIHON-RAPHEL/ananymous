import React , {useState} from 'react';
import { StyleSheet , View , Text, Pressable , Image , LayoutAnimation} from 'react-native';
import ProfileAvatar from './ProfileAvatar';
import Notification from '../../../components/Home/HomeHeader/Notification';
import dark from '../../../../assets/images/dark.png';
import Light from '../../../../assets/images/light.png'


function ProfileComponent() {

    const Word = 'manage your health plans , payment , subscriptions , and update personal info';
    const[isLight , setIsLight] = useState(false)
  return (
    <>
    <View style={styles.container}>
    <View style={styles.container2}>
    <ProfileAvatar />
    <Pressable
          onPress={() => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);

            setIsLight(!isLight);
          }}
        >
          <Image source={isLight ? dark : Light} />
        </Pressable>
    <Notification textColor={'white'} />
    </View>
    <View style={styles.container3}>
    <Text style={{color: 'gray' , fontWeight:'bold' , textAlign: 'center'}}>
    {Word}
    </Text>
    </View>
    </View>
    </>
  )
}

const styles = StyleSheet.create({
    container:{
        height:'100%',
        width:'100%',
        backgroundColor: 'transparent',

     
    },
    container2:{
       // height:'70%',
    
        flexDirection:'row',
      //  width:'100%',
      //  backgroundColor: 'yellow',
        padding:10,
        justifyContent: 'space-between'
    },
    container3:{
        justifyContent:'center',
        width: '100%',
        padding:10,
      //  backgroundColor: 'red',
        height:'40%'
    }
})

export default ProfileComponent