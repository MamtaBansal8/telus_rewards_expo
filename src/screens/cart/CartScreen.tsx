import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Platform,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Main: undefined;
  Cart: undefined;
};

type CartScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Cart'>;

const STATUSBAR_HEIGHT = StatusBar.currentHeight == 0 ? 50 : StatusBar.currentHeight;
const APPBAR_HEIGHT = Platform.OS === 'ios' ? 44 : 56;

const CartScreen = () => {
  const navigation = useNavigation<CartScreenNavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Custom Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <FontAwesome name="chevron-left" size={24} color="#4B286D" />
        </TouchableOpacity>
        <Image
          source={require('../../assets/telus_logo.png')}
          style={styles.logo}
        />
        <View style={styles.placeholder} />
      </View>

      {/* Empty Cart Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Cart</Text>
        <Text style={styles.emptyText}>
          Your cart is currently empty. Start exploring our latest products and services.
        </Text>
        <TouchableOpacity 
          style={styles.continueButton}
          onPress={() => navigation.navigate('Main')}
        >
          <Text style={styles.continueButtonText}>Continue shopping</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#fff',
    height: APPBAR_HEIGHT + (STATUSBAR_HEIGHT || 0),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: STATUSBAR_HEIGHT,
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  logo: {
    width: 110,
    height: 50,
    resizeMode: 'contain',
  },
  backButton: {
    padding: 8,
    width: 40,
  },
  placeholder: {
    width: 40,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  noticeBanner: {
    backgroundColor: '#F5F5F5',
    padding: 16,
  },
  noticeText: {
    fontSize: 16,
    color: '#2B2C32',
    lineHeight: Platform.select({ ios: 20, android: 24 }),
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#4B286D',
    marginBottom: 24,
  },
  emptyText: {
    fontSize: 18,
    color: '#2B2C32',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: Platform.select({ ios: 24, android: 28 }),
  },
  continueButton: {
    backgroundColor: '#2B8000',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 24,
    width: '100%',
    maxWidth: 400,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: Platform.select({ ios: 16, android: 18 }),
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    textAlign: 'center',
  },
  bottomMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F5F5F5',
  },
  messageText: {
    flex: 1,
    fontSize: 24,
    color: '#4B286D',
    fontWeight: Platform.select({ ios: '500', android: '600' }),
    marginRight: 16,
  },
  messageIcon: {
    marginLeft: 16,
  },
});

export default CartScreen;
