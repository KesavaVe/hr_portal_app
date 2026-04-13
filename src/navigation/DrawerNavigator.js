    import React from 'react';
    import { createDrawerNavigator } from '@react-navigation/drawer';
    import StackNavigator from './StackNavigator';
    import LogoutScreen from '../screens/LogoutScreen'; 

    const Drawer = createDrawerNavigator();

    export default function DrawerNavigator() {
    return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
    <Drawer.Screen name="Dashboard" component={StackNavigator} />
    <Drawer.Screen name="Payslip" component={StackNavigator} initialParams={{ screen: 'Payslip' }} />
    <Drawer.Screen name="Leave Summary" component={StackNavigator} initialParams={{ screen: 'Leave Summary' }} />
    <Drawer.Screen name="Required For All" component={StackNavigator} initialParams={{ screen: 'Required For All' }} />
    
      <Drawer.Screen name="Organization" component={StackNavigator} initialParams={{ screen: "Organization" }} />
      <Drawer.Screen name="Chat" component={StackNavigator} initialParams={{ screen: "Chat" }} />
      <Drawer.Screen name="Calendar" component={StackNavigator} initialParams={{ screen: "Calendar" }} />
      <Drawer.Screen name="Advance Salary" component={StackNavigator} initialParams={{ screen: "Advance Salary" }} />
      <Drawer.Screen name="Employee Expense" component={StackNavigator} initialParams={{ screen: "Employee Expense" }} />
      <Drawer.Screen name="Training Program" component={StackNavigator} initialParams={{ screen: "Training Program" }} />
      <Drawer.Screen name="My Attendance" component={StackNavigator} initialParams={{ screen: "My Attendance" }} />
      {/* <Drawer.Screen name="Logout" component={LogoutScreen} /> */}
      <Drawer.Screen
  name="Logout"
  component={LogoutScreen}
  options={{
    drawerLabel: "Logout",
  }}
  listeners={({ navigation }) => ({
    drawerItemPress: (e) => {
      e.preventDefault(); // Stop navigation
      navigation.navigate("Logout"); // Open modal instead
    },
  })}
/>
    </Drawer.Navigator>
    );
    }