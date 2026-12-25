import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TourismScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tourism & Attractions</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardIcon}>👑</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>Manhyia Palace Museum</Text>
          <Text style={styles.cardDesc}>Kumasi - Seat of the Asantehene</Text>
        </View>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardIcon}>🌊</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>Lake Bosomtwe</Text>
          <Text style={styles.cardDesc}>Ashanti Region - Scenic meteorite lake</Text>
        </View>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardIcon}>🏰</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>Cape Coast Castle</Text>
          <Text style={styles.cardDesc}>Central Region - Historic coastal fort</Text>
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
