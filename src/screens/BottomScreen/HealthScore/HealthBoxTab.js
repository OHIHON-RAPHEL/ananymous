import React from 'react';
import {View , Text , StyleSheet , ImageBackground} from 'react-native'

function HealthBoxTab({img , word}) {
  return (
    <>
    <ImageBackground source={img} style={[styles.Tab]} blurRadius={10} borderRadius={10}>
    <Text style={styles.txt}>
    {word} 
    </Text>
    <Text style={styles.txtUpdate}>
        updates
    </Text>
    </ImageBackground>
    </>
  )
}

const styles = StyleSheet.create({
    Tab:{
        height:50,
        width:60,
        resizeMode: 'cover',
        
    },
    txt:{
      fontFamily: 'PoppinsHeader',
      fontWeight: 'bold',
      textAlign: 'center',
      color: 'white',
      fontSize:12
    },
    txtUpdate:{
        color: 'lightgrey',
        fontFamily: 'PoppinsHeader',
        fontWeight:'bold',
        fontSize:10,
        textAlign:'center'
    }

})

export default HealthBoxTab