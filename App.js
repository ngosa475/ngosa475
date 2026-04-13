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

const products = [
  {
    name: 'Approved Order Finance',
    subtitle: 'For suppliers with verified local purchase orders',
    highlight: 'Up to 85% pre-financing',
    action: 'Apply Now'
  },
  {
    name: 'Invoice Discounting',
    subtitle: 'Convert approved invoices into working capital',
    highlight: 'Fast payout within 24-48 hrs',
    action: 'Discount Invoice'
  },
  {
    name: 'Advance Loans',
    subtitle: 'Bridge cashflow gaps with flexible repayment terms',
    highlight: 'Transparent rates',
    action: 'Get Advance'
  }
];

const premiumFeatures = [
  'Priority review for verified suppliers',
  'Contract and invoice document vault',
  'Dedicated relationship officer support',
  'Real-time disbursement and repayment tracking'
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ExpoStatusBar style="dark" />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroCard}>
          <Text style={styles.brand}>Quest Financial Services</Text>
          <Text style={styles.country}>Zambia</Text>
          <Text style={styles.heroTitle}>Business Money. Premium Experience.</Text>
          <Text style={styles.heroSubtitle}>
            Inspired by the smooth MTN mobile style, redesigned for a top-tier financial institution.
          </Text>

          <View style={styles.badgeRow}>
            <Text style={styles.badge}>Approved Orders Welcome</Text>
            <Text style={styles.badge}>Supplier Priority</Text>
          </View>

          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Start in 3 Minutes</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Funding Products</Text>

        {products.map((item) => (
          <View key={item.name} style={styles.productCard}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productSubtitle}>{item.subtitle}</Text>
            <Text style={styles.productHighlight}>{item.highlight}</Text>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>{item.action}</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.premiumCard}>
          <Text style={styles.premiumTitle}>Quest Premium for Suppliers</Text>
          {premiumFeatures.map((feature) => (
            <Text key={feature} style={styles.featureItem}>
              • {feature}
            </Text>
          ))}
        </View>

        <View style={styles.supportCard}>
          <Text style={styles.supportTitle}>Need support with an approved order?</Text>
          <Text style={styles.supportText}>Call: +260 000 000 000</Text>
          <Text style={styles.supportText}>Email: premium@questfinancial.co.zm</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const MTN_YELLOW = '#FFCB05';
const MTN_BLUE = '#0033A1';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F8FC'
  },
  container: {
    padding: 20,
    paddingBottom: 32,
    backgroundColor: '#F6F8FC'
  },
  heroCard: {
    backgroundColor: MTN_YELLOW,
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4
  },
  brand: {
    color: MTN_BLUE,
    fontSize: 24,
    fontWeight: '900'
  },
  country: {
    color: MTN_BLUE,
    marginTop: 2,
    fontSize: 15,
    fontWeight: '600'
  },
  heroTitle: {
    color: '#0A1633',
    marginTop: 14,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 30
  },
  heroSubtitle: {
    color: '#1E2C46',
    marginTop: 10,
    fontSize: 14,
    lineHeight: 21
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14
  },
  badge: {
    backgroundColor: '#FFFFFF',
    color: MTN_BLUE,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '700'
  },
  primaryButton: {
    marginTop: 18,
    alignSelf: 'flex-start',
    backgroundColor: MTN_BLUE,
    borderRadius: 999,
    paddingVertical: 11,
    paddingHorizontal: 18
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14
  },
  sectionTitle: {
    color: '#0F244D',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DFE7F5'
  },
  productName: {
    color: '#0F244D',
    fontSize: 16,
    fontWeight: '800'
  },
  productSubtitle: {
    color: '#304768',
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20
  },
  productHighlight: {
    marginTop: 10,
    color: MTN_BLUE,
    fontWeight: '700',
    fontSize: 13
  },
  secondaryButton: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: '#E7EEFF',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14
  },
  secondaryButtonText: {
    color: MTN_BLUE,
    fontWeight: '700',
    fontSize: 13
  },
  premiumCard: {
    marginTop: 6,
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#0F244D'
  },
  premiumTitle: {
    color: MTN_YELLOW,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8
  },
  featureItem: {
    color: '#E9F0FF',
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20
  },
  supportCard: {
    marginTop: 12,
    borderRadius: 14,
    padding: 16,
    backgroundColor: '#EAF0FF'
  },
  supportTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F244D'
  },
  supportText: {
    marginTop: 6,
    color: '#1E2C46',
    fontSize: 14
  }
});
