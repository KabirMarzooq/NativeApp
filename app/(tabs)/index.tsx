import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons'; // For icons

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <Image
        source={require('../../assets/images/logo.png')} // <-- Local logo
        style={styles.logo}
      />

      {/* Title */}
      <Text style={styles.title}>Find & Hire Hand Workers</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Search for skilled plumbers, carpenters, electricians and more.
        Chat, hire, and pay securely!
      </Text>

      {/* Feature Highlights */}
      <View style={styles.featuresContainer}>
        <View style={styles.feature}>
          <Ionicons name="construct" size={28} color="#007BFF" />
          <Text style={styles.featureText}>Hire Skilled Workers</Text>
        </View>
        <View style={styles.feature}>
          <Ionicons name="chatbubble-ellipses" size={28} color="#007BFF" />
          <Text style={styles.featureText}>Chat Before You Hire</Text>
        </View>
        <View style={styles.feature}>
          <Ionicons name="wallet" size={28} color="#007BFF" />
          <Text style={styles.featureText}>Secure Wallet Payments</Text>
        </View>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryText}>Learn More</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#222',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
  },
  featuresContainer: {
    width: '100%',
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 30,
  },
  feature: {
    alignItems: 'center',
    marginVertical: 8,
    paddingHorizontal: 20,
  },
  featureText: {
    fontSize: 16,
    color: '#444',
    marginLeft: 10,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 15,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    paddingVertical: 15,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007BFF',
  },
  secondaryText: {
    color: '#007BFF',
    fontSize: 16,
    fontWeight: '500',
  },
});
