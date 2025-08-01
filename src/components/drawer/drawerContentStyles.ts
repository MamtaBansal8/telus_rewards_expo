import { StyleSheet, Platform } from 'react-native';

const drawerContentStyles = StyleSheet.create({
  drawerContent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 0,
    marginHorizontal: 0,
  },
  drawerHeader: {
    backgroundColor: '#4B286D',
    marginHorizontal: -20,
    paddingVertical: 40,
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerProfileIcon: {
    width: 70,
    height: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  headerRewardsText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: Platform.select({ ios: '500', android: '600' }),
    fontFamily: 'Arial',
  },
  headerLoginText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
    marginTop: 4,
    fontFamily: 'Arial',
  },
  drawerItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  drawerItemIcon: {
    width: 50,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  drawerItemText: {
    flex: 1,
    color: '#2B2C32',
    fontSize: 16,
    fontWeight: Platform.select({ ios: '400', android: '500' }),
    fontFamily: 'Arial',
  },
  drawerItemChevron: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default drawerContentStyles;
