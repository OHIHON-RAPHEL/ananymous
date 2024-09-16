import { View, Text } from 'react-native';
import Input from '../Input';
import Slide from '../Slide';

const QuestionThree = ({ counter, questionAnswers, setQuestionAnswers }) => {
  if (counter === 3)
    return (
      <View>
        <Input
          questionAnswers={questionAnswers}
          setQuestionAnswers={setQuestionAnswers}
        />
        <Slide counter={counter} />
      </View>
    );
  if (counter !== 3) return <></>;
};

export default QuestionThree;
