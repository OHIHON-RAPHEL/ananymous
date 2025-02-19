import { View, Text } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionTwo = ({ counter,questionAnswers, setQuestionAnswers }) => {
  if (counter === 2)
    return (
      <View>
        <Input questionAnswers={questionAnswers} setQuestionAnswers={setQuestionAnswers} />
        <Slide />
      </View>
    );
  if (counter !== 2) return <></>;
};

export default QuestionTwo;
