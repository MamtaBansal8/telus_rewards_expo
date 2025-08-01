import { StyleSheet, Platform, StatusBar } from 'react-native';

const STATUSBAR_HEIGHT = StatusBar.currentHeight == 0 ? 50 : StatusBar.currentHeight;
const APPBAR_HEIGHT = Platform.OS === 'ios' ? 44 : 56;

const headerStyles = StyleSheet.create({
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
  iconContainer: {
    padding: 8,
  },
});

export default headerStyles;
