// import { faTimes } from '@fortawesome/free-solid-svg-icons';
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { View, Text, StyleSheet, Pressable } from 'react-native';

const MealTab = ({ meal, setQuestionAnswers, questionAnswers }) => {
  const deleteMeal = () => {
    setQuestionAnswers(prev => {
      const oldData = [...questionAnswers.favoriteMeals];
      function arrayRemove(arr, value) {
        return arr.filter(function (meal) {
          return meal != value;
        });
      }

      let result = arrayRemove(oldData, meal);
      console.log(result);
      return {
        ...prev,
        favoriteMeals: [...result],
      };
    });
  };

  return (
    <View style={styles.container}>
      <Text
        style={{
          color: 'black',
          fontSize: 10,
          fontFamily: 'PoppinsHeader',
          textTransform: 'capitalize',
        }}
      >
        {meal}
      </Text>
      <Pressable onPress={deleteMeal}>
        {/* <FontAwesomeIcon icon={faTimes} size={20} /> */}
        <FontAwesome name="times" size={20}/>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#f2a412',
    gap: 8,
    borderRadius: 30,
    paddingVertical: 12,
    justifyContent: 'space-between',
    alignItems:'center',
    paddingLeft: 30,
    paddingRight: 15,
    minWidth: '20%',
    maxWidth: '98%',
    overflow: 'hidden',
  },
});

export default MealTab;
