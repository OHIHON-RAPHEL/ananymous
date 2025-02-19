import { View, Text } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionFive = ({ counter,questionAnswers, setQuestionAnswers }) => {
  if (counter === 5)
    return (
      <View>
        <Input questionAnswers={questionAnswers} setQuestionAnswers={setQuestionAnswers} />
        <Slide />
      </View>
    );
  if (counter !== 5) return <></>;
};

export default QuestionFive;
