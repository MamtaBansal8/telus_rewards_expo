import React from 'react';
import { View, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import HomePage from '../screens/home/HomePage';
import HowItWorksScreen from '../screens/how-it-works/HowItWorksScreen';
import FAQScreen from '../screens/faq/FAQScreen';
import WinnersScreen from '../screens/winners/WinnersScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#4B286D',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: Platform.select({
          android: {
            paddingBottom: 50,
            height: 80,
          },
          ios: {
            paddingBottom: 0,
            height: 70,
          },
        }),
        headerShown: false,
      }}>
      <Tab.Screen
        name="Home"
        component={HomePage}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <FontAwesome name="home" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="How It Works"
        component={HowItWorksScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <FontAwesome name="question-circle" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="FAQ"
        component={FAQScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <FontAwesome name="info-circle" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Winners"
        component={WinnersScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <FontAwesome name="trophy" size={size} color={color} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
