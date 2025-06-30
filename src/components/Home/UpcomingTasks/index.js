import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Helper to convert "5 AM" | "12 PM" etc. into 24-hour number
function parseHour(timeString) {
  const [hourStr, ampm] = timeString.split(' ');
  let hour = parseInt(hourStr, 10);
  if (ampm.toUpperCase() === 'PM' && hour < 12) hour += 12;
  if (ampm.toUpperCase() === 'AM' && hour === 12) hour = 0;
  return hour;
}

const UpcomingTasks = ({ textColor }) => {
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
  // Compute next task whenever `tasks` or the hour changes
  const next = useMemo(() => {
    const nowH = new Date().getHours();

    // Map each task to { ...task, hour24 }
    const with24 = tasks.map(t => ({
      ...t,
      hour24: parseHour(t.time),
    }));

    // Find the first task whose hour24 is strictly > nowH
    const upcoming = with24.find(t => t.hour24 > nowH);

    // Fallback: if none left, you could choose to show the first of tomorrow:
    return upcoming || null;
  }, [tasks]);

  if (!next) {
    return (
      <View style={styles.container}>
        <Text style={[styles.text, { color: textColor }]}>
          No more tasks today 🎉
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.text, { color: textColor }]}>
        Upcoming:{' '}
        <Text style={styles.highlight}>
          {next.title}
        </Text>{' '}
        @ {next.time} ⏰
      </Text>
    </View>
  );
};

export default UpcomingTasks;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  text: {
    fontSize: 16,
  },
  highlight: {
    color: '#f2a412',
  },
});
