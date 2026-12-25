import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CARD_SHADOW, COLORS } from './theme';

type VehicleType = 'Okada' | 'Pragya' | 'Taxi';

interface VehiclePricing {
  booking: number;
  perKm: number;
  perMin: number;
  minFare: number;
}

/**
 * Locked Lunara fare rules. Do not change these rates:
 * Base fare = booking + (km × perKm) + (minutes × perMin), floored at minFare.
 */
const PRICING: Record<VehicleType, VehiclePricing> = {
  Okada: { booking: 1.50, perKm: 3.30, perMin: 0.20, minFare: 5.00 },
  Pragya: { booking: 2.00, perKm: 4.00, perMin: 0.20, minFare: 8.00 },
  Taxi: { booking: 2.50, perKm: 2.50, perMin: 0.30, minFare: 10.00 },
};

const LUNARA_FEE_CAP = 27;

const VEHICLES: { type: VehicleType; icon: string; blurb: string }[] = [
  { type: 'Okada', icon: '🏍️', blurb: 'Motorbike' },
  { type: 'Pragya', icon: '🛺', blurb: 'Tricycle' },
  { type: 'Taxi', icon: '🚕', blurb: 'Comfort car' },
];

const money = (value: number) => `GH₵${value.toFixed(2)}`;

const formatAmount = (value: number) =>
  Number.isInteger(value) ? String(value) : value.toFixed(2);

