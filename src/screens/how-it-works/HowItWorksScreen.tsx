import React, { useState, useRef } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions, Platform, Image, SafeAreaView } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Benefit {
  title: string;
  description: string;
  icon: string;
}

interface ScrollEvent {
  nativeEvent: {
    contentOffset: {
      x: number;
      y: number;
    };
    layoutMeasurement: {
      width: number;
      height: number;
    };
  };
}

const HowItWorksScreen = () => {
  const [activeTab, setActiveTab] = useState('Program benefits');
  const [currentPage, setCurrentPage] = useState(0);
  const flatListRef = useRef(null);

  const tabs = ['Program benefits', 'Eligible services', 'Earning & redeeming points'];

const benefits: Benefit[] = [
  {
    title: "Elevated tiers",
    description: "Achieve the next tier to unlock even more benefits.",
    icon: "star-o"
  },
  {
    title: "More ways to earn",
    description: "Earn points on your monthly bill and through bonus point offers.",
    icon: "dollar"
  },
  {
    title: "Redeem your way",
    description: "Use points on what matters most, including devices, experiences, and more.",
    icon: "gift"
  },
  {
    title: "Priority access",
    description: "Get early access to new TELUS products, devices, and special offers.",
    icon: "calendar-o"
  },
  {
    title: "Partner benefits",
    description: "Score partner-exclusive perks and discounts to save on everyday purchases.",
    icon: "handshake-o"
  },
  {
    title: "Premium service",
    description: "Receive premium service features and VIP experiences.",
    icon: "star-o"
  }
];

const earningRedeemingPoints = [
  {
    title: "My TELUS Perks",
    description: "Access exclusive benefits on TELUS-wide services, curated for you.",
    icon: "pencil-square-o"
  },
  {
    title: "Rewards Catalogue",
    description: "Redeem points for 150+ catalogue items, from gift cards to bill credits.",
    icon: "gift"
  },
  {
    title: "Discounts",
    description: "Enjoy savings on top brands, no points needed, just perks on us.",
    icon: "tag"
  }
];

const eligibleServices = [
  {
    title: "Mobility",
    description: "Stay connected with Unlimited plans† on our award-winning 5G network.",
    icon: "mobile",
    link: "Mobility Offers →"
  },
  {
    title: "Internet",
    description: "Experience lightning-fast home internet with unlimited data.",
    icon: "wifi",
    link: "Internet offers →"
  },
  {
    title: "Optik TV",
    description: "Customize your perfect bundle of streaming and live TV all in one plan.",
    icon: "television",
    link: "Optik TV offers →"
  },
  {
    title: "SmartHome Security",
    description: "Monitor and control from wherever you are with Canada's most trusted home security service.",
    icon: "shield",
    link: "SmartHome offers →"
  }
];

const renderBenefitItem = ({ item }: { item: Benefit }) => (
  <View style={styles.benefitCardWrapper}>
    <View style={styles.benefitCard}>
      <LinearGradient
        colors={['#FFFFFF', '#F0E6FF']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <View style={styles.benefitContent}>
      <View style={styles.iconContainer}>
        <FontAwesome name={item.icon} size={30} color="#4B286D" />
      </View>
      <Text style={styles.benefitTitle}>{item.title}</Text>
      <Text style={styles.benefitDescription}>{item.description}</Text>
      </View>
    </View>
  </View>
);

const renderEarningRedeemingItem = ({ item }: { item: typeof earningRedeemingPoints[0] }) => (
  <View style={styles.earningRedeemingCardWrapper}>
    <View style={styles.earningRedeemingCard}>
      <LinearGradient
        colors={['#FFFFFF', '#F0E6FF']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <View style={styles.benefitContent}>
        <View style={styles.iconContainer}>
          <FontAwesome name={item.icon} size={30} color="#4B286D" />
        </View>
        <Text style={styles.benefitTitle}>{item.title}</Text>
        <Text style={styles.benefitDescription}>{item.description}</Text>
      </View>
    </View>
  </View>
);

const renderEligibleServiceItem = ({ item }: { item: typeof eligibleServices[0] }) => (
  <View style={styles.serviceCardWrapper}>
    <View style={styles.serviceCard}>
      <LinearGradient
        colors={['#FFFFFF', '#F0E6FF']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <View style={styles.benefitContent}>
        <View style={styles.iconContainer}>
          <FontAwesome name={item.icon} size={30} color="#4B286D" />
        </View>
        <Text style={styles.benefitTitle}>{item.title}</Text>
        <Text style={styles.benefitDescription}>{item.description}</Text>
        <Text style={styles.serviceLink}>{item.link}</Text>
      </View>
    </View>
  </View>
);

  const handlePageChange = (event: ScrollEvent) => {
    const { contentOffset, layoutMeasurement } = event.nativeEvent;
    const pageNum = Math.floor(contentOffset.x / layoutMeasurement.width);
    setCurrentPage(pageNum);
  };

  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
      <View style={[styles.heroSection, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={['#4B286D', '#3C1F5A']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Get to know</Text>
          <Text style={styles.heroSubtitle}>TELUS Rewards</Text>
          <Text style={styles.heroDescription}>
            Rewards that matter to you. Unlock a world of members-only perks and exclusive benefits that grow as you add more services.
          </Text>
          <TouchableOpacity style={styles.heroButton}>
            <Text style={styles.heroButtonText}>Learn More</Text>
          </TouchableOpacity>
        </View>
        <Image
          source={require('../../assets/How_it_Works.png')}
          style={styles.heroImage}
          resizeMode="contain"
        />
      </View>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.tabContainer}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {activeTab === 'Program benefits' && (
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.headerText}>TELUS Rewards program benefits</Text>
            <Text style={styles.subHeaderText}>
              Enjoy tier-based benefits that elevate your everyday life and unlock exclusive rewards, curated for you.
            </Text>
          </View>
          <FlatList
            ref={flatListRef}
            data={benefits}
            renderItem={renderBenefitItem}
            keyExtractor={(item) => item.title}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handlePageChange}
            snapToInterval={Dimensions.get('window').width - 16}
            snapToAlignment="start"
            decelerationRate="fast"
            contentContainerStyle={styles.flatListContent}
            getItemLayout={(data, index) => ({
              length: Dimensions.get('window').width - 16,
              offset: (Dimensions.get('window').width - 16) * index,
              index,
            })}
            initialNumToRender={3}
            maxToRenderPerBatch={3}
            windowSize={3}
            contentInsetAdjustmentBehavior="never"
          />
          <View style={styles.pagination}>
            {benefits.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  currentPage === index && styles.paginationDotActive,
                ]}
              />
            ))}
          </View>
        </View>
      )}
      {activeTab === 'Eligible services' && (
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.headerText}>Tier qualifying TELUS services</Text>
            <Text style={styles.subHeaderText}>
              All it takes is one qualifying TELUS service to unlock exclusive rewards. More services mean more rewards, because your loyalty deserves something extraordinary.
            </Text>
          </View>
          <FlatList
            data={eligibleServices}
            renderItem={renderEligibleServiceItem}
            keyExtractor={(item) => item.title}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handlePageChange}
            snapToInterval={Dimensions.get('window').width}
            snapToAlignment="center"
            decelerationRate="fast"
            contentContainerStyle={styles.flatListContent}
            getItemLayout={(data, index) => ({
              length: Dimensions.get('window').width,
              offset: Dimensions.get('window').width * index,
              index,
            })}
            initialNumToRender={3}
            maxToRenderPerBatch={3}
            windowSize={3}
            contentInsetAdjustmentBehavior="never"
          />
          <View style={styles.pagination}>
            {eligibleServices.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  currentPage === index && styles.paginationDotActive,
                ]}
              />
            ))}
          </View>
        </View>
      )}
      {activeTab === 'Earning & redeeming points' && (
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.headerText}>Maximize your benefits</Text>
            <Text style={styles.subHeaderText}>
              Being with TELUS Rewards comes with rewards that matter to you.
            </Text>
          </View>
          <FlatList
            data={earningRedeemingPoints}
            renderItem={renderEarningRedeemingItem}
            keyExtractor={(item) => item.title}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handlePageChange}
            snapToInterval={Dimensions.get('window').width}
            snapToAlignment="center"
            decelerationRate="fast"
            contentContainerStyle={styles.flatListContent}
            getItemLayout={(data, index) => ({
              length: Dimensions.get('window').width,
              offset: Dimensions.get('window').width * index,
              index,
            })}
            initialNumToRender={3}
            maxToRenderPerBatch={3}
            windowSize={3}
            contentInsetAdjustmentBehavior="never"
          />
          <View style={styles.pagination}>
            {earningRedeemingPoints.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  currentPage === index && styles.paginationDotActive,
                ]}
              />
            ))}
          </View>
        </View>
      )}
      </ScrollView>
    </SafeAreaView>
  );
};

