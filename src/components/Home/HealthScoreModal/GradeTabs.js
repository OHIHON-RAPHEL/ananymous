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
        active={grades.A}
      />
      <Tab
        tabBackground={'#8BFDBB'}
        title={'b'}
        name={'b'}
        active={grades.B}
      />
      <Tab
        tabBackground={'#E8FFB1'}
        title={'c'}
        name={'c'}
        active={grades.C}
      />
      <Tab
        tabBackground={'#FFCFB1'}
        title={'d'}
        name={'d'}
        active={grades.D}
      />
      <Tab
        tabBackground={'#F67373'}
        title={'e'}
        name={'e'}
        active={grades.E}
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
    gap:2
  },
});

export default GradeTabs;
