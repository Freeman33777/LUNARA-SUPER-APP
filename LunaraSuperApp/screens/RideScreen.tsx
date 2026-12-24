import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';

type VehicleType = 'Okada' | 'Pragya' | 'Taxi';

interface VehiclePricing {
  booking: number;
  perKm: number;
  perMin: number;
  minFare: number;
}

const PRICING: Record<VehicleType, VehiclePricing> = {
  Okada: { booking: 1.50, perKm: 3.30, perMin: 0.20, minFare: 5.00 },
  Pragya: { booking: 2.00, perKm: 4.00, perMin: 0.20, minFare: 8.00 },
  Taxi: { booking: 2.50, perKm: 2.50, perMin: 0.30, minFare: 10.00 },
};

const LUNARA_FEE_CAP = 27;

export default function RideScreen() {
  const [vehicleType, setVehicleType] = useState<VehicleType>('Pragya');
  const [distance, setDistance] = useState('4');
  const [time, setTime] = useState('12');

  const calculatePrice = () => {
    const km = parseFloat(distance) || 0;
    const mins = parseFloat(time) || 0;
    const pricing = PRICING[vehicleType];

    const baseFare = pricing.booking + (km * pricing.perKm) + (mins * pricing.perMin);
    const finalBaseFare = Math.max(baseFare, pricing.minFare);

    const customerPays = finalBaseFare * 1.05;
    const driverGets = finalBaseFare * 0.95;
    const lunaraFee = Math.min(finalBaseFare * 0.10, LUNARA_FEE_CAP);

    return {
      baseFare: finalBaseFare,
      customerPays,
      driverGets,
      lunaraFee,
    };
  };

  const price = calculatePrice();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Ride</Text>
        <View style={styles.priceLockedBadge}>
          <Text style={styles.priceLockedText}>🔒 Price Locked</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Vehicle Type</Text>
        <View style={styles.vehicleOptions}>
          {(['Okada', 'Pragya', 'Taxi'] as VehicleType[]).map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.vehicleButton,
                vehicleType === type && styles.vehicleButtonActive,
              ]}
              onPress={() => setVehicleType(type)}
            >
              <Text style={[
                styles.vehicleButtonText,
                vehicleType === type && styles.vehicleButtonTextActive,
              ]}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Distance (km)</Text>
        <TextInput
          style={styles.input}
          value={distance}
          onChangeText={setDistance}
          keyboardType="decimal-pad"
          placeholder="0"
          placeholderTextColor="#C0C8D8"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Time (minutes)</Text>
        <TextInput
          style={styles.input}
          value={time}
          onChangeText={setTime}
          keyboardType="decimal-pad"
          placeholder="0"
          placeholderTextColor="#C0C8D8"
        />
      </View>

      <View style={styles.pricingCard}>
        <Text style={styles.pricingTitle}>Price Breakdown</Text>
        
        <View style={styles.pricingRow}>
          <Text style={styles.pricingLabel}>Base Fare</Text>
          <Text style={styles.pricingValue}>GH₵{price.baseFare.toFixed(2)}</Text>
        </View>

        <View style={styles.pricingRow}>
          <Text style={styles.pricingLabel}>Customer Pays</Text>
          <Text style={styles.pricingValueHighlight}>GH₵{price.customerPays.toFixed(2)}</Text>
        </View>

        <View style={styles.pricingRow}>
          <Text style={styles.pricingLabel}>Driver Gets</Text>
          <Text style={styles.pricingValue}>GH₵{price.driverGets.toFixed(2)}</Text>
        </View>

        <View style={styles.pricingRow}>
          <Text style={styles.pricingLabel}>Lunara Fee</Text>
          <Text style={styles.pricingValue}>GH₵{price.lunaraFee.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareButtonText}>Share Trip</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sosButton}>
          <Text style={styles.sosButtonText}>SOS</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1E3C',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#C0C8D8',
  },
  priceLockedBadge: {
    backgroundColor: '#2EC4B6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  priceLockedText: {
    color: '#0A1E3C',
    fontSize: 12,
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#C0C8D8',
    marginBottom: 8,
  },
  vehicleOptions: {
    flexDirection: 'row',
    gap: 10,
  },
  vehicleButton: {
    flex: 1,
    backgroundColor: '#0A1E3C',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C0C8D8',
  },
  vehicleButtonActive: {
    backgroundColor: '#C0C8D8',
    borderColor: '#C0C8D8',
  },
  vehicleButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  vehicleButtonTextActive: {
    color: '#0A1E3C',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    color: '#0A1E3C',
    borderWidth: 1,
    borderColor: '#C0C8D8',
  },
  pricingCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#C0C8D8',
  },
  pricingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0A1E3C',
    marginBottom: 16,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#C0C8D8',
  },
  pricingLabel: {
    fontSize: 16,
    color: '#C0C8D8',
  },
  pricingValue: {
    fontSize: 16,
    color: '#0A1E3C',
    fontWeight: '600',
  },
  pricingValueHighlight: {
    fontSize: 16,
    color: '#2EC4B6',
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 10,
  },
  shareButton: {
    flex: 1,
    backgroundColor: '#0A1E3C',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C0C8D8',
  },
  shareButtonText: {
    color: '#C0C8D8',
    fontSize: 16,
    fontWeight: '600',
  },
  sosButton: {
    backgroundColor: '#CE1126',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: 80,
  },
  sosButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
