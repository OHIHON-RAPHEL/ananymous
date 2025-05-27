import { StyleSheet, Text, View, BackHandler, FlatList, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const tasks = [
  {
    id: '1',
    title: 'Early Morning Water',
    time: '5 AM',
  },
  {
    id: '2',
    title: 'Workout',
    time: '6 AM',
  },
  {
    id: '3',
    title: 'Coffee Break',
    time: '10 AM',
  },
  {
    id: '4',
    title: 'First Meal',
    time: '12 PM',
  },
  {
    id: '5',
    title: 'Second Meal',
    time: '7 PM',
  },
  {
    id: '6',
    title: 'Weight Loss Drink',
    time: '8 PM',
  },
];

// Helper function to check if the task time has passed today
function hasTimePassed(timeString) {
  // timeString like '5 AM', '10 PM', etc.
  const [hourStr, ampm] = timeString.split(' ');
  let hour = parseInt(hourStr, 10);

  // Convert to 24-hour format for comparison
  if (ampm.toUpperCase() === 'PM' && hour < 12) {
    hour += 12;
  } else if (ampm.toUpperCase() === 'AM' && hour === 12) {
    hour = 0; // 12 AM is 0 hours
  }

  const now = new Date();
  const currentHour = now.getHours();

  return currentHour >= hour;
}

function TaskItem({ title, time , innerTextColor}) {
  const [isChecked, setIsChecked] = useState(false);

  const isTimePassed = hasTimePassed(time);

  // If time has passed: card is orange (#F2A412), icon is mint (#C6F8D5)
  // Otherwise: card is white (#fff), icon is orange (#F2A412)
  const backgroundColor = isTimePassed ? '#F2A412' : '#fff';
  const iconColor = isTimePassed ? '#C6F8D5' : '#F2A412';

  return (
    <View style={[styles.taskItem, { backgroundColor }]}>
      {isTimePassed ? (
        <Pressable
          style={[styles.iconBox, { backgroundColor: iconColor }]}
          onPress={() => setIsChecked(!isChecked)}
        >
          {isChecked && (
            <FontAwesome name='check' size={16} color='black' />
          )}
        </Pressable>
      ) : (
        // If time hasn’t passed, just show a non-clickable icon box
        <View style={[styles.iconBox, { backgroundColor: iconColor }]} />
      )}

      <Text style={[styles.taskTitle, {fontFamily: 'PoppinsHeader', color: innerTextColor}]}>{title}</Text>
      <Text style={[styles.taskTime, {fontFamily: 'PoppinsHeader', color: innerTextColor}]}>{time}</Text>
    </View>
  );
}

const TodayTasksScreen = ({ setTodaysTaskShow, textColor, innerTextColor , todaysTaskShow}) => {
  useEffect(() => {
    const backAction = () => {
      // this was true
      
      /*setTodaysTaskShow(true);
     return false; // Prevents default back action
     */
    if(todaysTaskShow){
      setTodaysTaskShow(false)
      
      return true
    }
    
    return false
     
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );
    
   BackHandler.addEventListener('hardwareBackPress' , backAction)

    return () => backHandler.remove()
  }, [setTodaysTaskShow , todaysTaskShow]);
  return (
    <View style={styles.container}>
      <Text
        style={{ color: textColor, fontSize: 20, fontFamily: 'PoppinsHeader' }}
      >
        Today's Tasks
      </Text>
      <View style={styles.tasksContainer}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskItem innerTextColor={innerTextColor} {...item} />}
        contentContainerStyle={styles.listContent}
      />
      </View>
    </View>
  );
};

export default TodayTasksScreen;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 25,
    flex: 1
  },
  tasksContainer: {
    paddingVertical: 20,
    flex: 1,
    backgroundColor: '#000', 
  },
  listContent: {
    paddingHorizontal: 0,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    paddingVertical: 25,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  iconBox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  taskTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
});
