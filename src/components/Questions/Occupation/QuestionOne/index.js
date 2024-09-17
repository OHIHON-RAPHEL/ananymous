import { View, Text } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionOne = ({ counter, questionAnswers, setQuestionAnswers }) => {
  if (counter === 1)
    return (
      <View>
        <Input
          questionAnswers={questionAnswers}
          setQuestionAnswers={setQuestionAnswers}
        />
        <Slide counter={counter} />
      </View>
    );
  if (counter !== 1) return <></>;
};

export default QuestionOne;
