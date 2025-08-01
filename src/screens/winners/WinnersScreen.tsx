import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const WinnersScreen = () => {
  const currentContests = [
    {
      name: 'Win a $250 Amazon Gift Card',
      closingDate: 'June 30, 2025',
      image: require('../../assets/Amazon_Gift_Card__1_.png'),
    },
    {
      name: 'Win a Dyson V11 Cordless Stick Vacuum',
      closingDate: 'June 30, 2025',
      image: require('../../assets/Dyson_Vacuum__1_.jpg'),
    },
    {
      name: 'Win a pair of Apple AirPods Max',
      closingDate: 'June 30, 2025',
      image: require('../../assets/Airpods_Max__1_.jpg'),
    },
  ];

  const testimonials = [
    {
      quote: "What an unexpected and incredible surprise to receive the 'Congratulations' email from Telus. Thank you so much! I think I've ever won anything and I'm so grateful to be the recipient of this gift card! Thanks for rewarding Telus Reward points last mo...",
      author: "Rosalinda",
      prize: "$500 Gift Certificate",
    },
    {
      quote: "I've been a longtime Telus customer and I was quite pleased with the introduction of the Rewards Program. I've enjoyed using my points to enter contests and just won the $1000 Gift Card draw. I'm very happy!",
      author: "Jared Major",
      prize: "$1000 Gift Certificate",
    },
    {
      quote: "Thank you so much to Telus for this opportunity to win a MacBook Air! I'm so incredibly grateful for this amazing prize!",
      author: "Phoebe and Agata-Peach Bunker",
      prize: "MacBook Air",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.heroSection}>
        <LinearGradient
          colors={['#4B286D', '#3C1F5A']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
        <Text style={styles.heroTitle}>Thousands of winners and counting</Text>
        <Text style={styles.heroSubtitle}>Be our next lucky winner</Text>
        <Text style={styles.heroDescription}>
          Thousands of TELUS Rewards customers have won prizes, ranging from VIP experiences, free latest tech, TELUS Services, sports tickets, and more.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current contests</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contestsContainer}
          pagingEnabled
          snapToInterval={width - 40}
          decelerationRate="fast"
        >
          {currentContests.map((contest, index) => (
            <View key={index} style={styles.contestItem}>
              <LinearGradient
                colors={['#FFFFFF', '#F0E6FF']}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />
              <View style={styles.imageContainer}>
                <Image source={contest.image} style={styles.contestImage} />
              </View>
              <View style={styles.contestInfo}>
                <Text style={styles.contestName} numberOfLines={2}>{contest.name}</Text>
                <Text style={styles.contestDate}>Closes: {contest.closingDate}</Text>
                <TouchableOpacity style={styles.enterButton}>
                  <Text style={styles.enterButtonText}>Log in to enter</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What our winners have to say</Text>
        {testimonials.map((testimonial, index) => (
          <View key={index} style={styles.testimonialItem}>
            <Text style={styles.testimonialQuote}>"{testimonial.quote}"</Text>
            <Text style={styles.testimonialAuthor}>{testimonial.author}</Text>
            <Text style={styles.testimonialPrize}>{testimonial.prize}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderRadius: 12,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  heroSection: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    height: height * 0.32,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: 'Arial',
  },
  heroSubtitle: {
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 16,
    fontFamily: 'Arial',
  },
  heroDescription: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
    fontFamily: 'Arial',
    lineHeight: Platform.select({ ios: 20, android: 24 }),
  },
  heroButton: {
    backgroundColor: '#2B8000',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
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
  heroButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  section: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4B286D',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  contestsContainer: {
    paddingLeft: 20,
  },
  contestItem: {
    width: width - 40,
    marginRight: 20,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(75, 40, 109, 0.1)',
    overflow: 'hidden',
    backgroundColor: 'transparent',
    ...Platform.select({
      ios: {
        shadowColor: '#4B286D',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  contestImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  contestInfo: {
    alignItems: 'center',
  },
  contestName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4B286D',
    marginBottom: 8,
    textAlign: 'center',
  },
  contestDate: {
    fontSize: 14,
    color: '#2B2C32',
    marginBottom: 16,
  },
  enterButton: {
    backgroundColor: '#2B8000',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
    alignSelf: 'center',
  },
  enterButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dropdownButton: {
    borderWidth: 1,
    borderColor: '#4B286D',
    padding: 10,
    borderRadius: 5,
  },
  dropdownButtonText: {
    color: '#4B286D',
  },
  testimonialItem: {
    backgroundColor: '#F2F2F2',
    padding: 15,
    marginHorizontal: 20,
    borderRadius: 10,
    marginBottom: 15,
  },
  testimonialQuote: {
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 10,
    lineHeight: Platform.select({ ios: 18, android: 20 }),
  },
  testimonialAuthor: {
    fontSize: Platform.select({ ios: 13, android: 14 }),
    fontWeight: 'bold',
  },
  testimonialPrize: {
    fontSize: Platform.select({ ios: 13, android: 14 }),
    color: '#666',
  },
});

export default WinnersScreen;
