import { View, Text } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionFour = ({ counter, questionAnswers, setQuestionAnswers }) => {
  if (counter === 4)
    return (
      <View>
        <Input
          questionAnswers={questionAnswers}
          setQuestionAnswers={setQuestionAnswers}
        />
        <Slide counter={counter} />
      </View>
    );
  if (counter !== 4) return <></>;
};

export default QuestionFour;
