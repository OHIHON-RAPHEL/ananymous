import React, { useState } from "react";
import {View , StyleSheet , Text , ScrollView , Modal , Pressable, SafeAreaView} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import MeModal from "../../../components/Home/MeModal";
import Content from '../../../components/Home/MeModal/Content'
import EditProfileModal from "../../../components/Home/MeModal/EditProfileModal";
import ProfileComponent from "./ProfileComponent";
export default function Profile(){
    const navigation = useNavigation();
    const[isLight , setIsLight] = useState(false);
    const[editProfileModalShow , setEditProfileModalShow] = useState(false)
    let textColor = isLight ? "black" : "white";
    let textColor2 = isLight ? "black" : "#A6A6A6";
    let innerTextColor = isLight ? "white" : "black";
    let backgroundColoring = isLight ? "white" : "black";
    let innerBackgroundColoring = isLight ? "black" : "white";
    return(
        <>
        <SafeAreaView style={styles.container}>
        <View style={styles.container2}>
        <ProfileComponent/>
        </View>
        <View style={styles.container3}>  
      <Content
      innerTextColor={innerTextColor}
      textColor={textColor}
      backgroundColoring={backgroundColoring}
      editProfileModalShow={editProfileModalShow}
      setEditProfileModalShow={setEditProfileModalShow}
       />
       <EditProfileModal
        editProfileModalShow={editProfileModalShow}
        setEditProfileModalShow={setEditProfileModalShow} />
       
        </View>
     
        </SafeAreaView>
   
    </>
  );
};

const styles = StyleSheet.create({
    container:{
        flex:1 ,
        backgroundColor: 'black',
       flexDirection: 'column',
       color: 'white',
   
        
    },
    container2:{
        width: '100%',
     //   backgroundColor: '#333333',
        height:'23%',
        padding:2
    },
    container3:{
        width:'100%',
        height:'80%',
        backgroundColor: 'white',
        borderTopLeftRadius:40,
        borderTopRightRadius:40
    }
});