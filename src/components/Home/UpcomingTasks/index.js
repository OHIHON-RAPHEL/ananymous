import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const UpcomingTasks = ({textColor}) => {
  return (
    <View style={styles.container}>
        <Text style={{color: textColor,fontSize: 16}}>Upcoming: <Text style={{ color: '#f2a412' }}>Coffee Break</Text> @ 10am ⏰</Text>
    </View>
  )
}

export default UpcomingTasks

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20
    }
})