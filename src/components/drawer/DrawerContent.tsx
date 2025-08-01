import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView, DrawerContentComponentProps } from '@react-navigation/drawer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import styles from './drawerContentStyles';

interface NestedMenuItemProps {
  label: string;
  icon: string;
  onPress: () => void;
}

const NestedMenuItem = ({ label, icon, onPress }: NestedMenuItemProps) => (
  <TouchableOpacity
    style={[styles.drawerItemContainer, { paddingLeft: 66 }]}
    onPress={onPress}
  >
    <View style={styles.drawerItemIcon}>
      <FontAwesome name={icon} size={24} color="#4B286D" />
    </View>
    <Text style={styles.drawerItemText}>{label}</Text>
    <View style={styles.drawerItemChevron}>
      <FontAwesome name="chevron-right" size={16} color="#CCCCCC" />
    </View>
  </TouchableOpacity>
);

function getIcon(routeName: string) {
  switch (routeName) {
    case 'Mobility':
      return <FontAwesome name="mobile" size={24} color="#4B286D" />;
    case 'Internet':
      return <FontAwesome name="wifi" size={24} color="#4B286D" />;
    case 'TV & Entertainment':
      return <FontAwesome name="television" size={24} color="#4B286D" />;
    case 'Security & Smart Home':
      return <FontAwesome name="lock" size={24} color="#4B286D" />;
    case 'Health':
      return <FontAwesome name="heartbeat" size={24} color="#4B286D" />;
    case 'TELUS Rewards':
      return <FontAwesome name="gift" size={24} color="#4B286D" />;
    case 'Back to School Sale':
      return <FontAwesome name="graduation-cap" size={24} color="#4B286D" />;
    default:
      return <FontAwesome name="circle" size={24} color="#4B286D" />;
  }
}

const DrawerContent = (props: DrawerContentComponentProps) => {
  const [expandedMenu, setExpandedMenu] = React.useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  const renderNestedMenus = (parentMenu: string) => {
    switch (parentMenu) {
      case 'Mobility':
        return (
          <>
            <NestedMenuItem label="Shop" icon="shopping-cart" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Save" icon="tag" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Learn" icon="book" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      case 'Internet':
        return (
          <>
            <NestedMenuItem label="Shop" icon="shopping-cart" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Learn" icon="book" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Manage" icon="cog" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      case 'TV & Entertainment':
        return (
          <>
            <NestedMenuItem label="Explore Optik TV" icon="tv" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="What to Watch" icon="play-circle" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Explore Stream+" icon="play" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Explore Gaming" icon="gamepad" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      case 'Security & Smart Home':
        return (
          <>
            <NestedMenuItem label="SmartEnergy" icon="bolt" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="SmartHome Security" icon="shield" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Online Security" icon="lock" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Custom Home" icon="home" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      case 'Health':
        return (
          <>
            <NestedMenuItem label="Virtual Healthcare" icon="user-md" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Virtual Pet Care" icon="paw" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Virtual Pharmacy" icon="medkit" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      default:
        return null;
    }
  };

  const hasNestedMenu = (routeName: string) => {
    return ['Mobility', 'Internet', 'TV & Entertainment', 'Security & Smart Home', 'Health'].includes(routeName);
  };

  const showChevron = (routeName: string) => {
    return hasNestedMenu(routeName) || (!['TELUS Rewards', 'Back to School Sale'].includes(routeName));
  };

  return (
    <DrawerContentScrollView 
      {...props} 
      style={styles.drawerContent}
      contentContainerStyle={{ paddingHorizontal: 0 }}
    >
      <View style={styles.drawerHeader}>
        <View style={styles.headerProfileIcon}>
          <FontAwesome name="user" size={30} color="#fff" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerRewardsText}>TELUS Rewards</Text>
          <TouchableOpacity onPress={() => props.navigation.navigate('Login')}>
            <Text style={styles.headerLoginText}>Log in / Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
      {props.state.routes.map((route) => (
        <React.Fragment key={route.key}>
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={() => hasNestedMenu(route.name) ? toggleMenu(route.name) : props.navigation.navigate(route.name)}
          >
            <View style={styles.drawerItemIcon}>
              {getIcon(route.name)}
            </View>
            <Text style={styles.drawerItemText}>{route.name}</Text>
            {showChevron(route.name) && (
              <View style={styles.drawerItemChevron}>
                {hasNestedMenu(route.name) ? (
                  <FontAwesome 
                    name={expandedMenu === route.name ? "chevron-down" : "chevron-right"} 
                    size={16} 
                    color="#CCCCCC" 
                  />
                ) : (
                  <FontAwesome name="chevron-right" size={16} color="#CCCCCC" />
                )}
              </View>
            )}
          </TouchableOpacity>
          {expandedMenu === route.name && renderNestedMenus(route.name)}
        </React.Fragment>
      ))}
    </DrawerContentScrollView>
  );
};


export default DrawerContent;
