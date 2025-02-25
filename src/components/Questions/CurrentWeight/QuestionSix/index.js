import { View, Text } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionSix = ({ counter, questionAnswers, setQuestionAnswers }) => {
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
  if (counter !== 6) return <></>;
};

export default QuestionSix;
