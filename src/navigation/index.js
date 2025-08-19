import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  createStackNavigator,
  CardStyleInterpolators,
  TransitionSpecs,
} from '@react-navigation/stack';
import { View, Text } from 'react-native';
import TextScreen from '../screens/TextScreen';
import { useContext } from 'react';
import StartScreen from '../screens/StartScreen';
import StartHeader from '../components/Start/StartHeader';
import SignInScreen from '../screens/SignInScreen';
import SignInHeader from '../components/SignIn/SignInHeader';
import ForgottenPassword from '../screens/ForgottenPassword';
import ForgottenPasswordHeader from '../components/ForgottenPassword/ForgottenPasswordHeader';
import SignUpScreen from '../screens/SignUpScreen';
import SignUpHeader from '../components/SignUp/SignUpHeader';
import WelcomeScreen from '../screens/WelcomeScreen';
import WelcomeHeader from '../components/Welcome/WelcomeHeader';
import QuestionScreen from '../screens/QuestionScreen';
import QuestionsHeader from '../components/Questions/QuestionsHeader';
import { AuthContext, AuthProvider } from '../../utils/AuthContext';
import HomeScreen from '../screens/HomeScreen';
import OtpCodeScreen from '../screens/OtpCodeScreen';
import BackComponentHeader from '../components/BackComponentHeader';
import GeneratingPlan from '../screens/onBoardingScreens/GeneratingPlan';
import FitHome from '../screens/onBoardingScreens/FitHome';
import MealPlans from '../screens/onBoardingScreens/MealPlans';
import PracticeFasting from '../screens/onBoardingScreens/PracticeFasting';
import AiBibi from '../screens/onBoardingScreens/AiBibi';
import UploadImages from '../screens/onBoardingScreens/UploadImages';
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

const Access = ({ index, setIndex }) => {
  return (
    <Stack.Navigator screenOptions={horizontalAnimation}>
      <Stack.Screen
        name='Start'
        // component={StartScreen}
        options={{
          header: () => <StartHeader index={index} />,
        }}
      >
        {(props) => <StartScreen {...props} setIndex={setIndex} />}
      </Stack.Screen>
      <Stack.Screen
        name='SignIn'
        component={SignInScreen}
        options={{
          header: () => <BackComponentHeader text={'Sign In'} back={true} />,
        }}
      />
      <Stack.Screen
        name='ForgottenPassword'
        component={ForgottenPassword}
        options={{
          header: () => (
            <BackComponentHeader text={'Recover Password'} back={true} />
          ),
        }}
      />
      <Stack.Screen
        name='SignUp'
        component={SignUpScreen}
        options={{
          header: () => <BackComponentHeader text={'Sign Up'} back={true} />,
        }}
      />
      <Stack.Screen
        name='Welcome'
        component={WelcomeScreen}
        options={{
          header: () => <WelcomeHeader />,
        }}
      />
      <Stack.Screen
        name='OtpCode'
        component={OtpCodeScreen}
        options={{
          header: () => <BackComponentHeader text={'Otp Code'} back={false} />,
        }}
      />
      <Stack.Screen
        name='Questions'
        component={QuestionScreen}
        options={{
          header: () => <QuestionsHeader />,
        }}
      />
      <Stack.Screen
        name='generatingPlan'
        component={GeneratingPlan}
        options={{
          header: () => '',
        }}
      />
      <Stack.Screen
        name='fitHome'
        component={FitHome}
        options={{
          header: () => '',
        }}
      />
      <Stack.Screen
        name='mealPlans'
        component={MealPlans}
        options={{
          header: () => '',
        }}
      />
      <Stack.Screen
        name='practiceFasting'
        component={PracticeFasting}
        options={{
          header: () => '',
        }}
      />
      <Stack.Screen
        name='AiBibi'
        component={AiBibi}
        options={{
          header: () => '',
        }}
      />
      <Stack.Screen
        name='UploadImages'
        component={UploadImages}
        options={{
          header: () => '',
        }}
      />
    </Stack.Navigator>
  );
};

const AppContent = () => {
  return (
    <Stack.Navigator screenOptions={horizontalAnimation}>
      <Stack.Screen
        name='Home'
        component={HomeScreen}
        options={{
          header: () => {},
        }}
      />
      <Stack.Screen
        name='taskScreen'
        component={TodayTasksScreen}
        options={{
          header: () => {},
        }}
      />
      <Stack.Screen
        name='UploadImages2'
        component={UploadImageScreen}
        options={{
          header: () => '',
        }}
      />
    </Stack.Navigator>
  );
};

const Navigator = () => {
  const { index, setIndex, userToken, loadHomeData, homeLoading, homeData } = useContext(AuthContext);

  React.useEffect(() => {
    if (userToken && !homeData) { // only if not already loaded
    loadHomeData();
  }
  }, [userToken,homeData]);

  return (
    <NavigationContainer>
      {/* {userToken === null ? (
        <Access index={index} setIndex={setIndex} />
      ) : (
        <AppContent />
      )} */}
      {userToken === null ? (
        <Access index={index} setIndex={setIndex} />
      ) : homeLoading || !homeData ? (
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
