import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// import SplashScreen from '../screen/SplashScreen';
import DrawerNavigation from './DrawerNavigation';
import AnnouncementsScreen from '../screen/BottomTabScreen/AnnouncementsScreen';
import EventDetailsScreen from '../screen/stackScreen/EventDetailsScreen';
import AboutUsScreen from '../screen/stackScreen/AboutUsScreen';
import OurVisionScreen from '../screen/stackScreen/OurVisionScreen';
import AnnouncementDetailsScreen from '../screen/stackScreen/AnnouncementDetailsScreen';
import NotificationsScreen from '../screen/stackScreen/NotificationsScreen';
import ContactUsScreen from '../screen/stackScreen/ContactUsScreen';
import MemberRegistrationScreen from '../screen/stackScreen/MemberRegistrationScreen';
import ArticlesScreen from '../screen/stackScreen/ArticlesScreen';
import ArticleDetailsScreen from '../screen/stackScreen/ArticleDetailsScreen';
import GalleryScreen from '../screen/stackScreen/GalleryScreen';
import GalleryAlbumScreen from '../screen/stackScreen/GalleryAlbumScreen';
import LanguageSettingsScreen from '../screen/settings/LanguageSettingsScreen';
import FontTest from '../screen/FontTest';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator
    initialRouteName="DrawerNavigation"
      screenOptions={{headerShown: false}}>

      {/* <Stack.Screen
        name="SplashScreen"
        component={SplashScreen}
      /> */}

      <Stack.Screen
        name="DrawerNavigation"
        component={DrawerNavigation}
        
      />
      <Stack.Screen name="AboutUs" component={AboutUsScreen} />
<Stack.Screen name="OurVision" component={OurVisionScreen} />

<Stack.Screen
  name="Announcements"
  component={AnnouncementsScreen}
/>
<Stack.Screen name="Gallery" component={GalleryScreen} />
<Stack.Screen name="Articles" component={ArticlesScreen} />
<Stack.Screen name="ArticleDetails" component={ArticleDetailsScreen} />

<Stack.Screen name="ContactUs" component={ContactUsScreen} />
<Stack.Screen
  name="EventDetails"
  component={EventDetailsScreen}
/>
<Stack.Screen
  name="AnnouncementDetails"
  component={AnnouncementDetailsScreen}
   options={{headerShown: false}}
/>
<Stack.Screen
  name="Notifications"
  component={NotificationsScreen}
/>
<Stack.Screen
 name="MemberRegistrationScreen"
  component={MemberRegistrationScreen}
  options={{headerShown: false}}
  />
  <Stack.Screen
  name="GalleryAlbum"
  component={GalleryAlbumScreen}
/>
<Stack.Screen
  name="LanguageSettings"
  component={LanguageSettingsScreen}
  options={{
    headerShown: false,
  }}
/>

<Stack.Screen
  name="FontTest"
  component={FontTest}
  options={{
    headerShown: false,
  }}
/>

    </Stack.Navigator>
  );
};

export default StackNavigation;