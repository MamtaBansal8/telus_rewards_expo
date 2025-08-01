import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Animated,
  LayoutAnimation,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface FAQItem {
  question: string;
  answer: string;
}

const redeemingPoints: FAQItem[] = [
  {
    question: "What can I redeem my TELUS Rewards points for?",
    answer: "Visit our TELUS Rewards catalogue to explore a constantly growing selection of rewards, including gift cards, contests, TELUS bill credits, charitable donations, and more."
  },
  {
    question: "Can I use my points for donations to charity?",
    answer: "Yes, TELUS Rewards allows you to donate points to TELUS Friendly Future Foundation to support more than 500 local charities across Canada each year. Visit the Rewards catalogue to see available donation options. Kindly note that no tax receipts are remitted."
  },
  {
    question: "Can I redeem points for bill credits?",
    answer: "Yes, you can redeem TELUS Rewards points for bill credits to help lower your monthly TELUS bill. Check the Rewards catalogue for available bill credit options."
  },
  {
    question: "Can I see my TELUS Rewards transaction history?",
    answer: "Yes, you can view a detailed history of your earned and redeemed points on the \"Rewards activity\" section of your TELUS Rewards account."
  },
  {
    question: "What if I can't find the catalogue item I'm looking for?",
    answer: "The TELUS Rewards catalogue is updated regularly, and is subject to change without notice at any time. Some rewards are available in limited quantities on a first-come, first-served basis. Please keep checking telus.com/my-rewards for the latest updates."
  },
  {
    question: "How long does it take to receive my gift card?",
    answer: "Most rewards are digital and are delivered within 24-48 hours."
  },
  {
    question: "What happens if I didn't receive my gift card?",
    answer: "Please first, double-check your 'Redemption history' to confirm the redemption was successful. If it was, check your email inbox, spam, and trash folders for the gift card email."
  },
  {
    question: "Are there any restrictions on using my redeemed rewards?",
    answer: "Some rewards may have specific terms and conditions, including expiration dates or usage restrictions. Please review the information of each reward before redeeming."
  },
  {
    question: "How can I pull up my old redemption codes?",
    answer: "You can find your past redemption codes in the 'Redemption history' section of your TELUS Rewards portal. Simply locate the redeemed item and click 'View digital code' to see your gift card code and the link to the partner website for redemption."
  },
  {
    question: "How long does it take to receive my contest prize?",
    answer: "If shipping is required, an estimated delivery timeframe will be provided at the time of winning. If you still haven't received it, please use the TELUS chatbot for further assistance."
  },
  {
    question: "Do I have to pay for shipping?",
    answer: "If a reward is being shipped to you, TELUS will cover the cost of shipping."
  },
  {
    question: "Can I refund or exchange a reward after redeeming points?",
    answer: "No, all redemptions are final and cannot be refunded or exchanged once the points have been used."
  },
  {
    question: "Can I combine my points with another TELUS Rewards member?",
    answer: "No, TELUS Rewards points cannot be combined, transferred, or pooled between different accounts."
  }
];

