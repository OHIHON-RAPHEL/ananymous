import { Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { AuthContext } from '../../../../utils/AuthContext';

const ScheduleScore = ({isCalendarModalVisible,setIsCalendarModalVisible}) => {
  const [healthDataDate, setHealthDataDate] = useState(null);
    const { user, getHealthScoreDay } = useContext(AuthContext);
  
    useEffect(() => {
      if (!user) return;
      (async () => {
        try {
          const res = await getHealthScoreDay(user._id);
          // res.currentUserHealthScore is your object
          setHealthDataDate(res.dayCount);
        } catch (err) {
          console.warn(err);
        }
      })();
    }, [user]);
    
  return (
    <View style={styles.container}>
      <View style={{ marginLeft: 8, marginTop: 5 }}>
        <Text style={{ fontSize: 22, fontWeight: 'bold' }}>30</Text>
        <Text style={{ fontSize: 12 }}>Day Plan</Text>
      </View>
      <Pressable onPress={() => setIsCalendarModalVisible(!isCalendarModalVisible)} android_ripple={styles.ripple} style={styles.arrowBox}>
        <Feather name='arrow-up-right' size={20} color='black' />
        {/* <FontAwesome6 name="location-arrow" size={16} color="black" /> */}
      </Pressable>
      <View style={styles.dayBox}>
        <Text style={{fontWeight: 'bold'}}>Day</Text>
        <Text style={{color: "#f2a412", fontWeight: 'bold', fontSize: 18}}>{healthDataDate}/30</Text>
      </View>
    </View>
  );
};

export default ScheduleScore;

const styles = StyleSheet.create({
  container: {
    width: '31%',
    height: 110,
    backgroundColor: 'white',
    borderRadius: 15,
    position: 'relative'
  },
  arrowBox: {
    width: 40,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#c4fddc",
    position: 'absolute',
    right: 0,
    top: 0,
    justifyContent: 'center',
    alignItems: 'center',
    borderLeftColor: 'black',
    borderLeftWidth: 6,
    borderBottomColor: 'black',
    borderBottomWidth: 6
  },
  dayBox: {
    width: '100%',
    height: '45%',
    backgroundColor: "#fdd384",
    position: 'absolute',
    bottom: 0,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center'
  },
  ripple: {
    color: 'grey',
    borderless: false,
  }
});