interface BenefitItemProps {
  title: string;
  description: string;
  icon: string;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#4B286D',
  },
  earningRedeemingCardWrapper: {
    width: Dimensions.get('window').width - 32,
    marginRight: 16,
    marginBottom: 20,
  },
  earningRedeemingCard: {
    width: '100%',
    height: 220,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: 'transparent',
    ...Platform.select({
      ios: {
        shadowColor: '#4B286D',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  serviceCardWrapper: {
    width: Dimensions.get('window').width - 32,
    marginRight: 16,
    marginBottom: 20,
  },
  serviceCard: {
    width: '100%',
    height: 220,
    padding: 24,
    paddingBottom:30,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: 'transparent',
    ...Platform.select({
      ios: {
        shadowColor: '#4B286D',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  serviceLink: {
    fontSize: 14,
    color: '#4B286D',
    fontWeight: '600',
    marginTop: 12,
  },
  benefitListContainer: {
    paddingHorizontal: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: '#F7F7F7',
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 12,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  activeTab: {
    backgroundColor: '#4B286D',
  },
  tabText: {
    color: '#4B286D',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  heroSection: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
    paddingHorizontal: 24,
  },
  heroContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20,
    paddingBottom: 12,
  },
  heroTitle: {
    fontSize: 36,
    marginTop: Platform.select({ ios: 15, android: -5 }),
    fontWeight: '300',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: Platform.select({ ios: 32, android: 36 }),
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  heroDescription: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: Platform.select({ ios: 20, android: 24 }),
    marginBottom: 24,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  heroButton: {
    backgroundColor: '#2B8000',
    paddingVertical: Platform.select({ ios: 10, android: 12 }),
    paddingHorizontal: Platform.select({ ios: 20, android: 24 }),
    borderRadius: 25,
    alignSelf: 'center',
  },
  heroButtonText: {
    color: '#FFFFFF',
    fontSize: Platform.select({ ios: 14, android: 16 }),
    fontWeight: '600',
  },
  heroImage: {
    width: '100%',
    height: 180,
    marginTop: 12,
    marginBottom: 20,
  },
  content: {
    paddingVertical: 20,
  },
  header: {
    marginBottom: 30,
    marginHorizontal:20
  },
  headerText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#4B286D',
    marginBottom: 10,
  },
  subHeaderText: {
    fontSize: Platform.select({ ios: 14, android: 16 }),
    color: '#2B2C32',
    lineHeight: Platform.select({ ios: 20, android: 24 }),
  },
  flatListContent: {
    paddingLeft: 16,
  },
  benefitCardWrapper: {
    width: Dimensions.get('window').width - 32,
    marginRight: 16,
  },
  benefitCard: {
    width: '100%',
    height: 220,
    padding: 24,
    marginBottom: 10,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: 'transparent',
    ...Platform.select({
      ios: {
        shadowColor: '#4B286D',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  benefitContent: {
    alignItems: 'center',
    width: '100%',
  },
  iconContainer: {
    width: 70,
    height: 70,
    backgroundColor: '#FFFFFF',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#4B286D',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  benefitTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4B286D',
    marginBottom: 12,
    fontFamily: 'Arial',
    textAlign: 'center',
  },
  benefitDescription: {
    fontSize: 16,
    color: '#2B2C32',
    fontFamily: 'Arial',
    textAlign: 'center',
    lineHeight: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E6E6E6',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: '#4B286D',
  },
});

export default HowItWorksScreen;
