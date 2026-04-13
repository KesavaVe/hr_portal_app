import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import TabNavigator from "./TabNavigator";
import PayslipScreen from "../screens/PayslipScreen";
import  NotificationScreen from "../screens/NotificationScreen";
import LeaveScreen from "../screens/LeaveScreen";
import RequiredScreen from "../screens/RequiredScreen";
import LeaveHistoryScreen from "../screens/LeaveHistoryScreen";
import OrganizationScreen from "../screens/OrganizationScreen";
import ChatScreen from "../screens/ChatScreen";
import CalendarScreen from "../screens/CalendarScreen";
import AdvanceSalaryScreen from "../screens/AdvanceSalaryScreen";
import EmployeeExpenseScreen from "../screens/EmployeeExpenseScreen";
import TrainingProgramScreen from "../screens/TrainingProgramScreen";
import AttendanceScreen from "../screens/AttendanceScreen";

const Stack = createStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false, 
      }}
    >
      <Stack.Screen name="Dashboard" component={TabNavigator} />
      <Stack.Screen name="Payslip" component={PayslipScreen} />
      <Stack.Screen name="Leave Summary" component={LeaveScreen} />
      <Stack.Screen name="Required For All" component={RequiredScreen} />
      <Stack.Screen name="LeaveHistory" component={LeaveHistoryScreen} />
      <Stack.Screen name="Organization" component={OrganizationScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="Calendar" component={CalendarScreen} />
      <Stack.Screen name="Advance Salary" component={AdvanceSalaryScreen} />
      <Stack.Screen name="Employee Expense" component={EmployeeExpenseScreen} />
      <Stack.Screen name="Training Program" component={TrainingProgramScreen} />
      <Stack.Screen name="My Attendance" component={AttendanceScreen} />
      <Stack.Screen name="Notifications" component={NotificationScreen} />

    </Stack.Navigator>
  );
}
