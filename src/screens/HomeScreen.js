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

// COMPONENT IMPORTS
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
import { useWindowDimensions } from 'react-native';
import PaywallOverlay from '../components/common/PaywallOverlay';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const WalkthroughableView = walkthroughable(View);
const HOME_TOUR_KEY_FOR = (uid) => `homeTourSeen:${uid || 'anon'}`;

const HomeScreen = () => {
  const { start, copilotEvents, update } = useCopilot(); // ✅ v3 hook API
  const { accessStatus, fetchAccessStatus, initiatePlan, user } =
    useContext(AuthContext);
  const { height: H, width: W } = useWindowDimensions();

  const opacityAnimation = useRef(new Animated.Value(0)).current;
  const [isLight, setIsLight] = useState(false);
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

  const fetchAccessStatusRef = useRef(fetchAccessStatus);
  useEffect(() => {
    fetchAccessStatusRef.current = fetchAccessStatus;
  }, [fetchAccessStatus]);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        try {
          await fetchAccessStatusRef.current?.();
        } catch {}
      })();
      return () => {
        cancelled = true;
      };
    }, [])
  );

  const handleSubscribeNow = async () => {
    try {
      // Your existing subscription initializer
      await initiatePlan({ ID: user?._id });
      // optionally refetch access after user returns
    } catch (e) {}
  };

  // Smooth fade-in animation
  useEffect(() => {
    Animated.timing(opacityAnimation, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  // Update message after fasting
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

  // -------- Guided tour logic --------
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

  // Refresh Copilot overlay after layout is ready
  useEffect(() => {
    if (layoutReady) update?.();
  }, [layoutReady, update]);

  // -----------------------------------

  return (
    <View style={styles.screen} onLayout={() => setLayoutReady(true)}>
      <HomeHeader
        backgroundColoring={isLight ? 'white' : 'black'}
        textColor={isLight ? 'black' : 'white'}
        innerTextColor={isLight ? 'white' : 'black'}
        isLight={isLight}
        setIsSettingsModalVisible={setIsSettingsModalVisible}
        isSettingsModalVisible={isSettingsModalVisible}
      />

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        style={[
          styles.container,
          { backgroundColor: isLight ? 'white' : 'black' },
        ]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HomeMessage
          message={message}
          textColor={isLight ? 'black' : 'white'}
          textColor2={isLight ? 'black' : '#A6A6A6'}
          setIsLight={setIsLight}
          isLight={isLight}
        />

        <Animated.View
          style={[styles.tasksContainer, { opacity: opacityAnimation }]}
        >
          <UpcomingTasks textColor={isLight ? 'black' : 'white'} />

          {/* Main action section */}
          {activeFeature === 'fasting' ? (
            <View style={styles.timerBackground}>
              <Timer
                textColor={isLight ? 'black' : 'white'}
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
              innerTextColor={isLight ? 'white' : 'black'}
              innerBackgroundColoring={isLight ? 'black' : 'white'}
              isLight={isLight}
              dropDownIsActive={dropDownIsActive}
              setDropDownIsActive={setDropDownIsActive}
            />
          ) : activeFeature === 'workout' ? (
            <View
              style={{
                aspectRatio: 16 / 9,
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <YoutubeComponent
                playing={playing}
                onStateChanged={onStateChanged}
                textColor2={isLight ? 'black' : '#A6A6A6'}
              />
            </View>
          ) : (
            <View />
          )}

          {/* ✅ TOOLTIP 1: TASKS PAGE */}
          <CopilotStep
            text='Tick your daily activities page to earn health score points.'
            order={1}
            name='tasks'
          >
            <WalkthroughableView>
              <TodayTasks
                setTodaysTaskShow={setTodaysTaskShow}
                textColor={isLight ? 'black' : 'white'}
                innerTextColor={isLight ? 'white' : 'black'}
                activeFeature={activeFeature}
                setActiveFeature={setActiveFeature}
              />
            </WalkthroughableView>
          </CopilotStep>

          {/* ✅ TOOLTIP 2: HEALTH SCORE */}
          <CopilotStep
            text='This is your Health Score, a summary of your current health status for the day. Complete health tasks to improve your score.'
            order={2}
            name='healthScore'
          >
            <WalkthroughableView>
              <HealthScoreSnapshot
                textColor={isLight ? 'black' : 'white'}
                innerTextColor={isLight ? 'white' : 'black'}
                isCalendarModalVisible={isCalendarModalVisible}
                setIsCalendarModalVisible={setIsCalendarModalVisible}
              />
            </WalkthroughableView>
          </CopilotStep>
        </Animated.View>
      </ScrollView>

      {/* ✅ TOOLTIP 3: COMMUNITY MODAL */}
      <CopilotStep
        text='Join our support communities and hit your goals faster. Share wins and get answers to your questions.'
        order={3}
        name='community'
      >
        <WalkthroughableView>
          <CommunityModal
            isCommunityModalVisible={isCommunityModalVisible}
            setIsCommunityModalVisible={setIsCommunityModalVisible}
            textColor={isLight ? 'black' : 'white'}
            innerTextColor={isLight ? 'white' : 'black'}
            backgroundColoring={isLight ? 'white' : 'black'}
            innerBackgroundColoring={isLight ? 'black' : 'white'}
            isLight={isLight}
          />
        </WalkthroughableView>
      </CopilotStep>

      {/* ✅ TOOLTIP 4: COACHES MODAL */}
      <CopilotStep
        text="Get personal guidance! Chat directly with a fitness coach on WhatsApp for tailored advice and to get your questions answered. Don't go it alone!"
        order={4}
        name='coaches'
      >
        <WalkthroughableView>
          <CoachesModal
            textColor={isLight ? 'black' : 'white'}
            innerTextColor={isLight ? 'white' : 'black'}
            backgroundColoring={isLight ? 'white' : 'black'}
            innerBackgroundColoring={isLight ? 'black' : 'white'}
            isLight={isLight}
            isCoachesModalVisible={isCoachesModalVisible}
            setIsCoachesModalVisible={setIsCoachesModalVisible}
          />
        </WalkthroughableView>
      </CopilotStep>

      {/* MODALS + NAV */}
      <MeModal
        textColor={isLight ? 'black' : 'white'}
        innerTextColor={isLight ? 'white' : 'black'}
        backgroundColoring={isLight ? 'white' : 'black'}
        innerBackgroundColoring={isLight ? 'black' : 'white'}
        {...{
          isLight,
          isSettingsModalVisible,
          setIsSettingsModalVisible,
          editProfileModalShow,
          setEditProfileModalShow,
        }}
      />
      <CalendarModal
        textColor={isLight ? 'black' : 'white'}
        innerTextColor={isLight ? 'white' : 'black'}
        backgroundColoring={isLight ? 'white' : 'black'}
        innerBackgroundColoring={isLight ? 'black' : 'white'}
        {...{ isLight, isCalendarModalVisible, setIsCalendarModalVisible }}
      />
      <HealthScoreModal
        textColor={isLight ? 'black' : 'white'}
        innerTextColor={isLight ? 'white' : 'black'}
        backgroundColoring={isLight ? 'white' : 'black'}
        innerBackgroundColoring={isLight ? 'black' : 'white'}
        {...{
          isLight,
          isHealthScoreModalVisible,
          setIsHealthScoreModalVisible,
        }}
      />
      <EditProfileModal
        textColor={isLight ? 'black' : 'white'}
        innerTextColor={isLight ? 'white' : 'black'}
        backgroundColoring={isLight ? 'white' : 'black'}
        innerBackgroundColoring={isLight ? 'black' : 'white'}
        {...{ editProfileModalShow, setEditProfileModalShow }}
      />
      <BottomNav
        setIsCommunityModalVisible={setIsCommunityModalVisible}
        setIsHealthScoreModalVisible={setIsHealthScoreModalVisible}
        setIsMeModalVisible={setIsMeModalVisible}
        setTodaysTaskShow={setTodaysTaskShow}
        setIsSettingsModalVisible={setIsSettingsModalVisible}
        setIsCoachesModalVisible={setIsCoachesModalVisible}
      />

      <StatusBar
        animated
        backgroundColor={isLight ? 'white' : 'black'}
        style={isLight ? 'dark' : 'light'}
      />

      {accessStatus?.locked && (
        <PaywallOverlay
          reason={accessStatus?.paywallReason}
          daysLeft={accessStatus?.daysLeft}
          onSubscribe={handleSubscribeNow}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: 'black' },
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 40, paddingTop: 10 },
  tasksContainer: { marginTop: 10 },
  timerBackground: {
    borderRadius: 12,
    height: 183,
    width: '90%',
    overflow: 'hidden',
    alignSelf: 'center',
  },
});

export default HomeScreen;
