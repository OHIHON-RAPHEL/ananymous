import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
// import danger from '../../../../assets/images/danger.png';
// import clock from '../../../../assets/images/clock.png';
// import check from '../../../../assets/images/check.png';
// import { useContext } from 'react';
// import { AuthContext } from '../../../../utils/AuthContext';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import BottomNav from '../BottomNav';

const CLOUDINARY_BASE_CHECK = 'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515708/check_bq5rrh.png';
const CLOUDINARY_BASE_CLOCK = 'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515704/clock_g5n7xd.png';
const CLOUDINARY_BASE_DANGER = 'https://res.cloudinary.com/duuzix1zh/image/upload/v1726515708/danger_msfaff.png';

const Tab = ({ title, icon, innerTextColor, innerBackgroundColoring,activeFeature,setActiveFeature,feature }) => {
  return (
    <Pressable
      onPress={() => setActiveFeature(feature)}
      style={[
        styles.tabContainer,
        { backgroundColor: activeFeature === feature ? "#f2a412" : innerBackgroundColoring },
      ]}
    >
      <Text
        style={{
          color: activeFeature === feature ? "black" : innerTextColor,
          fontFamily: 'Poppins',
          fontSize: 9.2,
        }}
      >
        {title}
      </Text>
      <Image source={icon} style={styles.image} />
    </Pressable>
  );
};

const Tasks = ({
  fasting,
  doneFasting,
  videoEnded,
  setVideoEnded,
  innerTextColor,
  textColor,
  setDoneFasting,
  innerBackgroundColoring,
  activeFeature, 
  setActiveFeature
  // videoIds,
  // onPreviewClick,
}) => {
  let fastingIcon;
  let workoutIcon;
  // fastingIcon = fasting ? clock : danger;
  // fastingIcon = doneFasting ? check : clock;
  fastingIcon = doneFasting ? CLOUDINARY_BASE_CHECK : fasting ? CLOUDINARY_BASE_CLOCK : CLOUDINARY_BASE_DANGER;
  workoutIcon = videoEnded ? CLOUDINARY_BASE_CHECK : doneFasting ? CLOUDINARY_BASE_CLOCK : CLOUDINARY_BASE_DANGER;

  // const { getMealPlan, setData } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginLeft: 20,
          marginRight: 20,
        }}
      >
        <Text style={[{ color: textColor }, styles.tasksTitle]}>
          Your Tasks
        </Text>

        {doneFasting ? (
          <Pressable
            onPress={async () => {
              setVideoEnded(true);
              if (videoEnded) {
                setDoneFasting(false);
                setVideoEnded(false);
                // onPreviewClick(videoIds[0].videoId, 1);

                return;
              }
              // let ID = await AsyncStorage.getItem('userID');
              // const data = await getMealPlan(ID);
              // setData(data[0]);
            }}
          >
            <Text style={[{ color: textColor }, styles.tasksTitle]}>
              {videoEnded ? 'Done' : 'Next'}
            </Text>
          </Pressable>
        ) : (
          ''
        )}
      </View>
      <View style={styles.tasksTabContainer}>
        <Tab
          innerBackgroundColoring={innerBackgroundColoring}
          innerTextColor={innerTextColor}
          title="Fasting"
          feature='fasting'
          activeFeature={activeFeature}
          setActiveFeature={setActiveFeature}
          icon={fastingIcon}
        />
        <Tab
          innerBackgroundColoring={innerBackgroundColoring}
          innerTextColor={innerTextColor}
          title="Workout"
          feature='workoutplan'
          activeFeature={activeFeature}
          setActiveFeature={setActiveFeature}
          icon={workoutIcon}
        />
        <Tab
          innerBackgroundColoring={innerBackgroundColoring}
          innerTextColor={innerTextColor}
          title="Meal Plan"
          feature='mealplan'
          activeFeature={activeFeature}
          setActiveFeature={setActiveFeature}
          icon={workoutIcon}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
    marginRight: 5,
  },
  tasksTitle: {
    fontFamily: 'PoppinsHeader',
    fontSize: 15,
  },
  tasksTabContainer: {
    flexDirection: 'row',
    marginLeft: 20,
    marginTop: 15,
    gap: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    // gap:13,
    borderRadius: 15,
    paddingVertical: 10,
    paddingLeft: 15,
    paddingRight: 12,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '30%',
    backgroundColor: '#a6a6a6'
  },
  image: {
    width: 19,
    height: 20,
    marginBottom: 2,
  },
});

export default Tasks;
