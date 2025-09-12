// screens/HomeScreen.js
import { StatusBar } from 'expo-status-bar';
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useContext,
} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  UIManager,
  Animated,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { CopilotStep, walkthroughable, useCopilot } from 'react-native-copilot';
import { AuthContext } from '../../utils/AuthContext';

import HomeHeader from '../components/Home/HomeHeader';
import HomeMessage from '../components/Home/HomeMessage';
import Timer from '../components/Home/Timer';
import StartFastingBtn from '../components/Home/StartFastingBtn';
import DisplayDropDown from '../components/Home/DisplayDropDown';
import HealthScoreModal from '../components/Home/HealthScoreModal';
import CoachesModal from '../components/Home/CoachesModal';
import CalendarModal from '../components/Home/CalendarModal';
import MeModal from '../components/Home/MeModal';
import YoutubeComponent from '../components/Home/YoutubeComponent';
import BottomNav from '../components/Home/BottomNav';
import TodayTasks from '../components/Home/TodayTasks';
import UpcomingTasks from '../components/Home/UpcomingTasks';
import HealthScoreSnapshot from '../components/Home/HealthScoreSnapshot';
import EditProfileModal from '../components/Home/MeModal/EditProfileModal';
import CommunityModal from '../components/Home/CommunityModal';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const WalkthroughableView = walkthroughable(View);
const HOME_TOUR_KEY_FOR = (uid) => `homeTourSeen:${uid || 'anon'}`;

