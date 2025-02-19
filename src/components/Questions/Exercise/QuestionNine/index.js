import { View, Text } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionNine = ({ counter,questionAnswers, setQuestionAnswers }) => {
  if (counter === 9)
    return (
      <View>
        <Input questionAnswers={questionAnswers} setQuestionAnswers={setQuestionAnswers} />
        <Slide />
      </View>
    );
  if (counter !== 9) return <></>;
};

export default QuestionNine;
