import {
  StyleSheet,
  Text,
  View,
  BackHandler,
  FlatList,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import AntDesign from '@expo/vector-icons/AntDesign';
import { AuthContext } from '../../../../utils/AuthContext';
import Toast from 'react-native-toast-message';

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

function TaskItem({
  title,
  time,
  task,
  initiallyChecked = false,  // new prop
}) {
  const [isChecked, setIsChecked] = useState(initiallyChecked);
  const { user, updateTask } = useContext(AuthContext);

  // If the parent ever re-renders with a different initiallyChecked,
  // you could also reset here:
  useEffect(() => {
    setIsChecked(initiallyChecked);
  }, [initiallyChecked]);

  const handlePress = async () => {
    if (!hasTimePassed(time) || isChecked) return;

    setIsChecked(true);
    try {
      const result = await updateTask({ task, id: user._id });
      Toast.show({ type: 'success', text1: result.message });
    } catch (err) {
      console.warn(err);
    }
  };

  const backgroundColor = hasTimePassed(time) ? '#F2A412' : '#fff';
  const iconColor       = hasTimePassed(time) ? '#C6F8D5' : '#F2A412';

  return (
    <View style={[styles.taskItem, { backgroundColor }]}>
      <Pressable
        style={[styles.iconBox, { backgroundColor: iconColor }]}
        onPress={handlePress}
      >
        {isChecked && <FontAwesome name="check" size={16} color="black" />}
      </Pressable>
      <Text style={[styles.taskTitle, { color: 'black' }]}>{title}</Text>
      <Text style={[styles.taskTime, { color: 'black' }]}>{time}</Text>
    </View>
  );
}

const TodayTasksScreen = () => {
  const navigation = useNavigation();
  const [healthData, setHealthData] = useState(null);
  const { user, getHealthScore } = useContext(AuthContext);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const res = await getHealthScore(user._id);
        // res.currentUserHealthScore is your object
        setHealthData(res.currentUserHealthScore);
      } catch (err) {
        console.warn(err);
      }
    })();
  }, [user]);

  const tasks = [
    {
      id: '1',
      title: 'Early Morning Water',
      time: '5 AM',
      task: 'morningWater',
    },
    {
      id: '2',
      title: 'Coffee Break',
      time: '10 AM',
      task: 'coffeeBreak',
    },
    {
      id: '3',
      title: 'First Meal',
      time: '12 PM',
      task: 'firstMeal',
    },
    {
      id: '4',
      title: 'Snacks',
      time: '3 PM',
      task: 'snack',
    },
    {
      id: '5',
      title: 'Second Meal',
      time: '7 PM',
      task: 'secondMeal',
    },
    {
      id: '6',
      title: 'Weight Loss Drink',
      time: '8 PM',
      task: 'weightloss',
    },
  ];
  
  if (!healthData) return null;

  // useEffect(() => {
  //   const backAction = () => {
  //     navigation.navigate('Home');
  //     return true; // Prevents default back action
  //   };

  //   const backHandler = BackHandler.addEventListener(
  //     'hardwareBackPress',
  //     backAction
  //   );

  //   return () => backHandler.remove();
  // }, []);
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.mainTasksContainer}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: 'white',
              fontSize: 20,
              fontFamily: 'PoppinsHeader',
            }}
          >
            Today's Tasks
          </Text>
          <Pressable
            android_ripple={styles.ripple}
            onPress={() => navigation.navigate('Home')}
          >
            <AntDesign name='closecircle' size={24} color='white' />
          </Pressable>
        </View>
        <View style={styles.tasksContainer}>
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              // derive the point field, e.g. "morningWaterPoint"
              const pointField = `${item.task}Point`;
              const checked = (healthData[pointField] || 0) > 0;

              return <TaskItem {...item} initiallyChecked={checked} />;
            }}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default TodayTasksScreen;

const styles = StyleSheet.create({
  container: {
    // marginHorizontal: 20,
    // marginTop: 25,
    height: '100%',
    backgroundColor: 'black',
  },
  mainTasksContainer: {
    paddingVertical: 30,
    marginHorizontal: 20,
    flex: 1,
    backgroundColor: '#000',
  },
  tasksContainer: {
    // paddingVertical: 30,
    // marginHorizontal: 20,
    marginTop: 20,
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
  ripple: {
    color: 'white',
    borderless: false,
  },
});
