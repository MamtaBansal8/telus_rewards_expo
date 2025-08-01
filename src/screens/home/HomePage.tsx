import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Image,
  Platform,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const HomePage: React.FC = () => {
  const [currentRewardsIndex, setCurrentRewardsIndex] = useState(0);
  const [currentTierIndex, setCurrentTierIndex] = useState(0);
  const insets = useSafeAreaInsets();

  const tierIcons = {
    Silver: require('../../assets/Silver_Tier.png'),
    Gold: require('../../assets/Gold_Tier.png'),
    Platinum: require('../../assets/Platinum_Tier.png'),
    Diamond: require('../../assets/Diamond_Tier.png'),
  };

  return (
    <View style={[styles.container, { backgroundColor: '#4B286D' }]}>
      <ScrollView 
        contentContainerStyle={[styles.contentContainer]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <LinearGradient
          colors={['#4B286D', '#3C1F5A']}
          style={styles.heroSection}
        >
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>TELUS REWARDS</Text>
            <Text style={styles.heroSubtitle}>Rewards that matter to you</Text>
            <Text style={styles.heroDescription}>
              Unlock a world of members-only perks and exclusive benefits that grow as you add more services.
            </Text>
            <TouchableOpacity style={styles.heroButton}>
              <Text style={styles.heroButtonText}>Unlock your benefits</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Get to know TELUS Rewards Section */}
        <View style={styles.getToKnowSection}>
          <Text style={styles.getToKnowTitle}>Get to know TELUS Rewards</Text>
          <Text style={styles.getToKnowDescription}>
            Enjoy exclusive perks and discounts from top brands, earn points on everyday services¹, and redeem them for bill credits, gift cards, contests, and more.
          </Text>
          
          <View style={styles.stepsContainer}>
            {/* Step 1 */}
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Log in to your account</Text>
                <Text style={styles.stepDescription}>
                  Sign in to your My TELUS account and navigate to TELUS Rewards.
                </Text>
              </View>
            </View>

            {/* Step 2 */}
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Earn points</Text>
                <Text style={styles.stepDescription}>
                  Based on your tier, enjoy earning points¹ and redeem them for exclusive rewards curated for you.
                </Text>
              </View>
            </View>

            {/* Step 3 */}
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Get rewarded</Text>
                <Text style={styles.stepDescription}>
                  Enjoy tier-based benefits, exclusive top brand discounts, and chances to win prizes from our Rewards catalogue.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* TELUS Rewards Section */}
        <View style={styles.rewardsSection}>
          <Text style={styles.rewardsTitle}>TELUS Rewards, curated for you</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.rewardsScroll}
            onScroll={(event) => {
              const contentOffset = event.nativeEvent.contentOffset.x;
              const viewSize = event.nativeEvent.layoutMeasurement.width;
              const newIndex = Math.round(contentOffset / viewSize);
              setCurrentRewardsIndex(newIndex);
            }}
            scrollEventThrottle={16}
            pagingEnabled
          >
            <View style={styles.rewardCard}>
              <Image source={require('../../assets/telus_perks.png')} style={styles.rewardImage} />
              <Text style={styles.rewardCardTitle}>My TELUS Perks</Text>
              <Text style={styles.rewardCardDescription}>
                Unlock TELUS-wide benefits like a free $40 Mobile Klinik screen protector service, complimentary MyPet care, and more – just by being with TELUS Rewards.
              </Text>
            </View>
            <View style={styles.rewardCard}>
              <Image source={require('../../assets/partner_perks.png')} style={styles.rewardImage} />
              <Text style={styles.rewardCardTitle}>My Partner Perks</Text>
              <Text style={styles.rewardCardDescription}>
                Enjoy partner perks, curated for TELUS Rewards members. Coming soon with our first partner, WestJet, bringing you exciting travel perks and more.
              </Text>
            </View>
            <View style={styles.rewardCard}>
              <Image source={require('../../assets/rewards_catalogue.png')} style={styles.rewardImage} />
              <Text style={styles.rewardCardTitle}>Rewards Catalogue</Text>
              <Text style={styles.rewardCardDescription}>
                Redeem points for 150+ catalogue items, including contests entries, bill credits, gift cards and more, plus enjoy discounts from everyday brands.
              </Text>
            </View>
          </ScrollView>
          <View style={styles.paginationDots}>
            {[0, 1, 2].map((index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  { backgroundColor: currentRewardsIndex === index ? '#4B286D' : '#E6E7E8' }
                ]}
              />
            ))}
          </View>
        </View>

        {/* xc Section */}
        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>Unlock Rewards</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.featuredScroll}
            contentContainerStyle={styles.featuredScrollContent}
            data={['Silver', 'Gold', 'Platinum', 'Diamond']}
            decelerationRate={Platform.OS === 'ios' ? 0 : 0.98}
            snapToInterval={Dimensions.get('window').width}
            snapToAlignment="center"
            renderItem={({item: tier, index}: {item: string; index: number}) => (
              <View key={tier} style={styles.tierCardWrapper}>
                <View style={styles.tierCard}>
                  <LinearGradient
                    colors={['#FFFFFF', '#F7F2FF']}
                    style={StyleSheet.absoluteFill}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                  />
                  <Image 
                    source={tierIcons[tier as keyof typeof tierIcons]}
                    style={styles.tierIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.tierName}>{tier} tier</Text>
                  <Text style={styles.tierServices}>{index + 1} TELUS Service{index > 0 ? 's' : ''}</Text>
                  <View style={styles.benefitsList}>
                    <Text style={styles.benefitText}>• Receive over ${(index + 1) * 150} in program value per year</Text>
                    <Text style={styles.benefitText}>• {index === 3 ? '8' : index === 2 ? '4' : index + 1} TELUS 1-day Roaming Pass{index > 0 ? 'es' : ''}</Text>
                    <Text style={styles.benefitText}>• Complimentary Mobile Klinik screen protector service{index > 0 ? ' and MyPet Vet Tech Consult' : ''}</Text>
                  </View>
                </View>
              </View>
            )}
            keyExtractor={(item: string) => item}
            onMomentumScrollEnd={(event: any) => {
              const contentOffset = event.nativeEvent.contentOffset.x;
              const viewSize = event.nativeEvent.layoutMeasurement.width;
              const newIndex = Math.round(contentOffset / viewSize);
              setCurrentTierIndex(newIndex);
            }}
            disableIntervalMomentum
            pagingEnabled
            getItemLayout={(data: any, index: number) => ({
              length: Dimensions.get('window').width,
              offset: Dimensions.get('window').width * index,
              index,
            })}
            initialNumToRender={3}
            maxToRenderPerBatch={3}
            windowSize={3}
          />
          <View style={styles.paginationDots}>
            {[0, 1, 2, 3].map((index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  { backgroundColor: currentTierIndex === index ? '#4B286D' : '#E6E7E8' }
                ]}
              />
            ))}
          </View>
        </View>

        {/* Bottom CTA Section */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Unlock your TELUS Rewards benefits today</Text>
          <Text style={styles.ctaSubtitle}>
            Enjoy rewards that matter to you, simply for being our valued customer.
          </Text>
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Access your Rewards</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    backgroundColor: '#fff',
  },
  heroSection: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#4B286D',
    marginBottom: 8,
  },
  heroContent: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 280,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif-medium' }),
  },
  heroSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  heroDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: Platform.select({ ios: 18, android: 20 }),
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  heroButton: {
    backgroundColor: '#2B8000',
    paddingHorizontal: Platform.select({ ios: 28, android: 32 }),
    paddingVertical: Platform.select({ ios: 12, android: 14 }),
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  heroButtonText: {
    color: '#FFFFFF',
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    fontSize: Platform.select({ ios: 16, android: 18 }),
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif-medium' }),
  },
  getToKnowSection: {
    paddingTop: 12,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  getToKnowTitle: {
    fontSize: Platform.select({ ios: 22, android: 24 }),
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#4B286D',
    marginBottom: 16,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif-medium' }),
  },
  getToKnowDescription: {
    fontSize: 16,
    color: '#2B2C32',
    lineHeight: Platform.select({ ios: 20, android: 24 }),
    marginBottom: 20,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  stepsContainer: {
    marginBottom: 8,
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#4B286D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    fontSize: Platform.select({ ios: 22, android: 24 }),
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#4B286D',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif-medium' }),
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: Platform.select({ ios: 16, android: 18 }),
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#2B2C32',
    marginBottom: 8,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif-medium' }),
  },
  stepDescription: {
    fontSize: Platform.select({ ios: 14, android: 16 }),
    color: '#2B2C32',
    lineHeight: Platform.select({ ios: 20, android: 24 }),
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  learnMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  learnMoreText: {
    fontSize: 18,
    color: '#2B8000',
    fontWeight: '600',
    marginRight: 8,
    fontFamily: Platform.select({ ios: 'Arial', android: 'sans-serif-medium' }),
  },
  learnMoreArrow: {
    fontSize: 18,
    color: '#2B8000',
    fontWeight: '600',
  },
  featuredSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2B2C32',
    marginBottom: 12,
  },
  featuredScroll: {
    overflow: 'visible',
  },
  featuredScrollContent: {
    paddingRight: 32,
  },
  featuredCard: {
    width: 200,
    backgroundColor: '#F7F7F7',
    borderRadius: 12,
    marginRight: 16,
    overflow: 'hidden',
  },
  cardImagePlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: '#E6E7E8',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2B2C32',
    margin: 12,
  },
  cardPoints: {
    fontSize: 14,
    color: '#4B286D',
    fontWeight: '500',
    marginHorizontal: 12,
    marginBottom: 12,
  },
  rewardsSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  rewardsTitle: {
    fontSize: 20,
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#4B286D',
    marginBottom: 16,
    textAlign: 'left',
  },
  rewardsScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  rewardCard: {
    width: Dimensions.get('window').width - 32,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginRight: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rewardImage: {
    width: '100%',
    height: Platform.select({ ios: undefined, android: 180 }),
    aspectRatio: 16 / 9,
    resizeMode: 'contain',
    borderRadius: 12,
    marginBottom: 16,
  },
  rewardCardTitle: {
    fontSize: Platform.select({ ios: 16, android: 18 }),
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#4B286D',
    marginBottom: 8,
  },
  rewardCardDescription: {
    fontSize: Platform.select({ ios: 13, android: 14 }),
    color: '#2B2C32',
    lineHeight: Platform.select({ ios: 18, android: 20 }),
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  tierCardWrapper: {
    width: Dimensions.get('window').width,
    paddingHorizontal: 16,
  },
  tierCard: {
    width: '100%',
    backgroundColor: 'transparent',
    borderRadius: 24,
    padding: 24,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  tierIcon: {
    width: 80,
    height: 80,
    marginBottom: 16,
    alignSelf: 'center',
  },
  tierName: {
    fontSize: Platform.select({ ios: 22, android: 24 }),
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#4B286D',
    textAlign: 'center',
    marginBottom: 8,
  },
  tierServices: {
    fontSize: Platform.select({ ios: 18, android: 20 }),
    fontWeight: '600',
    color: '#2B2C32',
    textAlign: 'center',
    marginBottom: 24,
  },
  benefitsList: {
    width: '100%',
    gap: 12,
  },
  benefitText: {
    fontSize: Platform.select({ ios: 14, android: 16 }),
    color: '#2B2C32',
    lineHeight: Platform.select({ ios: 20, android: 24 }),
  },
  ctaSection: {
    backgroundColor: '#4B286D',
    padding: 20,
    alignItems: 'center',
    marginTop: 12,
  },
  ctaTitle: {
    fontSize: Platform.select({ ios: 22, android: 24 }),
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  ctaSubtitle: {
    fontSize: Platform.select({ ios: 14, android: 16 }),
    color: '#fff',
    textAlign: 'center',
    marginBottom: 24,
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingHorizontal: Platform.select({ ios: 28, android: 32 }),
    paddingVertical: Platform.select({ ios: 14, android: 16 }),
    borderRadius: 30,
  },
  ctaButtonText: {
    color: '#4B286D',
    fontSize: Platform.select({ ios: 16, android: 18 }),
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
  },
});


export default HomePage;
