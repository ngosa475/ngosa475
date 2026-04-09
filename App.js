import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

const services = [
  {
    title: 'Instant Personal Loans',
    description: 'Apply for short-term and salary-backed loans directly from your phone.'
  },
  {
    title: 'Savings Goals',
    description: 'Create and track savings targets in ZMW for school fees, rent, or business growth.'
  },
  {
    title: 'Bill Payments',
    description: 'Pay ZESCO, water, and mobile bundles securely from your Quest wallet.'
  },
  {
    title: 'Branch & Agent Locator',
    description: 'Find nearby Quest Financial Services support points across Zambia.'
  }
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ExpoStatusBar style="light" />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerCard}>
          <Text style={styles.brand}>Quest Financial Services</Text>
          <Text style={styles.location}>Zambia</Text>
          <Text style={styles.tagline}>Smart, secure and inclusive financial services for everyone.</Text>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Open an Account</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Popular Services</Text>

        {services.map((service) => (
          <View key={service.title} style={styles.serviceCard}>
            <Text style={styles.serviceTitle}>{service.title}</Text>
            <Text style={styles.serviceDescription}>{service.description}</Text>
          </View>
        ))}

        <View style={styles.footerCard}>
          <Text style={styles.footerTitle}>Need help?</Text>
          <Text style={styles.footerText}>Call: +260 000 000 000</Text>
          <Text style={styles.footerText}>Email: support@questfinancial.co.zm</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A1F44'
  },
  container: {
    padding: 20,
    paddingBottom: 32,
    backgroundColor: '#F4F7FB'
  },
  headerCard: {
    backgroundColor: '#0A1F44',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800'
  },
  location: {
    color: '#FFD166',
    marginTop: 2,
    fontSize: 16,
    fontWeight: '600'
  },
  tagline: {
    color: '#D9E2F2',
    marginTop: 14,
    fontSize: 15,
    lineHeight: 22
  },
  primaryButton: {
    marginTop: 18,
    alignSelf: 'flex-start',
    backgroundColor: '#FFD166',
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 18
  },
  primaryButtonText: {
    color: '#0A1F44',
    fontWeight: '700',
    fontSize: 14
  },
  sectionTitle: {
    color: '#0A1F44',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E4EAF3'
  },
  serviceTitle: {
    color: '#0A1F44',
    fontSize: 16,
    fontWeight: '700'
  },
  serviceDescription: {
    color: '#3C4C66',
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20
  },
  footerCard: {
    marginTop: 8,
    borderRadius: 14,
    padding: 16,
    backgroundColor: '#E8EEF9'
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0A1F44'
  },
  footerText: {
    marginTop: 6,
    color: '#1E2C46',
    fontSize: 14
  }
});
