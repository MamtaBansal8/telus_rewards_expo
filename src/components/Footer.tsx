import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Footer: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.linksContainer}>
        <TouchableOpacity style={styles.linkItem}>
          <Text style={styles.linkText}>About TELUS Rewards</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkItem}>
          <Text style={styles.linkText}>Terms & Conditions</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkItem}>
          <Text style={styles.linkText}>Privacy Policy</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.copyright}>© 2025 TELUS Communications Inc.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#4B286D',
    padding: 24,
  },
  linksContainer: {
    marginBottom: 16,
  },
  linkItem: {
    paddingVertical: 8,
  },
  linkText: {
    color: '#fff',
    fontSize: 14,
  },
  copyright: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.8,
  },
});

export default Footer;
