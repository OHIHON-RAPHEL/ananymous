import { View, Text } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionTen = ({ questionAnswers,counter, setQuestionAnswers }) => {
  if (counter === 10)
    return (
      <View>
        <Input questionAnswers={questionAnswers} setQuestionAnswers={setQuestionAnswers} />
        <Slide />
      </View>
    );
  if (counter !== 10) return <></>;
};

export default QuestionTen;
