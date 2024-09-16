import { View, Text,StyleSheet } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionSevem = ({ counter, questionAnswers, setQuestionAnswers }) => {
  if (counter === 7)
    return (
      <View>
        <Input
          questionAnswers={questionAnswers}
          setQuestionAnswers={setQuestionAnswers}
        />
       
        <Slide counter={counter} />
      </View>
    );
  if (counter !== 7) return <></>;
};

export default QuestionSevem;