const HomeScreen = () => {
  const { start, copilotEvents } = useCopilot();
  const { user } = useContext(AuthContext);

  // ✅ persist the animated value across renders
  const opacityAnimation = useRef(new Animated.Value(0)).current;

  const [isLight, setIsLight] = useState(false);
  const textColor = isLight ? 'black' : 'white';
  const textColor2 = isLight ? 'black' : '#A6A6A6';
  const innerTextColor = isLight ? 'white' : 'black';
  const backgroundColoring = isLight ? 'white' : 'black';
  const innerBackgroundColoring = isLight ? 'black' : 'white';

  const [refreshing, setRefreshing] = useState(false);
  const [todaysTaskShow, setTodaysTaskShow] = useState(false);
  const [activeFeature, setActiveFeature] = useState('workout');

  const [countDown, setCountDown] = useState(0);
  const [paused, setPaused] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [fasting, setFasting] = useState(false);
  const [doneFasting, setDoneFasting] = useState(false);
  const [wasRunning, setWasRunning] = useState(false);

  const [message, setMessage] = useState(
    `Join 15,000+ users building a healthier lifestyle through daily habits that promote real weight loss and all-round wellness.`
  );

  const [isSettingsModalVisible, setIsSettingsModalVisible] = useState(false);
  const [isCalendarModalVisible, setIsCalendarModalVisible] = useState(false);
  const [isHealthScoreModalVisible, setIsHealthScoreModalVisible] =
    useState(false);
  const [isCommunityModalVisible, setIsCommunityModalVisible] = useState(false);
  const [isCoachesModalVisible, setIsCoachesModalVisible] = useState(false);
  const [isMeModalVisible, setIsMeModalVisible] = useState(false);
  const [editProfileModalShow, setEditProfileModalShow] = useState(false);

  const [dropDownIsActive, setDropDownIsActive] = useState({
    snacks: false,
    firstMeal: false,
    secondMeal: false,
    weightLossDrink: false,
  });

  const [playing, setPlaying] = useState(false);
  const onStateChanged = useCallback((state) => {
    if (state === 'ended') {
      setMessage(
        `Time to eat. Make sure to follow the Fitness Space Portion Control Guide and the Fitness Space Meal Plan Guide.`
      );
    }
    if (state === 'playing') setPlaying(true);
  }, []);

  // ✅ fade content in once on mount
  useEffect(() => {
    Animated.timing(opacityAnimation, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [opacityAnimation]);

  // (optional) if you want to re-fade on tab switch, use this instead:
  // useEffect(() => {
  //   opacityAnimation.setValue(0);
  //   Animated.timing(opacityAnimation, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  // }, [activeFeature, opacityAnimation]);

  useEffect(() => {
    if (doneFasting)
      setMessage(
        `Hey Queen, click the video below to open your workout schedule for today and start burning some calories!`
      );
  }, [doneFasting]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  // --------- First-time guided tour ----------
  const [layoutReady, setLayoutReady] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    const onStop = async () => {
      try {
        await AsyncStorage.setItem(HOME_TOUR_KEY_FOR(user?._id), '1');
      } catch {}
    };
    copilotEvents.on('stop', onStop);
    copilotEvents.on('skip', onStop);
    return () => {
      copilotEvents.off('stop', onStop);
      copilotEvents.off('skip', onStop);
    };
  }, [copilotEvents, user?._id]);

  useFocusEffect(
    React.useCallback(() => {
      let mounted = true;
      (async () => {
        if (!layoutReady || startedRef.current) return;
        const seen = await AsyncStorage.getItem(HOME_TOUR_KEY_FOR(user?._id));
        if (!seen && mounted) {
          setTimeout(() => {
            try {
              start();
              startedRef.current = true;
            } catch {}
          }, 250);
        }
      })();
      return () => {
        mounted = false;
      };
    }, [layoutReady, user?._id, start])
  );

  return (
    <View
      style={{ height: '100%', position: 'relative', backgroundColor: 'black' }}
      onLayout={() => setLayoutReady(true)}
    >
      {/* 1) Header */}
      <CopilotStep
        text='This is your header. Tap the menu to access settings, profile, and more.'
        order={1}
        name='header'
      >
        <WalkthroughableView>
          <HomeHeader
            backgroundColoring={backgroundColoring}
            textColor={textColor}
            innerTextColor={innerTextColor}
            isLight={isLight}
            setIsSettingsModalVisible={setIsSettingsModalVisible}
            isSettingsModalVisible={isSettingsModalVisible}
          />
        </WalkthroughableView>
      </CopilotStep>

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        style={[styles.container, { backgroundColor: backgroundColoring }]}
      >
        {/* 2) Motivational message */}
        <CopilotStep
          text='Daily motivation and guidance appear here.'
          order={2}
          name='message'
        >
          <WalkthroughableView>
            <HomeMessage
              message={message}
              textColor={textColor}
              textColor2={textColor2}
              setIsLight={setIsLight}
              isLight={isLight}
            />
          </WalkthroughableView>
        </CopilotStep>

        {/* ✅ Fade this whole section in (now stable) */}
        <Animated.View
          style={[styles.tasksContainer, { opacity: opacityAnimation }]}
        >
          <UpcomingTasks textColor={textColor} />

          {/* 3) Main action area */}
          <CopilotStep
            text='Start workouts, track fasting, or view meals here.'
            order={3}
            name='mainAction'
          >
            <WalkthroughableView style={styles.onTaskContainer}>
              {activeFeature === 'fasting' ? (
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
              ) : activeFeature === 'mealplan' ? (
                <DisplayDropDown
                  innerTextColor={innerTextColor}
                  innerBackgroundColoring={innerBackgroundColoring}
                  isLight={isLight}
                  dropDownIsActive={dropDownIsActive}
                  setDropDownIsActive={setDropDownIsActive}
                />
              ) : activeFeature === 'workout' ? (
                <YoutubeComponent
                  playing={playing}
                  onStateChanged={onStateChanged}
                  textColor2={textColor2}
                />
              ) : (
                <View />
              )}
            </WalkthroughableView>
          </CopilotStep>

          {/* 4) Today’s tasks & feature switcher */}
          <CopilotStep
            text='Switch between Workout, Fasting, and Meal Plan here. Complete your daily tasks below.'
            order={4}
            name='tasks'
          >
            <WalkthroughableView>
              <TodayTasks
                setTodaysTaskShow={setTodaysTaskShow}
                textColor={textColor}
                innerTextColor={innerTextColor}
                activeFeature={activeFeature}
                setActiveFeature={setActiveFeature}
              />
            </WalkthroughableView>
          </CopilotStep>

          {/* 5) Health score snapshot */}
          <CopilotStep
            text='Your health score snapshot. Tap to open the full breakdown.'
            order={5}
            name='healthScore'
          >
            <WalkthroughableView>
              <HealthScoreSnapshot
                textColor={textColor}
                innerTextColor={innerTextColor}
                isCalendarModalVisible={isCalendarModalVisible}
                setIsCalendarModalVisible={setIsCalendarModalVisible}
              />
            </WalkthroughableView>
          </CopilotStep>
        </Animated.View>
      </ScrollView>

      {/* Modals & Bottom Nav */}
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

      {/* 6) Bottom navigation */}
      <CopilotStep
        text='Use the bottom navigation for quick access to key areas.'
        order={6}
        name='bottomNav'
      >
        <WalkthroughableView>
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
        </WalkthroughableView>
      </CopilotStep>

      <EditProfileModal
        editProfileModalShow={editProfileModalShow}
        setEditProfileModalShow={setEditProfileModalShow}
      />

      <StatusBar
        animated
        backgroundColor={
          isSettingsModalVisible
            ? 'rgba(0, 0, 0, 0.58)'
            : isLight
            ? 'white'
            : 'black'
        }
        style={isLight ? 'dark' : 'light'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    paddingBottom: 40,
    marginTop: 10,
    overflow: 'hidden',
  },
  tasksContainer: {
    marginTop: 10,
    overflow: 'scroll',
    height: '93%',
  },
  timerBackground: {
    borderRadius: 12,
    height: 183,
    width: '90%',
    overflow: 'hidden',
    alignSelf: 'center',
  },
  onTaskContainer: {
    minHeight: 275,
  },
});

export default HomeScreen;
