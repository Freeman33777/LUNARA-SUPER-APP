import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MoreScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>More Services</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardIcon}>📦</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>Parcel Delivery</Text>
          <Text style={styles.cardDesc}>Send and receive packages</Text>
        </View>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardIcon}>⚡</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>Utility Bills</Text>
          <Text style={styles.cardDesc}>Electricity, water & airtime</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#0A2342',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C0C0C0',
  },
  cardIcon: {
    fontSize: 36,
    marginRight: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0A2342',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 14,
    color: '#333333',
  },
});
