import React from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/HomeScreen";
import ApplyLeaveScreen from "../screens/ApplyLeaveScreen";
import TimesheetScreen from "../screens/TimesheetScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}> 
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: () => <Icon name="home" size={24} />,
        }}
      />

      <Tab.Screen
        name="Apply Leave"
        component={ApplyLeaveScreen}
        options={{
          tabBarIcon: () => <Icon name="event" size={24} />,
        }}
      />

      <Tab.Screen
        name="Timesheet"
        component={TimesheetScreen}
        options={{
          tabBarIcon: () => <Icon name="timer" size={24} />,
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => <Icon name="person" size={24} />,
        }}
      />
    </Tab.Navigator>
  );
}
