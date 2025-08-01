import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Header from '../header/Header';
import DrawerContent from './DrawerContent';
import TabNavigator from '../TabNavigator';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        header: () => <Header />,
        drawerType: 'front',
        overlayColor: 'rgba(0,0,0,0.5)',
        drawerStyle: {
          backgroundColor: '#fff',
          paddingTop: 0,
          borderTopRightRadius: 20,
          borderBottomRightRadius: 20,
          overflow: 'hidden',
          width: '80%',
        },
      }}
    >
      <Drawer.Screen name="Mobility" component={TabNavigator} />
      <Drawer.Screen name="Internet" component={TabNavigator} />
      <Drawer.Screen name="TV & Entertainment" component={TabNavigator} />
      <Drawer.Screen name="Security & Smart Home" component={TabNavigator} />
      <Drawer.Screen name="Health" component={TabNavigator} />
      <Drawer.Screen name="TELUS Rewards" component={TabNavigator} />
      <Drawer.Screen name="Back to School Sale" component={TabNavigator} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
