import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import { useState, useEffect } from 'react';
import NextButton from '../components/Questions/NextButton';
import FinishedButton from '../components/Questions/FinishedButton';
import QuestionOne from '../components/Questions/Occupation/QuestionOne';
import QuestionTwo from '../components/Questions/Religion/QuestionTwo';
import QuestionThree from '../components/Questions/Age/QuestionThree';
import QuestionFour from '../components/Questions/WeightLoseAmount/QuestionFour';
import QuestionFive from '../components/Questions/WeightLossLocation/QuestionFive';
import QuestionSix from '../components/Questions/CurrentWeight/QuestionSix';
import QuestionEight from '../components/Questions/HealthIssues/QuestionEight';
import QuestionSevem from '../components/Questions/FavoriteMeals/QuestionSeven';
import QuestionNine from '../components/Questions/Exercise/QuestionNine';
import QuestionTen from '../components/Questions/Water/QuestionTen';
import { Platform } from 'react-native';
import { BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import BackButton from '../components/Questions/BackButton';

const QuestionScreen = ({ setIsSignUp, currentInput }) => {
  let [counter, setCounter] = useState(1);
  const [questionAnswers, setQuestionAnswers] = useState({
    occupation: '',
    religion: '',
    age: { DD: '', MM: '', YYYY: '' },
    loseKG: '',
    currentKG: '',
    weightLossLocation: [],
    healthIssues: [],
    favoriteMeals: [],
    exerciseAmount: '',
    waterAmount: '',
  });
  // console.log(questionAnswers);

  useFocusEffect(() => {
    const handleBackPress = () => {
      // Prevent going back
      return true;
    };

    BackHandler.addEventListener('hardwareBackPress', handleBackPress);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
    };
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View style={styles.internalContainer}>
            <QuestionOne
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
            <QuestionTwo
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
            <QuestionThree
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
            <QuestionFour
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
            <QuestionFive
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
            <QuestionSix
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
            <QuestionSevem
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
            {/* REMEMBER TO DOWNLOAD AND CHANGE IMAGES FOR 5,8 */}
            <QuestionEight
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
            <QuestionNine
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
            <QuestionTen
              counter={counter}
              questionAnswers={questionAnswers}
              setQuestionAnswers={setQuestionAnswers}
            />
          </View>
          <View style={styles.buttonsContainer}>
            {
              counter>1 && (<BackButton setCounter={setCounter} counter={counter} />)
            }
            {counter === 10 ? (
              <FinishedButton
                setIsSignUp={setIsSignUp}
                currentInput={currentInput}
              />
            ) : (
              <NextButton setCounter={setCounter} counter={counter} />
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    height: '100%',
    paddingTop: 20,
  },
  internalContainer: {
    // backgroundColor: 'red',
    height: '85%',
  },
  buttonsContainer: {
    display: "flex",
    flexDirection: "row",
    marginRight: 3,
    marginLeft: 10,
    justifyContent: "space-between",
  }
});

export default QuestionScreen;
