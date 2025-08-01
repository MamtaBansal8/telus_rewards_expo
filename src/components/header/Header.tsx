import React from 'react';
import { Image, View, TouchableOpacity } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import styles from './headerStyles';

type RootStackParamList = {
  Main: undefined;
  Cart: undefined;
};

type HeaderNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;


const Header = () => {
  const navigation = useNavigation<HeaderNavigationProp>();

  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity
        style={styles.iconContainer}
        onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      >
        <FontAwesome name="bars" size={24} color="#4B286D" />
      </TouchableOpacity>
      <Image
        source={require('../../assets/telus_logo.png')}
        style={styles.logo}
      />
      <TouchableOpacity style={styles.iconContainer} onPress={() => navigation.navigate('Cart')}>
        <FontAwesome name="shopping-cart" size={24} color="#4B286D" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