const earningPoints: FAQItem[] = [
  {
    question: "How do I earn points in the TELUS Rewards program?",
    answer: "You can earn points automatically when you have two or more qualifying TELUS services. Points are awarded based on your TELUS bill, so as long as you're subscribed to qualifying TELUS services, you'll continue to accumulate TELUS Rewards points. Points may be awarded separately based on your Home Services and Mobility billing cycle. For more information on the point accumulation rates, please refer to the Program Benefits on the TELUS Rewards How It Works page."
  },
  {
    question: "Are there opportunities to earn points outside of my monthly TELUS bill?",
    answer: "Yes, members in the TELUS Rewards program can earn points by completing certain activities with their TELUS account. Some opportunities to earn additional points include:\n\n• Refer friends and family to TELUS (exclusive to AB/BC) - Earn up to 250,000 points. Learn more and sign up today.\n• Join the TELUS Change for Good program - Earn 3,000 points by enrolling through your My TELUS billing page. Learn more and sign up today.\n\nTo start earning TELUS Rewards points, you must first activate your TELUS Rewards account by logging in at telus.com/rewards. Earning opportunities may change from time to time and new opportunities are introduced regularly, so we encourage our members to opt-in to marketing messages to stay updated on the latest ways to collect more points."
  },
  {
    question: "How do I know how many TELUS Rewards points I've earned?",
    answer: "View your points balance anytime on your TELUS Rewards account dashboard."
  },
  {
    question: "How do I earn TELUS Rewards points through referring my friends and family?",
    answer: "You can earn up to 250,000 TELUS Rewards points when you refer friends and family to TELUS (exclusive to AB/BC):\n\n1. Share your unique referral link via text, email or social media.\n2. Your friend signs up for a new Home Services plan: Internet, Optik TV, Home Phone, SmartHome Security, or SmartHub using your unique referral link. They have approximately six weeks to complete the referral or take action for it to be valid.\n3. Get rewarded! After your friend's service is installed and confirmed, you will receive 50,000 TELUS Rewards points for every product they sign up for. Learn more and sign up today."
  },
  {
    question: "How do I earn TELUS Rewards points through TELUS SmartEnergy?",
    answer: "TELUS SmartEnergy customers participating in energy savings events opt in their eligible devices to earn TELUS Coins within the SmartHome+ app which convert to TELUS Rewards points automatically at the end of each day. The TELUS Rewards points earned through energy savings events will be added to your TELUS Rewards account. 1,000 TELUS Coins is equal to 1 TELUS Reward point. TELUS Rewards points can be redeemed for contest entries, gift cards, charitable donations and more. To learn more about TELUS SmartEnergy, click here."
  },
  {
    question: "How long does it take for points to be awarded to my TELUS Rewards account?",
    answer: "Points may take up to one month to appear in your TELUS Rewards account after your qualifying TELUS bill payment or qualifying activity."
  },
  {
    question: "Will I earn points for prepaid TELUS Mobility services?",
    answer: "No, TELUS Rewards points are not awarded for prepaid TELUS Mobility services. The program is available for qualifying TELUS Home Services and postpaid TELUS Mobility customers."
  },
  {
    question: "Can I earn TELUS Rewards points on my TELUS business accounts?",
    answer: "TELUS Rewards is currently available only for TELUS home services accounts. Business accounts are not qualifying to earn TELUS Rewards points at this time."
  },
  {
    question: "Can I earn TELUS Rewards points on multiple TELUS accounts under my name?",
    answer: "No, TELUS Rewards is tied to your unique profile, not individual accounts. All TELUS services under your name, including those with different Billing Account Numbers (BANs) and addresses, are linked to a single TELUS Rewards account."
  }
];

const programInformation: FAQItem[] = [
  {
    question: "What is the TELUS Rewards program?",
    answer: "The TELUS Rewards Program is a loyalty program designed to thank our valued customers for choosing TELUS. As a member, you'll unlock a world of exclusive, members-only perks, and exclusive benefits that grow as you add more qualifying TELUS services. Enjoy discounts, special offers, and earn points that can be redeemed for gift cards, contest entries, and more through the TELUS Rewards catalogue."
  },
  {
    question: "Is it free to join this program?",
    answer: "Yes, joining is completely free. There are no fees or charges, just enjoy the benefits of the TELUS Rewards program. All you need is one qualifying TELUS service to get started."
  },
  {
    question: "Who can participate?",
    answer: "TELUS Rewards is available to members that have at least one qualifying TELUS service, where applicable. To view the full list of qualifying services and criteria, visit the How it Works page."
  },
  {
    question: "How do I activate my TELUS Rewards account?",
    answer: "1. Log in to your account\nSign in to your My TELUS account and navigate to TELUS Rewards. Review and accept the Terms and Conditions.\n\n2. Earn points\nBased on your tier, enjoy earning points1 and redeem them for exclusive rewards curated for you.\n\n3. Get rewarded\nEnjoy tier-based benefits, exclusive top brand discounts, and chances to win prizes from our Rewards catalogue."
  },
  {
    question: "What services are qualifying for TELUS Rewards?",
    answer: "To be qualified for TELUS Rewards, you must have at least one of the following TELUS services:\n\n• Postpaid TELUS Mobility Account\n• Internet (High Speed, PureFibre, Smart Hub)\n• Optik TV\n• SmartHome Security (SmartEnergy)\n\nMultiple plans of the same qualifying TELUS service, including but not limited to multiple mobility plans, will be treated as a single qualifying TELUS service for the purposes of program eligibility and tier status qualification."
  },
  {
    question: "What additional benefits do I get with TELUS Rewards?",
    answer: "As a TELUS Rewards member, you can enjoy exclusive benefits and partner offers valued at up to over $600 per year, such as:\n\n• Mobile Klinik 15% discount and complimentary $40 screen protector service (ProtectionPro)\n• Complimentary contest entries\n• Complimentary Video On Demand rental credit\n• Complimentary TELUS 1-day Roaming Passes\n• Complimentary TELUS Health MyPet Vet Tech Consults\n\nStay engaged and opt-in to marketing messages to ensure you never miss out on new exciting offers, including future partner benefits and exclusive deals! Keep an eye out for updates on upcoming rewards and benefits.\n\nTo view more information about the detailed tier benefits, please visit the How it Works page."
  },
  {
    question: "What are some free benefits I can get immediately by activating my TELUS Rewards account?",
    answer: "When you activate TELUS Rewards, you can access exclusive discounts from popular brands anytime, no points required. This gives you immediate access to savings on a wide selection of products and services.\n\nBe sure to check out the TELUS Rewards catalogue regularly to explore the latest offers."
  },
  {
    question: "What do I get as a loyal TELUS Rewards member on my anniversary?",
    answer: "As a TELUS Rewards member, you'll be celebrated during your anniversary month! Your anniversary month is based on your TELUS Rewards activation date. You'll be invited to spin the wheel to win contest entries for a chance to win exclusive prizes. Look out for an email from us during your anniversary month, or check the TELUS Rewards portal to discover your chance to participate and win."
  },
  {
    question: "Can I have multiple TELUS Rewards accounts?",
    answer: "Your TELUS Rewards account is linked to your My TELUS profile, and each profile can have only one TELUS Rewards account, regardless of how many service accounts are connected. Your tier and benefits will be aggregated from all accounts linked to your My TELUS profile."
  },
  {
    question: "Can I transfer my TELUS Rewards points to another account?",
    answer: "No, TELUS Rewards points are non-transferable and must be redeemed by the account holder."
  },
  {
    question: "What happens if I move up or down a tier in the TELUS Rewards program?",
    answer: "Your account changes will reflect in your TELUS Rewards account within 24 hours. You can also check your tier status and tier benefits in the TELUS Rewards portal or access it easily through your My Rewards Wallet."
  },
  {
    question: "What happens to my TELUS Rewards account if I cancel my TELUS services?",
    answer: "If you cancel your TELUS services, your TELUS Rewards account will be automatically deactivated on the same day your TELUS service ends, and you will no longer be able to access it. However, you have a 90-day grace period to re-activate your account by subscribing to a qualifying TELUS service. If reactivated within this period, your previously earned points will be restored. Otherwise, you will no longer be eligible for the TELUS Reward program and your points will expire in 90 after service cancellation."
  },
  {
    question: "What are the privacy and communication rules?",
    answer: "TELUS is committed to protecting your privacy and ensuring your personal information is handled securely. For details on how we collect, use, and protect your data, please see TELUS' Privacy Commitment here."
  },
  {
    question: "Why do different users in my household who have linked their TELUS service(s) see different tier qualifying services on their TELUS Rewards Eligible Services section?",
    answer: "Each person with a TELUS Rewards account sees eligible services based on what's linked to their individual account. Even if multiple accounts are linked under one household, each login reflects only that user's specific plan and services on the TELUS Rewards Eligible Services section. They see the total cumulative points of all the accounts linked."
  }
];

