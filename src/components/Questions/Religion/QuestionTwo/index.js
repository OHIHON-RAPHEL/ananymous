import { View, Text } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionTwo = ({ counter, setQuestionAnswers }) => {
  if (counter === 2)
    return (
      <View>
        <Input setQuestionAnswers={setQuestionAnswers} />
        <Slide />
      </View>
    );
  if (counter !== 2) return <></>;
};

export default QuestionTwo;
