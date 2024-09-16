import { View, StyleSheet } from 'react-native';
import React from 'react';
import Tab from './Tab';

const GradeTabs = ({ grades, setGrades }) => {
  return (
    <View style={styles.container}>
      <Tab
        tabBackground={'#49F190'}
        title={'a'}
        name={'a'}
        active={grades.a}
        setGrades={setGrades}
      />
      <Tab
        tabBackground={'#8BFDBB'}
        title={'b'}
        name={'b'}
        active={grades.b}
        setGrades={setGrades}
      />
      <Tab
        tabBackground={'#E8FFB1'}
        title={'c'}
        name={'c'}
        active={grades.c}
        setGrades={setGrades}
      />
      <Tab
        tabBackground={'#FFCFB1'}
        title={'d'}
        name={'d'}
        active={grades.d}
        setGrades={setGrades}
      />
      <Tab
        tabBackground={'#F67373'}
        title={'e'}
        name={'e'}
        active={grades.e}
        setGrades={setGrades}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginLeft: 20,
    width: '86%',
    // overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default GradeTabs;
