import React from 'react';

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import HomeScreen from '../screen/BottomTabScreen/HomeScreen';
import AssociatesScreen from '../screen/BottomTabScreen/AssociatesScreen';
import EventsScreen from '../screen/BottomTabScreen/EventsScreen';
import AnnouncementsScreen from '../screen/BottomTabScreen/AnnouncementsScreen';

import CustomTabBar from '../components/navigation/CustomTabBar';

const Tab = createBottomTabNavigator();

const BottomTabNavigation = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>

      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Associates"
        component={AssociatesScreen}
      />

      <Tab.Screen
        name="Events"
        component={EventsScreen}
      />

      <Tab.Screen
        name="Announcements"
        component={AnnouncementsScreen}
      />

    </Tab.Navigator>
  );
};

export default BottomTabNavigation;