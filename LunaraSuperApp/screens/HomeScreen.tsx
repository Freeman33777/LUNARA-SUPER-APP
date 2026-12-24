import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good afternoon, Boss</Text>
        <View style={styles.locationRow}>
          <Text style={styles.location}>📍 Kumasi</Text>
          <TouchableOpacity style={styles.walletBadge} onPress={() => navigation.navigate('Wallet')}>
            <Text style={styles.walletBalance}>GH₵0.00</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchBar}
          placeholder="Where do you want to go?"
          placeholderTextColor="#0A2342"
        />
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.bigButton} onPress={() => navigation.navigate('Rides')}>
          <Text style={styles.buttonIcon}>🚗</Text>
          <Text style={styles.buttonText}>Ride</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bigButton} onPress={() => navigation.navigate('Food')}>
          <Text style={styles.buttonIcon}>🍔</Text>
          <Text style={styles.buttonText}>Food</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bigButton} onPress={() => navigation.navigate('Shop')}>
          <Text style={styles.buttonIcon}>🛒</Text>
          <Text style={styles.buttonText}>Shop</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bigButton} onPress={() => navigation.navigate('Tourism')}>
          <Text style={styles.buttonIcon}>🏛️</Text>
          <Text style={styles.buttonText}>Tourism</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bigButton} onPress={() => navigation.navigate('Wallet')}>
          <Text style={styles.buttonIcon}>💳</Text>
          <Text style={styles.buttonText}>Wallet</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bigButton} onPress={() => navigation.navigate('More')}>
          <Text style={styles.buttonIcon}>•••</Text>
          <Text style={styles.buttonText}>More</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.nearYouSection}>
        <Text style={styles.sectionTitle}>Near You in Kumasi</Text>
        
        <TouchableOpacity style={styles.placeCard} onPress={() => navigation.navigate('Shop')}>
          <Text style={styles.placeIcon}>🏪</Text>
          <View style={styles.placeInfo}>
            <Text style={styles.placeName}>Kejetia Market</Text>
            <Text style={styles.placeDistance}>2.5 km away</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.placeCard} onPress={() => navigation.navigate('Tourism')}>
          <Text style={styles.placeIcon}>🎓</Text>
          <View style={styles.placeInfo}>
            <Text style={styles.placeName}>KNUST</Text>
            <Text style={styles.placeDistance}>4.2 km away</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.placeCard} onPress={() => navigation.navigate('Shop')}>
          <Text style={styles.placeIcon}>🏢</Text>
          <View style={styles.placeInfo}>
            <Text style={styles.placeName}>Adum</Text>
            <Text style={styles.placeDistance}>1.8 km away</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A2342',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  location: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  walletBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  walletBalance: {
    color: '#0A2342',
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  searchBar: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    fontSize: 16,
    color: '#0A2342',
    borderWidth: 1,
    borderColor: '#0A2342',
  },
  buttonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  bigButton: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#0A2342',
  },
  buttonIcon: {
    fontSize: 36,
    marginBottom: 8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0A2342',
  },
  nearYouSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  placeCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#0A2342',
  },
  placeIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  placeInfo: {
    flex: 1,
  },
  placeName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0A2342',
    marginBottom: 4,
  },
  placeDistance: {
    fontSize: 14,
    color: '#0A2342',
  },
});


