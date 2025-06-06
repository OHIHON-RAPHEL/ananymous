import { createBottomTabNavigator  } from "@react-navigation/bottom-tabs";
import { Platform, Image, StyleSheet , Text , View} from "react-native";
import communityImg from "../../../assets/images/communityImg.png";
import coachesImg from "../../../assets/images/coaches.png";
import HomeIcon from "../../../assets/images/home.png";
import HealthIcon from "../../../assets/images/healthScore.png";
import MeIcon from "../../../assets/images/me.png";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { CommunityScreen } from "../../screens/BottomScreen/Community/CommunityScreen";
import CoachScreen from "../../screens/BottomScreen/CoachScreen/CoachScreen";
import Profile from "../../screens/BottomScreen/Profile/Profile";
import HomeScreenTab from "./HomeScreenTab";
import Icon from "./Icon";
import { enableScreens } from "react-native-screens";
import { NavigationContainer } from "@react-navigation/native";
import HomeScreen from "../../screens/HomeScreen";
import {
  Ionicons,
  MaterialIcons,
  AntDesign,
  FontAwesome6,
  FontAwesome,
} from "@expo/vector-icons";
import HealthScoreScreen from "../../screens/BottomScreen/HealthScore/HealthScoreScreen";

enableScreens();
const Tab = createBottomTabNavigator();

export const BottomNavigator = () => {
  return (
    <>
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={{
          tabBarActiveTintColor: "white",
          tabBarHideOnKeyboard: true,
          tabBarInactiveTintColor: "grey",

          tabBarStyle: {
            backgroundColor: "black",
            height: 60,
            padding: 10,
            borderBlockColor: "#2f2f2f",
          },
          headerShown: false,
          tabBarLabelStyle: {
            fontSize: 11,
            marginBottom: 2,
            color: "white",
          },
        
        }}
      >
        <Tab.Screen
          name="Community"
          component={CommunityScreen}
          options={{
            tabBarIcon: ({ color , focused }) => (
              <MaterialCommunityIcons name={"account-group"} size={25} color={focused ? 'grey': 'white'} />
            ),
            tabBarLabel: 'Community'
          }}
        />

        <Tab.Screen
          name="healthScoreScreen"
          component={HealthScoreScreen}
          options={{
            tabBarIcon: ({ color , focused }) => (
              <View>
                <FontAwesome name="heartbeat" size={24} color={focused ? 'grey': 'white'} />
              </View>
            ),
            tabBarLabel: 'HealthScore',
          }}
        />

        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color , focused }) => (
              <View style={[styles.iconStyle]}>
                <AntDesign name="home" size={29} color={'black'} />
              </View>
            ),
            tabBarLabel: ''
          }}
        />

        <Tab.Screen
          name="coachScreen"
          component={CoachScreen}
          options={{
            tabBarIcon: ({ color , focused}) => (
              <FontAwesome name="group" size={24} color={focused ? "grey" : 'white'} />
            ),
            tabBarLabel: 'CoachScreen'
          }}
        />

        <Tab.Screen
          name="profile"
          component={Profile}
          options={{
            tabBarIcon: ({ color , focused }) => (
              <Ionicons name="person" size={21} color={focused?"grey": 'white'} />
            ),
            tabBarLabel: 'Profile'
          }}
        />
      </Tab.Navigator>
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    padddingHorizontal: 10,
    paddingVertical: 10,

    margin: 2,
    backgroundColor: "grey",
    flex: 0.2,
  },
  bottomTabStyle: {
    height: 40,
    flexDirection: "row",
    backgroundColor: "white",
  },

  iconStyle: {
    height: 60,
    width: 60,
    borderWidth: 4,
    color: "white",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    marginBottom: 10,
    borderColor: "white",
    backgroundColor: "#f2a412",
  },
  IconDesign: {
    borderTopColor: "#ff6b6b",
    borderWidth: 4,
    borderRadius: 5,
    height: 20,
    width: 30,
    borderColor: "yellow",
  },
});
