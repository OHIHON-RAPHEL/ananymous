import React, { useState } from "react";
import {View , StyleSheet , Text , ScrollView , Modal , Pressable} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import MeModal from "../../../components/Home/MeModal";
import Content from '../../../components/Home/MeModal/Content'
import EditProfileModal from "../../../components/Home/MeModal/EditProfileModal";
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
        <ScrollView style={styles.container}>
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
        </ScrollView>
   
    </>
  );
};

const styles = StyleSheet.create({
    container:{
        flex:1 ,
        backgroundColor: 'white'
    }
});