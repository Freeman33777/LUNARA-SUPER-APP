import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';

type VehicleType = 'Okada' | 'Pragya' | 'Taxi';

const PRICING = {
  Okada: { booking: 1.50, perKm: 3.30, perMin: 0.20, minFare: 5.00 },
  Pragya: { booking: 2.00, perKm: 4.00, perMin: 0.20, minFare: 8.00 },
  Taxi: { booking: 2.50, perKm: 2.50, perMin: 0.30, minFare: 10.00 },
};

export default function RideScreen() {
  const [vehicleType, setVehicleType] = useState<VehicleType>('Pragya');
  const [distance, setDistance] = useState('4');
  const [time, setTime] = useState('12');

  const km = parseFloat(distance) || 0;
  const mins = parseFloat(time) || 0;
  const pricing = PRICING[vehicleType];
  const baseFare = Math.max(pricing.booking + (km * pricing.perKm) + (mins * pricing.perMin), pricing.minFare);
  const customerPays = baseFare * 1.05;
  const driverGets = baseFare * 0.95;
  const lunaraFee = Math.min(baseFare * 0.10, 27);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Rides</Text>
        <View style={styles.badge}><Text style={styles.badgeText}>?? Price Locked</Text></View>
      </View>
      <View style={styles.sec}>
        <Text style={styles.label}>Vehicle Type</Text>
        <View style={styles.row}>
          {(['Okada', 'Pragya', 'Taxi'] as VehicleType[]).map((t) => (
            <TouchableOpacity key={t} style={[styles.btn, vehicleType === t && styles.btnAct]} onPress={() => setVehicleType(t)}>
              <Text style={[styles.btnText, vehicleType === t && styles.btnTextAct]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={styles.sec}>
        <Text style={styles.label}>Distance (km)</Text>
        <TextInput style={styles.input} value={distance} onChangeText={setDistance} keyboardType= decimal-pad placeholderTextColor=#666 />
      </View>
      <View style={styles.sec}>
        <Text style={styles.label}>Time (minutes)</Text>
        <TextInput style={styles.input} value={time} onChangeText={setTime} keyboardType=decimal-pad placeholderTextColor=#666 />
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Price Breakdown</Text>
        <View style={styles.pRow}><Text style={styles.pLbl}>Base Fare</Text><Text style={styles.pVal}>GH?{baseFare.toFixed(2)}</Text></View>
        <View style={styles.pRow}><Text style={styles.pLbl}>Customer Pays</Text><Text style={styles.pValHi}>GH?{customerPays.toFixed(2)}</Text></View>
        <View style={styles.pRow}><Text style={styles.pLbl}>Driver Gets</Text><Text style={styles.pVal}>GH?{driverGets.toFixed(2)}</Text></View>
        <View style={styles.pRow}><Text style={styles.pLbl}>Lunara Fee</Text><Text style={styles.pVal}>GH?{lunaraFee.toFixed(2)}</Text></View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.shareBtn}><Text style={styles.shareText}>Share Trip</Text></TouchableOpacity>
        <TouchableOpacity style={styles.sosBtn}><Text style={styles.sosText}>SOS</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1D3A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60, paddingBottom: 20, paddingHorizontal: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF' },
  badge: { backgroundColor: '#2EC4B6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  badgeText: { color: '#0B1D3A', fontSize: 12, fontWeight: 'bold' },
  sec: { paddingHorizontal: 20, marginBottom: 20 },
  label: { fontSize: 14, color: '#FFFFFF', marginBottom: 8, fontWeight: '600' },
  row: { flexDirection: 'row', gap: 10 },
  btn: { flex: 1, backgroundColor: '#FFFFFF', padding: 14, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#0B1D3A' },
  btnAct: { backgroundColor: '#0B1D3A', borderColor: '#FFFFFF', borderWidth: 2 },
  btnText: { color: '#0B1D3A', fontSize: 16, fontWeight: '600' },
  btnTextAct: { color: '#FFFFFF' },
  input: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, fontSize: 18, color: '#0B1D3A', borderWidth: 1, borderColor: '#0B1D3A', fontWeight: '600' },
  card: { backgroundColor: '#FFFFFF', margin: 20, padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#0B1D3A' },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#0B1D3A', marginBottom: 16 },
  pRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  pLbl: { fontSize: 16, color: '#555555' },
  pVal: { fontSize: 16, color: '#0B1D3A', fontWeight: '600' },
  pValHi: { fontSize: 16, color: '#0B1D3A', fontWeight: 'bold' },
  actions: { flexDirection: 'row', paddingHorizontal: 20, paddingBottom: 40, gap: 10 },
  shareBtn: { flex: 1, backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#0B1D3A' },
  shareText: { color: '#0B1D3A', fontSize: 16, fontWeight: '600' },
  sosBtn: { backgroundColor: '#CE1126', padding: 16, borderRadius: 12, alignItems: 'center', width: 80 },
  sosText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