export default function RideScreen() {
  const [vehicleType, setVehicleType] = useState<VehicleType>('Pragya');
  const [distance, setDistance] = useState('4');
  const [time, setTime] = useState('12');

  const calculatePrice = () => {
    const km = Math.max(parseFloat(distance) || 0, 0);
    const mins = Math.max(parseFloat(time) || 0, 0);
    const pricing = PRICING[vehicleType];

    const distanceCharge = km * pricing.perKm;
    const timeCharge = mins * pricing.perMin;
    const rawBaseFare = pricing.booking + distanceCharge + timeCharge;
    const baseFare = Math.max(rawBaseFare, pricing.minFare);

    const customerPays = baseFare * 1.05;
    const driverGets = baseFare * 0.95;
    const lunaraFee = Math.min(baseFare * 0.10, LUNARA_FEE_CAP);

    return {
      km,
      mins,
      booking: pricing.booking,
      distanceCharge,
      timeCharge,
      rawBaseFare,
      baseFare,
      customerPays,
      driverGets,
      lunaraFee,
      minFareApplied: rawBaseFare < pricing.minFare,
    };
  };

  const price = calculatePrice();
  const pricing = PRICING[vehicleType];

  const shareTrip = () => {
    Alert.alert(
      'Share Trip',
      `${vehicleType} · ${formatAmount(price.km)} km · ${formatAmount(price.mins)} min\n` +
        `Locked fare: ${money(price.customerPays)}`,
    );
  };

  const sendSOS = () => {
    Alert.alert(
      'Emergency SOS',
      'Call Ghana emergency services on 112. Your live trip location will be shared with your emergency contacts.',
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.eyebrow}>LUNARA RIDES</Text>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Rides</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🔒 Price Locked</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>Fair, upfront fares across Kumasi.</Text>
      </View>

      <Text style={styles.sectionLabel}>Choose your ride</Text>
      <View style={styles.vehicleRow}>
        {VEHICLES.map((vehicle) => {
          const isActive = vehicleType === vehicle.type;
          return (
            <TouchableOpacity
              key={vehicle.type}
              accessibilityRole="button"
              accessibilityLabel={`Select ${vehicle.type} ride`}
              accessibilityState={{ selected: isActive }}
              style={[styles.vehicleCard, isActive && styles.vehicleCardActive]}
              onPress={() => setVehicleType(vehicle.type)}
            >
              {isActive ? (
                <View style={styles.checkBadge}>
                  <Text style={styles.checkBadgeText}>✓</Text>
                </View>
              ) : null}
              <Text style={styles.vehicleIcon}>{vehicle.icon}</Text>
              <Text style={styles.vehicleName}>{vehicle.type}</Text>
              <Text style={styles.vehicleBlurb}>{vehicle.blurb}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.cardTitle}>Trip details</Text>
        <View style={styles.fieldRow}>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Distance</Text>
            <View style={styles.inputWrap}>
              <TextInput
                style={styles.input}
                value={distance}
                onChangeText={setDistance}
                keyboardType="decimal-pad"
                placeholder="0"
                placeholderTextColor={COLORS.muted}
                selectionColor={COLORS.teal}
                accessibilityLabel="Distance in kilometres"
              />
              <Text style={styles.unit}>km</Text>
            </View>
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Time</Text>
            <View style={styles.inputWrap}>
              <TextInput
                style={styles.input}
                value={time}
                onChangeText={setTime}
                keyboardType="decimal-pad"
                placeholder="0"
                placeholderTextColor={COLORS.muted}
                selectionColor={COLORS.teal}
                accessibilityLabel="Trip time in minutes"
              />
              <Text style={styles.unit}>min</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.priceCard}>
        <View style={styles.priceHeader}>
          <Text style={styles.cardTitle}>Price Breakdown</Text>
          <View style={styles.vehicleTag}>
            <Text style={styles.vehicleTagText}>{vehicleType}</Text>
          </View>
        </View>

        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>Booking fee</Text>
          <Text style={styles.breakdownValue}>{money(price.booking)}</Text>
        </View>
        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>
            Distance · {formatAmount(price.km)} km × {money(pricing.perKm)}
          </Text>
          <Text style={styles.breakdownValue}>{money(price.distanceCharge)}</Text>
        </View>
        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>
            Time · {formatAmount(price.mins)} min × {money(pricing.perMin)}
          </Text>
          <Text style={styles.breakdownValue}>{money(price.timeCharge)}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.breakdownRow}>
          <View style={styles.flexLabel}>
            <Text style={styles.baseLabel}>Base Fare</Text>
            <Text style={styles.helperText}>
              {price.minFareApplied
                ? `Minimum fare ${money(pricing.minFare)} applied`
                : 'Booking + distance + time'}
            </Text>
          </View>
          <Text style={styles.baseValue}>{money(price.baseFare)}</Text>
        </View>

        <View style={styles.payoffRow}>
          <View style={styles.flexLabel}>
            <Text style={styles.payoffLabel}>Customer Pays</Text>
            <Text style={styles.payoffHint}>Includes 5% service charge</Text>
          </View>
          <Text style={styles.payoffValue}>{money(price.customerPays)}</Text>
        </View>

        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>Driver Gets</Text>
          <Text style={styles.breakdownValue}>{money(price.driverGets)}</Text>
        </View>
        <View style={[styles.breakdownRow, styles.lastRow]}>
          <Text style={styles.breakdownLabel}>
            Lunara Fee · capped at {money(LUNARA_FEE_CAP)}
          </Text>
          <Text style={styles.breakdownValue}>{money(price.lunaraFee)}</Text>
        </View>
      </View>

      <Text style={styles.formulaNote}>
        Fare = booking fee + (km × per km) + (min × per min), never less than the
        minimum fare.
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          accessibilityRole="button"
          style={styles.shareBtn}
          onPress={shareTrip}
        >
          <Text style={styles.shareText}>Share Trip</Text>
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityRole="button"
          style={styles.sosBtn}
          onPress={sendSOS}
        >
          <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { paddingBottom: 32 },
  header: {
    backgroundColor: COLORS.navy,
    paddingTop: 60,
    paddingBottom: 22,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 16,
  },
  eyebrow: {
    color: COLORS.teal,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { fontSize: 32, fontWeight: '800', color: COLORS.onNavy },
  subtitle: { color: COLORS.onNavyMuted, fontSize: 14, marginTop: 8 },
  badge: {
    backgroundColor: COLORS.teal,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: { color: COLORS.navy, fontSize: 12, fontWeight: '700' },

  sectionLabel: {
    color: COLORS.ink,
    fontSize: 16,
    fontWeight: '700',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  vehicleRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, marginBottom: 18 },
  vehicleCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    ...CARD_SHADOW,
  },
  vehicleCardActive: { borderColor: COLORS.navy, borderWidth: 3 },
  checkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBadgeText: { color: COLORS.white, fontSize: 12, fontWeight: '800' },
  vehicleIcon: { fontSize: 30, marginBottom: 6 },
  vehicleName: { color: COLORS.ink, fontSize: 16, fontWeight: '800' },
  vehicleBlurb: { color: COLORS.muted, fontSize: 11, marginTop: 2 },

  detailsCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 18,
    borderRadius: 18,
    ...CARD_SHADOW,
  },
  cardTitle: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  fieldRow: { flexDirection: 'row', gap: 12, marginTop: 14 },
  field: { flex: 1, minWidth: 0 },
  fieldLabel: {
    fontSize: 13,
    color: COLORS.muted,
    fontWeight: '600',
    marginBottom: 6,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 12,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.ink,
  },
  unit: { color: COLORS.muted, fontSize: 13, fontWeight: '600', marginLeft: 6 },

  priceCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 18,
    ...CARD_SHADOW,
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  vehicleTag: {
    backgroundColor: COLORS.tealSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  vehicleTagText: { color: COLORS.green, fontSize: 12, fontWeight: '700' },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 7,
  },
  breakdownLabel: {
    flex: 1,
    paddingRight: 10,
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 19,
  },
  breakdownValue: { fontSize: 15, color: COLORS.ink, fontWeight: '700' },
  flexLabel: { flex: 1, paddingRight: 10 },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 6 },
  baseLabel: { fontSize: 16, color: COLORS.ink, fontWeight: '800' },
  helperText: { fontSize: 11, color: COLORS.muted, marginTop: 2 },
  baseValue: { fontSize: 18, color: COLORS.ink, fontWeight: '800' },
  payoffRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginVertical: 8,
  },
  payoffLabel: { color: COLORS.ink, fontSize: 15, fontWeight: '700' },
  payoffHint: { color: COLORS.muted, fontSize: 11, marginTop: 2 },
  payoffValue: { color: COLORS.ink, fontSize: 22, fontWeight: '800' },
  lastRow: { borderTopWidth: 1, borderTopColor: COLORS.border, marginTop: 2 },

  formulaNote: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    paddingHorizontal: 22,
    marginTop: 12,
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 16,
    gap: 10,
  },
  shareBtn: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    ...CARD_SHADOW,
  },
  shareText: { color: COLORS.ink, fontSize: 16, fontWeight: '700' },
  sosBtn: {
    backgroundColor: COLORS.red,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    width: 80,
    ...CARD_SHADOW,
  },
  sosText: { color: COLORS.white, fontSize: 16, fontWeight: '800' },
});