const FAQScreen = () => {
  const [activeTab, setActiveTab] = useState('Program information');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const tabs = ['Program information', 'Earning points', 'Redeeming points'];

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const renderFAQItem = (item: FAQItem, index: number) => {
    const isExpanded = expandedIndex === index;
    return (
      <View style={styles.faqItem} key={index}>
        <TouchableOpacity
          style={styles.questionContainer}
          onPress={() => toggleExpand(index)}
        >
          <Text style={styles.question}>{item.question}</Text>
          <FontAwesome
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={16}
            color="#4B286D"
          />
        </TouchableOpacity>
        {isExpanded && (
          <View style={styles.answerContainer}>
            <Text style={styles.answer}>{item.answer}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Frequently Asked Questions</Text>
      </View>
      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.content}>
        {activeTab === 'Program information' && (
          <View>
            {programInformation.map((item, index) => renderFAQItem(item, index))}
          </View>
        )}
        {activeTab === 'Earning points' && (
          <View>
            {earningPoints.map((item, index) => renderFAQItem(item, index))}
          </View>
        )}
        {activeTab === 'Redeeming points' && (
          <View>
            {redeemingPoints.map((item, index) => renderFAQItem(item, index))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerContainer: {
    backgroundColor: '#4B286D',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F7F7F7',
    width: '100%',
  },
  tab: {
    flex: 1,
    paddingVertical: Platform.select({ ios: 14, android: 16 }),
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#E6E6E6',
  },
  activeTab: {
    backgroundColor: '#FFFFFF',
    borderBottomColor: '#4B286D',
  },
  tabText: {
    color: '#2B2C32',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  activeTabText: {
    color: '#4B286D',
    fontWeight: '600',
  },
  content: {
    padding: 20,
  },
  faqItem: {
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  question: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#4B286D',
    marginRight: 16,
  },
  answerContainer: {
    padding: 16,
    paddingTop: 0,
  },
  answer: {
    fontSize: 14,
    color: '#2B2C32',
    lineHeight: Platform.select({ ios: 18, android: 20 }),
  },
});

export default FAQScreen;
