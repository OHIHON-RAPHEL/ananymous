import { View, Text } from 'react-native';
// import Input from '../Input';
import Slide from '../Slide';

const QuestionEight = ({ counter,questionAnswers, setQuestionAnswers }) => {
  if (counter === 8)
    return (
      <View>
        {/* <Input questionAnswers={questionAnswers} setQuestionAnswers={setQuestionAnswers} /> */}
        <Slide />
      </View>
    );
  if (counter !== 8) return <></>;
};

export default QuestionEight;
