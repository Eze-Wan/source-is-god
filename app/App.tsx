import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';

import { PrayerScreen } from './src/screens/PrayerScreen';
import { DevotionScreen } from './src/screens/DevotionScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { PrayerIcon, DevotionIcon, ExploreIcon, ProfileIcon } from './src/components/icons';

const Tab = createBottomTabNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            paddingBottom: 18,
            paddingTop: 6,
            height: 72,
            marginBottom: 12,
          },
          tabBarLabelStyle: {
            fontFamily: 'Inter_500Medium',
            fontSize: 12,
          },
          tabBarActiveTintColor: '#DC2626',
          tabBarInactiveTintColor: '#9CA3AF',
        }}
      >
        <Tab.Screen
          name="Prayer"
          component={PrayerScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <PrayerIcon 
                size={24} 
                color={color} 
                filled={focused} 
              />
            ),
          }}
        />
        <Tab.Screen
          name="Devotion"
          component={DevotionScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <DevotionIcon 
                size={24} 
                color={color} 
                filled={focused} 
              />
            ),
          }}
        />
        <Tab.Screen
          name="Explore"
          component={ExploreScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <ExploreIcon 
                size={24} 
                color={color} 
                filled={focused} 
              />
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <ProfileIcon 
                size={24} 
                color={color} 
                filled={focused} 
              />
            ),
          }}
        />
      </Tab.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
