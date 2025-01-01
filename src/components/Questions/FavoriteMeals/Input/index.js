// import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Keyboard,
  Pressable,
  FlatList,
  ScrollView,
  KeyboardAvoidingView,
  SafeAreaView,
} from 'react-native';
import MealTab from '../MealTabs';
import { Platform } from 'react-native';

const Input = ({ questionAnswers, setQuestionAnswers }) => {
  const [event, setEvent] = useState('');

  const returnAction = () => {
    if (event === '' || questionAnswers.favoriteMeals.length === 7) {
      setEvent('');
      Keyboard.dismiss();
      return;
    }

    setQuestionAnswers((prev) => {
      const newEvent = event.trim().toLowerCase();

      if (questionAnswers?.favoriteMeals.includes(newEvent))
        return {
          ...prev,
          favoriteMeals: [...questionAnswers.favoriteMeals],
        };

      return {
        ...prev,
        favoriteMeals: [...questionAnswers.favoriteMeals, newEvent],
      };
    });
    setEvent('');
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
          {/* <View style={styles.inputContainer}>
            <TextInput
              placeholder='eg. Yam'
              style={styles.inputBox}
              value={event}
              onChangeText={(e) => {
                setEvent(e);
              }}
              onSubmitEditing={returnAction}
            />
            <Pressable style={styles.rightArrow} onPress={returnAction}>
              <FontAwesome name='arrow-right' size={22} />
            </Pressable>
          </View> */}
          <View style={{flexDirection: 'row'}}>
            <TextInput
              placeholder='eg. Yam'
              style={styles.inputBox}
              value={event}
              onChangeText={(e) => {
                setEvent(e);
              }}
              onSubmitEditing={returnAction}
            />
            <Pressable
              style={[
                {
                  backgroundColor: 'white',
                  height: '100%',
                  position: 'absolute',
                  right: 0,
                  paddingVertical: 13,
                  paddingHorizontal: 16,
                  borderTopRightRadius: 10,
                  justifyContent: 'center',
                  borderBottomRightRadius: 10,
                }
              ]}
              onPress={returnAction}
            >
              <FontAwesome
                name="arrow-right"
                size={20}
                color={'black'}
              />
            </Pressable>
          </View>
          <View style={[styles.mealTabsContainer]}>
            {questionAnswers.favoriteMeals.map((meal, index) => {
              return (
                <MealTab
                  meal={meal}
                  index={index}
                  key={index}
                  setQuestionAnswers={setQuestionAnswers}
                  questionAnswers={questionAnswers}
                />
              );
            })}
            {/* <FlatList
            // horizontal 
            contentContainerStyle={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 10,
            }}
            data={questionAnswers.favoriteMeals}
            renderItem={({ item, index }) => (
              <MealTab meal={item} index={index} />
            )}
          /> */}
          </View>
          <Text style={styles.reason}>
            <Text style={{ fontFamily: 'PoppinsHeader' }}>Why do we ask? </Text>
            We will try to include as many of your favorite meals as possible
            into your meal plan.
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
  inputContainer: {
    flexDirection: 'row',
  },
  inputBox: {
    backgroundColor: 'white',
    width: '100%',
    height: 50,
    paddingLeft: 20,
    paddingRight: 50,
    marginLeft: '7%',
    // borderRadius: 10,
    borderTopRightRadius: 0,
    borderBottomEndRadius: 0,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    fontSize: 15,
    fontFamily: 'Poppins',
    boxSizing: 'border-box',
  },
  rightArrow: {
    // paddingRight: 10,
    paddingLeft: 10,
    paddingTop: 18,
    paddingRight: 15,
    borderTopRightRadius: 10,
    borderBottomEndRadius: 10,
    backgroundColor: 'white',
  },
  mealTabsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: 30,
    marginRight: 30,
    marginTop: 25,
    // marginBottom: 40,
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
