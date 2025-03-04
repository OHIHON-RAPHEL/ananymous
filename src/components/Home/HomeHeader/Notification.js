import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

const Notification = ({textColor}) => {
  return (
    <View style={styles.container}>
        <FontAwesome5 name="bell" size={22} color={textColor} />
        <View style={styles.iconBadge}>
            <Text style={{fontSize: 10,textAlign: 'center', color: 'white'}}>3</Text>
        </View>
    </View>
  )
}

export default Notification

const styles = StyleSheet.create({
    container: {
        position: 'relative'
    },
    iconBadge: {
        width: 17,
        height: 17,
        borderRadius: 50,
        backgroundColor: '#f2a412',
        position: 'absolute',
        top: -5,
        left: -3,
        justifyContent: 'center',
        alignItems: 'center',
      }
})