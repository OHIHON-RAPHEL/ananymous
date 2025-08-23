// navigation/Navigator.js
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {
  createStackNavigator,
  CardStyleInterpolators,
  TransitionSpecs,
} from '@react-navigation/stack';

import { useContext, useRef, useEffect } from 'react';
import { AuthContext, AuthProvider } from '../../utils/AuthContext';

// Screens & headers…
import StartScreen from '../screens/StartScreen';
import StartHeader from '../components/Start/StartHeader';
import SignInScreen from '../screens/SignInScreen';
import BackComponentHeader from '../components/BackComponentHeader';
import ForgottenPassword from '../screens/ForgottenPassword';
import SignUpScreen from '../screens/SignUpScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import WelcomeHeader from '../components/Welcome/WelcomeHeader';
import QuestionScreen from '../screens/QuestionScreen';
import QuestionsHeader from '../components/Questions/QuestionsHeader';
import OtpCodeScreen from '../screens/OtpCodeScreen';
import GeneratingPlan from '../screens/onBoardingScreens/GeneratingPlan';
import FitHome from '../screens/onBoardingScreens/FitHome';
import MealPlans from '../screens/onBoardingScreens/MealPlans';
import PracticeFasting from '../screens/onBoardingScreens/PracticeFasting';
import AiBibi from '../screens/onBoardingScreens/AiBibi';
import UploadImages from '../screens/onBoardingScreens/UploadImages';
import HomeScreen from '../screens/HomeScreen';
import TodayTasksScreen from '../components/Home/TodayTasksScreen';
import UploadImageScreen from '../components/Home/MeModal/UploadImageScreen';
import LoadingScreen from '../screens/LoadingScreen';

const Stack = createStackNavigator();

const horizontalAnimation = {
  gestureDirection: 'horizontal',
  transitionSpec: {
    open: TransitionSpecs.TransitionIOSSpec,
    close: TransitionSpecs.TransitionIOSSpec,
  },
  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
};

// ---------- Public (unauth) flow ----------
const Access = ({ index, setIndex }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        ...horizontalAnimation,
        animationEnabled: true,
        headerShown: true,
      }}
    >
      <Stack.Screen
        name='Start'
        options={{ header: () => <StartHeader index={index} /> }}
      >
        {(props) => <StartScreen {...props} setIndex={setIndex} />}
      </Stack.Screen>

      <Stack.Screen
        name='SignIn'
        component={SignInScreen}
        options={{ header: () => <BackComponentHeader text='Sign In' back /> }}
      />

      <Stack.Screen
        name='ForgottenPassword'
        component={ForgottenPassword}
        options={{
          header: () => <BackComponentHeader text='Recover Password' back />,
        }}
      />

      <Stack.Screen
        name='SignUp'
        component={SignUpScreen}
        options={{ header: () => <BackComponentHeader text='Sign Up' back /> }}
      />

      <Stack.Screen
        name='Welcome'
        component={WelcomeScreen}
        options={{ header: () => <WelcomeHeader /> }}
      />

      <Stack.Screen
        name='OtpCode'
        component={OtpCodeScreen}
        options={{ header: () => <BackComponentHeader text='Otp Code' /> }}
      />

      <Stack.Screen
        name='Questions'
        component={QuestionScreen}
        options={{ header: () => <QuestionsHeader /> }}
      />

      <Stack.Screen
        name='generatingPlan'
        component={GeneratingPlan}
        options={{ header: () => null }}
      />
      <Stack.Screen
        name='fitHome'
        component={FitHome}
        options={{ header: () => null }}
      />
      <Stack.Screen
        name='mealPlans'
        component={MealPlans}
        options={{ header: () => null }}
      />
      <Stack.Screen
        name='practiceFasting'
        component={PracticeFasting}
        options={{ header: () => null }}
      />
      <Stack.Screen
        name='AiBibi'
        component={AiBibi}
        options={{ header: () => null }}
      />
      <Stack.Screen
        name='UploadImages'
        component={UploadImages}
        options={{ header: () => null }}
      />
    </Stack.Navigator>
  );
};

// ---------- Private (auth) flow ----------
const AppContent = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        ...horizontalAnimation,
        animationEnabled: true,
        headerShown: true,
      }}
    >
      <Stack.Screen
        name='Home'
        component={HomeScreen}
        options={{ header: () => null }}
      />
      <Stack.Screen
        name='taskScreen'
        component={TodayTasksScreen}
        options={{ header: () => null }}
      />
      <Stack.Screen
        name='UploadImages2'
        component={UploadImageScreen}
        options={{ header: () => null }}
      />
    </Stack.Navigator>
  );
};

const Navigator = () => {
  const { index, setIndex, userToken, loadHomeData, homeLoading, homeData } =
    useContext(AuthContext);

  // Ensure we call the loader ONCE per login (single-flight + TTL handle repeats)
  const loadedOnceForSession = useRef(false);

  useEffect(() => {
    if (!userToken) {
      loadedOnceForSession.current = false; // reset on logout
      return;
    }
    if (!loadedOnceForSession.current) {
      loadedOnceForSession.current = true;
      // not forcing: will use TTL cache and single-flight internally
      loadHomeData();
    }
  }, [userToken, loadHomeData]);

  const showLoadingGate = userToken && (homeLoading || !homeData);

  return (
    <NavigationContainer
      detachInactiveScreens
      // Optional: avoids re-mount churn when state changes quickly
      documentTitle={{ enabled: false }}
    >
      {userToken === null ? (
        <Access index={index} setIndex={setIndex} />
      ) : showLoadingGate ? (
        <LoadingScreen />
      ) : (
        <AppContent />
      )}
    </NavigationContainer>
  );
};

const AuthContextComponentLink = () => {
  return (
    <AuthProvider>
      <Navigator />
    </AuthProvider>
  );
};

export default AuthContextComponentLink;
