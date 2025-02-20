import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Keyboard,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import MealTab from '../MealTabs';

const Input = ({ questionAnswers, setQuestionAnswers }) => {
  const [event, setEvent] = useState('');
  const [dropdownVisible, setDropdownVisible] = useState(false);

  // Predefined meal options for the selectbox.
  const mealOptions = [
    'Yam',
    'Rice',
    'Beans',
    'Egusi',
    'Fufu',
    'Pounded Yam',
    'Amala',
    'Jollof Rice',
    'Spaghetti',
  ];

  // Filter options based on the text input.
  const suggestions = mealOptions.filter((meal) =>
    meal.toLowerCase().includes(event.toLowerCase())
  );

  const selectMeal = (meal) => {
    if (meal === '' || questionAnswers.favoriteMeals.length >= 5) {
      setDropdownVisible(false);
      return;
    }
    const newMeal = meal.trim().toLowerCase();
    // Avoid duplicates.
    if (questionAnswers.favoriteMeals.includes(newMeal)) {
      setDropdownVisible(false);
      return;
    }
    setQuestionAnswers((prev) => ({
      ...prev,
      favoriteMeals: [...prev.favoriteMeals, newMeal],
    }));
    setEvent('');
    setDropdownVisible(false);
    Keyboard.dismiss();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.container}>
        <Text style={styles.title}>
          If you are to select your 5 favorite foods, what would they be?
        </Text>
        <View style={styles.mealsInputAndOutput}>
          <View style={{ flexDirection: 'row', position: 'relative' }}>
            <TextInput
              placeholder="eg. Yam"
              style={styles.inputBox}
              value={event}
              onFocus={() => setDropdownVisible(true)}
              onChangeText={(text) => {
                setEvent(text);
                setDropdownVisible(true);
              }}
            />
            <Pressable style={styles.rightArrow} onPress={() => selectMeal(event)}>
              <FontAwesome name="arrow-right" size={20} color={'black'} />
            </Pressable>
          </View>
          {dropdownVisible && (
            <View style={styles.dropdown}>
              <ScrollView>
                {suggestions.map((meal, index) => (
                  <Pressable
                    key={index}
                    onPress={() => selectMeal(meal)}
                    style={styles.dropdownItem}
                  >
                    <Text style={styles.dropdownItemText}>{meal}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )}
          <View style={styles.mealTabsContainer}>
            {questionAnswers.favoriteMeals.map((meal, index) => (
              <MealTab
                meal={meal}
                index={index}
                key={index}
                setQuestionAnswers={setQuestionAnswers}
                questionAnswers={questionAnswers}
              />
            ))}
          </View>
          <Text style={styles.reason}>
            <Text style={{ fontFamily: 'PoppinsHeader' }}>Why do we ask? </Text>
            We will try to include as many of your favorite meals as possible into your meal plan.
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '97%',
    paddingTop: 10,
  },
  title: {
    fontFamily: 'PoppinsHeader',
    fontSize: 16,
    color: 'white',
    marginLeft: 30,
    marginRight: 10,
    marginBottom: 25,
  },
  inputBox: {
    backgroundColor: 'white',
    width: '80%',
    height: 50,
    paddingLeft: 20,
    paddingRight: 50,
    marginLeft: '7%',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    fontSize: 15,
    fontFamily: 'Poppins',
  },
  rightArrow: {
    backgroundColor: 'white',
    height: '100%',
    position: 'absolute',
    right: 20,
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderTopRightRadius: 10,
    justifyContent: 'center',
    borderBottomRightRadius: 10,
  },
  dropdown: {
    position: 'absolute',
    top: 55, // Adjust as needed to position below the TextInput
    left: '7%',
    width: '80%',
    maxHeight: 200, // Limits height; becomes scrollable if too many options
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 5,
    elevation: 5,
    zIndex: 1000,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  dropdownItemText: {
    fontFamily: 'Poppins',
    fontSize: 15,
    color: 'black',
  },
  mealTabsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: 30,
    marginRight: 30,
    marginTop: 25,
    overflow: 'hidden',
    gap: 10,
  },
  reason: {
    color: '#A6A6A6',
    fontSize: 14,
    fontFamily: 'Poppins',
    marginHorizontal: 30,
    marginTop: 20,
  },
});

export default Input;
