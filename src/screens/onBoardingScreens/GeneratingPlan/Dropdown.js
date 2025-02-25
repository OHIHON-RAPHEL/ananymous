import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React, { Component, useEffect, useState } from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Dropdown = () => {
  const [questionsData, setQuestionsData] = useState({});
  const loadQuestionAnswers = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('questionAnswers');
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.error('Error loading data:', e);
    }
  };

  const issueLabels = {
    stomachulcer: 'Stomach Ulcer',
    highbloodpressure: 'High Blood Pressure',
    highbloodsugar: 'High Blood Sugar',
  };

  useEffect(() => {
    const fetchData = async () => {
      const savedData = await loadQuestionAnswers();
      if (savedData) {
        setQuestionsData(savedData);
      }
    };
    fetchData();
  }, []);
  console.log(questionsData)
  return (
    <View style={[styles.container]}>
      <View style={styles.clickable}>
        <Text style={[styles.dropDownTitle]}>Goal:</Text>
        <Text>Lose {questionsData?.loseKG}kg</Text>
        <View>
          <FontAwesome name='check' size={20} color='green' />
        </View>
      </View>
      <View style={styles.clickable}>
        <Text style={[styles.dropDownTitle]}>Health condition:</Text>
        <ScrollView
          horizontal={true}
          contentContainerStyle={styles.issuesContent}
          showsHorizontalScrollIndicator={true}
          style={styles.issuesContainer}
        >
          {questionsData?.healthIssues?.map((issue, index) => (
            <Text key={index}>
              {issueLabels[issue.trim().toLowerCase()] || issue.trim()},{' '}
            </Text>
          ))}
          {/* <Text>{questionsData?.healthIssues}</Text> */}
        </ScrollView>
        <View>
          <FontAwesome name='check' size={20} color='green' />
        </View>
      </View>
      <View style={styles.clickable}>
        <Text style={[styles.dropDownTitle]}>Current weight:</Text>
        <Text>{questionsData?.currentKG}kg</Text>
        <View>
          <FontAwesome name='check' size={20} color='green' />
        </View>
      </View>
      <View style={styles.clickable}>
        <Text style={[styles.dropDownTitle]}>Portion guide:</Text>
        <Text>1</Text>
        <View>
          <FontAwesome name='check' size={20} color='green' />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor:'red',
    // paddingHorizontal:10,
    width: '100%',
    backgroundColor: 'white',
    // marginBottom:18
    padding: 10,
    display: 'flex',
    direction: 'col',
    gap: 5,
    marginTop: 40,
    borderRadius: 5,
  },
  clickable: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    // // backgroundColor: 'red',
    alignItems: 'center',
    // marginLeft: -20,
    height: 30,
  },
  dropDownTitle: {
    // marginTop:1,
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
    width: 120,
    // backgroundColor: 'red'
    // marginLeft: -10,
  },
  contentContainer: {
    // backgroundColor: 'green',
    marginVertical: 7,
    marginLeft: 10,
    // height: '55%',
  },
  content: {
    fontFamily: 'Poppins',
    fontSize: 11,
    textAlign: 'left',
  },
  checkContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  issuesContainer: {
    width: 80,
    height: 30,
    marginBottom: 3,
    // backgroundColor: 'red',
  },
  issuesContent: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default Dropdown;
