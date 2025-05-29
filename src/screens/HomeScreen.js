import { StatusBar } from "expo-status-bar";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  RefreshControl,
  UIManager,
  LayoutAnimation,
  Animated,
} from "react-native";
import HomeHeader from "../components/Home/HomeHeader";
import HomeMessage from "../components/Home/HomeMessage";
import { useCallback, useEffect, useState } from "react";
import Timer from "../components/Home/Timer";
import StartFastingBtn from "../components/Home/StartFastingBtn";
import Tasks from "../components/Home/Tasks";
// import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
// import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import HomeTab from "../components/Home/HomeTab";
import health from "../../assets/images/health.png";
import lightHealth from "../../assets/images/lightHealth.png";
import community from "../../assets/images/community.png";
import lightCommunity from "../../assets/images/lightCommunity.png";
import DisplayDropDown from "../components/Home/DisplayDropDown";
import SettingsModal from "../components/Home/MeModal";
import HealthScoreModal from "../components/Home/HealthScoreModal";
import CoachesModal from "../components/Home/CoachesModal";
import CalendarModal from "../components/Home/CalendarModal";
import MeModal from "../components/Home/MeModal";
import YoutubeComponent from "../components/Home/YoutubeComponent";
import { Platform } from "react-native";
import BottomNav from "../components/Home/BottomNav";
import CalendarTabOne from "../components/Home/CheckCalendarComponents/CalendarTabOne";
import CalendarTabTwo from "../components/Home/CheckCalendarComponents/CalendarTabTwo";
import TodayTasks from "../components/Home/TodayTasks";
import UpcomingTasks from "../components/Home/UpcomingTasks";
import HealthScoreSnapshot from "../components/Home/HealthScoreSnapshot";
import TodayTasksScreen from "../components/Home/TodayTasksScreen";
import EditProfileModal from "../components/Home/MeModal/EditProfileModal";
import CommunityModal from "../components/Home/CommunityModal";
import { CommunityScreen } from "./BottomScreen/Community/CommunityScreen";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
const HomeScreen = () => {
  // Temporary Values
  const opacityAnimation = new Animated.Value(0);

  //General Values
  const [isLight, setIsLight] = useState(false);
  let textColor = isLight ? "black" : "white";
  let textColor2 = isLight ? "black" : "#A6A6A6";
  let innerTextColor = isLight ? "white" : "black";
  let backgroundColoring = isLight ? "white" : "black";
  let innerBackgroundColoring = isLight ? "black" : "white";
  const [refreshing, setRefreshing] = useState(false);
  let [amountOfVideoEndedCounter, setAmountOfVideoEndedCounter] = useState(0);
  const [todaysTaskShow, setTodaysTaskShow] = useState(false);

  const [activeFeature, setActiveFeature] = useState("workout");

  // Timer
  // let [seconds, setSeconds] = useState(0);
  // let [minutes, setMinutes] = useState(0);
  // let [hours, setHours] = useState(8);
  // let [countDown, setCountDown] = useState(3);
  // const startTimer = useCallback(() => {
  //   if (countDown === 0) return;
  //   setPaused(false);
  //   setIsRunning(true);
  //   setFasting(true);
  // });

  // const restartTimer = useCallback(() => {
  //   if (countDown === 0) return;

  //   setPaused(true);
  //   ////////
  //   ///////////
  //   ///////
  //   // Don't forgot to return this to 288000
  //   setCountDown(288000);
  //   setIsRunning(false);
  //   setFasting(false);
  //   setDoneFasting(false);
  // });

  // const breakTimer = useCallback(() => {
  //   if (countDown === 0) return;
  //   setPaused(!paused);
  // });

  // Task checkers
  let [countDown, setCountDown] = useState(0);
  const [paused, setPaused] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [fasting, setFasting] = useState(false);
  const [doneFasting, setDoneFasting] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [wasRunning, setWasRunning] = useState(false);

  const [message, setMessage] = useState(
    `Join a community of over  2000+  health-driven individuals in our ongoing fasting challenge !`
  );

  // Modals
  const [isSettingsModalVisible, setIsSettingsModalVisible] = useState(false);
  const [isCalendarModalVisible, setIsCalendarModalVisible] = useState(false);
  const [isHealthScoreModalVisible, setIsHealthScoreModalVisible] =
    useState(false);
  const [isCommunityModalVisible, setIsCommunityModalVisible] = useState(false);
  const [isCoachesModalVisible, setIsCoachesModalVisible] = useState(false);
  const [isMeModalVisible, setIsMeModalVisible] = useState(false);
  const [editProfileModalShow, setEditProfileModalShow] = useState(false);
  const [isCancelModal, setIsCancelModal] = useState(false);

  // DropDown
  const [dropDownIsActive, setDropDownIsActive] = useState({
    snacks: false,
    firstMeal: false,
    secondMeal: false,
    weightLossDrink: false,
  });

  // Youtube
  const [playing, setPlaying] = useState(false);
  // const [videoId, setVideoId] = useState();
  // const [previewIsActive, setPreviewIsActive] = useState({
  //   1: true,
  //   2: false,
  //   3: false,
  // });

  // const onPreviewClick = useCallback((videoID, ID) => {
  //   LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
  //   const defaultPreviewIsActiveValues = {
  //     1: false,
  //     2: false,
  //     3: false,
  //   };
  //   setPreviewIsActive({
  //     ...defaultPreviewIsActiveValues,
  //     [ID]: true,
  //   });
  //   setVideoId(videoID);
  // }, []);

  const onStateChanged = useCallback((state) => {
    if (state === "ended") {
      setAmountOfVideoEndedCounter(amountOfVideoEndedCounter++);
      // onVideoEnded(
      //   videoIds[amountOfVideoEndedCounter]?.videoId,
      //   videoIds[amountOfVideoEndedCounter]?.id
      // );
      setMessage(
        `Time to eat. Make sure to follow the Fitness Space Portion Control Guide and the Fitness Space Meal Plan Guide.`
      );
    }
    if (state === "playing") setPlaying(true);
  }, []);

  // UseEffect
  useEffect(() => {
    if (doneFasting)
      setMessage(
        `Hey Queen, click the video below to open your workout schedule for today and start burning some calories!`
      );
  }, [doneFasting]);

  useEffect(() => {
    Animated.timing(opacityAnimation, {
      toValue: 1,
      duration: 500, // Adjust the duration as needed
      useNativeDriver: true,
    }).start();
  }, [activeFeature]);

  // useEffect(() => {
  //   setHours(Math.floor((countDown / (1 * 60 * 60)) % 24));
  //   setMinutes(Math.floor((countDown / 1 / 60) % 60));
  //   setSeconds(Math.floor((countDown / 1) % 60));
  // }, [countDown]);

  // useEffect(() => {
  //   let createdClock;
  //   if (paused === false) {
  //     createdClock = setInterval(() => {
  //       setPaused((prev) => {
  //         if (prev === true) {
  //           clearInterval(createdClock);
  //           return true;
  //         }
  //         return prev;
  //       });
  //       setCountDown((prev) => {
  //         if (prev === 1) {
  //           clearInterval(createdClock);
  //           setIsRunning(false);
  //           setPaused(true);
  //           setFasting(false);
  //           setDoneFasting(true);
  //           return 288000;
  //         }
  //         if (
  //           prev === 18000 ||
  //           prev === 10800 ||
  //           prev === 3600 ||
  //           prev === 1800 ||
  //           prev === 600
  //         )
  //           setMessage(
  //             `200 other users started the intermittent fasting challenge from 8pm till 12pm.  56 users, including you, are still fasting 👏.`
  //           );

  //         return prev - 1;
  //       });
  //     }, 1000);
  //   }
  // }, [paused]);

  // refresh
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  return (
    <View
      style={{ height: "100%", position: "relative", backgroundColor: "black" }}
    >
      <HomeHeader
        backgroundColoring={backgroundColoring}
        textColor={textColor}
        innerTextColor={innerTextColor}
        isLight={isLight}
        setIsSettingsModalVisible={setIsSettingsModalVisible}
        isSettingsModalVisible={isSettingsModalVisible}
      />
      {todaysTaskShow  ?  (
        <TodayTasksScreen
          textColor={textColor}
          innerTextColor={innerTextColor}
          todaysTaskShow={todaysTaskShow}
          setTodaysTaskShow={setTodaysTaskShow}
        />
        
      ) : 
       (
        <ScrollView
          nestedScrollEnabled
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          style={[
            styles.container,
            {
              backgroundColor: backgroundColoring,
              // backgroundColor: isLight ? '#e3dee3' : 'black',
            },
          ]}
        >
          <HomeMessage
            message={message}
            textColor={textColor}
            textColor2={textColor2}
            setIsLight={setIsLight}
            isLight={isLight}
          />
          <Animated.View
            style={[styles.tasksContainer, { opacity: opacityAnimation }]}
          >
            <UpcomingTasks textColor={textColor} />
            <View style={styles.onTaskContainer}>
              {activeFeature === "fasting" ? (
                <View style={styles.timerBackground}>
                  <Timer
                    textColor={textColor}
                    countDown={countDown}
                    setCountDown={setCountDown}
                    paused={paused}
                    setPaused={setPaused}
                    setIsRunning={setIsRunning}
                    setFasting={setFasting}
                    setDoneFasting={setDoneFasting}
                    setMessage={setMessage}
                    wasRunning={wasRunning}
                    setWasRunning={setWasRunning}
                  />
                  <StartFastingBtn
                    isLight={isLight}
                    paused={paused}
                    isRunning={isRunning}
                    countDown={countDown}
                    setCountDown={setCountDown}
                    setPaused={setPaused}
                    setIsRunning={setIsRunning}
                    setFasting={setFasting}
                    setDoneFasting={setDoneFasting}
                    wasRunning={wasRunning}
                    setWasRunning={setWasRunning}
                  />
                </View>
              ) : activeFeature === "mealplan" ? (
                <DisplayDropDown
                  innerTextColor={innerTextColor}
                  innerBackgroundColoring={innerBackgroundColoring}
                  isLight={isLight}
                  dropDownIsActive={dropDownIsActive}
                  setDropDownIsActive={setDropDownIsActive}
                />
              ) : // <YourScreen />
              activeFeature === "workout" ? (
                <YoutubeComponent
                  playing={playing}
                  onStateChanged={onStateChanged}
                  textColor2={textColor2}
                />
              ) :   (
                <View>
                  <TodayTasks
              setTodaysTaskShow={setTodaysTaskShow}
              textColor={textColor}
              innerTextColor={innerTextColor}
              activeFeature={activeFeature}
              setActiveFeature={setActiveFeature}
              
            />
                </View>
              )}
            </View>
           <TodayTasks
              setTodaysTaskShow={setTodaysTaskShow}
              textColor={textColor}
              innerTextColor={innerTextColor}
              activeFeature={activeFeature}
              setActiveFeature={setActiveFeature}
              
            />
            <HealthScoreSnapshot
              textColor={textColor}
              innerTextColor={innerTextColor}
              isCalendarModalVisible={isCalendarModalVisible}
              setIsCalendarModalVisible={setIsCalendarModalVisible}
            />
          </Animated.View>
          {/* <View style={styles.checkCalendarContainer}>
          <Text style={[styles.checkCalendarText, { color: textColor }]}>
            Check your calendar
          </Text>
        </View>
        <View style={styles.calendarTabContainer}>
          <CalendarTabOne
            textColor={textColor}
            innerTextColor={innerTextColor}
          />
          <CalendarTabTwo
            textColor={textColor}
            innerTextColor={innerTextColor}
            isCalendarModalVisible={isCalendarModalVisible}
            setIsCalendarModalVisible={setIsCalendarModalVisible}
          />
        </View> */}
          {/* </ScrollView> */}
        </ScrollView>
      )} 
      {/*
      <MeModal
        textColor={textColor}
        innerTextColor={innerTextColor}
        backgroundColoring={backgroundColoring}
        innerBackgroundColoring={innerBackgroundColoring}
        isLight={isLight}
        isSettingsModalVisible={isSettingsModalVisible}
        setIsSettingsModalVisible={setIsSettingsModalVisible}
        editProfileModalShow={editProfileModalShow}
        setEditProfileModalShow={setEditProfileModalShow}
      />
      <CalendarModal
        textColor={textColor}
        innerTextColor={innerTextColor}
        backgroundColoring={backgroundColoring}
        innerBackgroundColoring={innerBackgroundColoring}
        isLight={isLight}
        isCalendarModalVisible={isCalendarModalVisible}
        setIsCalendarModalVisible={setIsCalendarModalVisible}
      />
      <HealthScoreModal
        textColor={textColor}
        innerTextColor={innerTextColor}
        backgroundColoring={backgroundColoring}
        innerBackgroundColoring={innerBackgroundColoring}
        isLight={isLight}
        isHealthScoreModalVisible={isHealthScoreModalVisible}
        setIsHealthScoreModalVisible={setIsHealthScoreModalVisible}

      />
      
      <CoachesModal
        textColor={textColor}
        innerTextColor={innerTextColor}
        backgroundColoring={backgroundColoring}
        innerBackgroundColoring={innerBackgroundColoring}
        isLight={isLight}
        isCoachesModalVisible={isCoachesModalVisible}
        setIsCoachesModalVisible={setIsCoachesModalVisible}
      />
      
      <CommunityModal
        isCommunityModalVisible={isCommunityModalVisible}
        setIsCommunityModalVisible={setIsCommunityModalVisible}
        textColor={textColor}
        innerTextColor={innerTextColor}
        backgroundColoring={backgroundColoring}
        innerBackgroundColoring={innerBackgroundColoring}
        isLight={isLight}
      />
      
      
      <StatusBar
        animated={true}
        backgroundColor={
          isSettingsModalVisible
            ? 'rgba(0, 0, 0, 0.58)'
            : isLight
            ? 'white'
            : 'black'
        }
        // backgroundColor={isLight ? '#e3dee3' : 'black'}
        style={isLight ? 'dark' : 'light'}
      />
      <BottomNav
        setIsCommunityModalVisible={setIsCommunityModalVisible}
        isCommunityModalVisible={isCommunityModalVisible}
        setIsHealthScoreModalVisible={setIsHealthScoreModalVisible}
        isHealthScoreModalVisible={isHealthScoreModalVisible}
        isMeModalVisible={isMeModalVisible}
        setIsMeModalVisible={setIsMeModalVisible}
        setTodaysTaskShow={setTodaysTaskShow}
        isSettingsModalVisible={isSettingsModalVisible}
        setIsSettingsModalVisible={setIsSettingsModalVisible}
        isCoachesModalVisible={isCoachesModalVisible}
        setIsCoachesModalVisible={setIsCoachesModalVisible}
      />
      
      <EditProfileModal
        editProfileModalShow={editProfileModalShow}
        setEditProfileModalShow={setEditProfileModalShow}
      /> 
      */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // height: "100%",
    paddingBottom: 40,
    marginTop: 10,
    overflow: "hidden",
    // height: 200,
    // backgroundColor: 'red'
  },
  tasksContainer: {
    marginTop: 10,
    height: 800,
    // backgroundColor: 'red'
  },
  timerBackground: {
    borderRadius: 12,
    height: 183,
    width: "90%",
    overflow: "hidden",
  },
  fullCalendarContainer: {
    display: "flex",
    flexDirection: "row",
    marginTop: 20,
    marginLeft: 12,
    gap: 7,
    padding: 10,
    alignItems: "center",
    // width: "50%",
    // backgroundColor: 'red'
  },
  fullCalenderText: {
    fontSize: 15,
    fontFamily: "PoppinsHeader",
  },
  HomeTabs: {
    flexDirection: "row",
    marginTop: 20,
    marginBottom: 30,
    width: "100%",
    justifyContent: "space-between",
    marginHorizontal: 20,
    backgroundColor: "red",
  },
  scrollContainer: {
    flexDirection: "row",
    width: "100%",
    paddingBottom: 40,
  },
  checkCalendarContainer: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  checkCalendarText: {
    color: "white",
    fontSize: 22,
    fontWeight: "600",
    fontFamily: "PoppinsHeader",
  },
  calendarTabContainer: {
    width: "100%",
    height: 170,
    paddingHorizontal: 20,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 95,
    marginTop: 15,
  },
  ripple: {
    color: "black",
    borderless: false,
  },
  onTaskContainer: {
    minHeight: 275,
  },
});

export default HomeScreen;
