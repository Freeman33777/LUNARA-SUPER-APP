import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  formatAddressLine,
  useAddresses,
  type AddressLabel,
} from '../context/AddressContext';
import { BRAND, LIGHT_CARD_SHADOW } from './theme';

type Mode = 'list' | 'form';

const ADDRESS_LABELS: AddressLabel[] = ['Home', 'Work', 'Other'];

const LABEL_ICON: Record<AddressLabel, string> = {
  Home: '🏠',
  Work: '💼',
  Other: '📍',
};

const MUTED = '#333333';

export default function AddressBookScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { addresses, selectedAddressId, selectedAddress, addAddress, selectAddress } =
    useAddresses();
  const isCheckout = route.params?.source === 'checkout';

  const [mode, setMode] = useState<Mode>('list');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [streetArea, setStreetArea] = useState('');
  const [landmark, setLandmark] = useState('');
  const [label, setLabel] = useState<AddressLabel>('Home');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Every navigation to this screen passes a fresh requestId so it always
  // opens on the address list, not a stale form from an earlier visit.
  useEffect(() => {
    setMode('list');
    setError(null);
    setNotice(null);
  }, [route.params?.requestId]);

  const headerTitle =
    mode === 'form'
      ? 'Add New Address'
      : isCheckout
        ? 'Select Address'
        : 'My Addresses';

  const backLabel =
    mode === 'form'
      ? 'Back to saved addresses'
      : isCheckout
        ? 'Back to checkout'
        : 'Back to Profile';

  const handleBack = () => {
    if (mode === 'form') {
      setMode('list');
      setError(null);
      return;
    }
    navigation.navigate(isCheckout ? 'Food' : 'Profile');
  };

  const chooseAddress = (id: string) => {
    selectAddress(id);
    if (isCheckout) {
      navigation.navigate('Food');
      return;
    }
    setNotice('Delivery address updated.');
  };

  const openForm = () => {
    setFullName(selectedAddress.fullName);
    setPhone(selectedAddress.phone);
    setHouseNumber('');
    setStreetArea('');
    setLandmark('');
    setLabel('Home');
    setError(null);
    setNotice(null);
    setMode('form');
  };

  const useCurrentLocation = () => {
    addAddress({
      label: 'Other',
      fullName: selectedAddress.fullName,
      phone: selectedAddress.phone,
      houseNumber: 'Current Location',
      streetArea: 'Boadi, Kumasi',
      landmark: 'GPS pin · ±15 m',
    });
    if (isCheckout) {
      navigation.navigate('Food');
      return;
    }
    setNotice('Current location added and selected.');
  };

  const saveAddress = () => {
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedHouse = houseNumber.trim();
    const trimmedStreet = streetArea.trim();

    if (!trimmedName || !trimmedPhone || !trimmedHouse || !trimmedStreet) {
      setError(
        'Please fill in Full Name, Phone Number, House Number and Street / Area.',
      );
      return;
    }

    addAddress({
      label,
      fullName: trimmedName,
      phone: trimmedPhone,
      houseNumber: trimmedHouse,
      streetArea: trimmedStreet,
      landmark: landmark.trim(),
    });

    if (isCheckout) {
      navigation.navigate('Food');
      return;
    }

    setMode('list');
    setError(null);
    setNotice('New address saved and selected.');
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel={backLabel}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{headerTitle}</Text>
          <View style={styles.iconSpacer} />
        </View>
      </View>

      {mode === 'form' ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.formContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <Text style={styles.fieldLabel}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="e.g. Ama Mensah"
            placeholderTextColor={BRAND.muted}
            autoCapitalize="words"
            accessibilityLabel="Full Name"
          />

          <Text style={styles.fieldLabel}>Phone Number (required)</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="e.g. 055 123 4567"
            placeholderTextColor={BRAND.muted}
            keyboardType="phone-pad"
            accessibilityLabel="Phone Number"
          />
          <Text style={styles.fieldHelp}>Rider will call this number.</Text>

          <Text style={styles.fieldLabel}>House Number</Text>
          <TextInput
            style={styles.input}
            value={houseNumber}
            onChangeText={setHouseNumber}
            placeholder="e.g. House 14"
            placeholderTextColor={BRAND.muted}
            accessibilityLabel="House Number"
          />

          <Text style={styles.fieldLabel}>Street / Area</Text>
          <TextInput
            style={styles.input}
            value={streetArea}
            onChangeText={setStreetArea}
            placeholder="e.g. Asokwa, Kumasi"
            placeholderTextColor={BRAND.muted}
            autoCapitalize="words"
            accessibilityLabel="Street / Area"
          />

          <Text style={styles.fieldLabel}>Landmark</Text>
          <TextInput
            style={styles.input}
            value={landmark}
            onChangeText={setLandmark}
            placeholder="e.g. Near Asokwa Junction"
            placeholderTextColor={BRAND.muted}
            accessibilityLabel="Landmark"
          />

          <Text style={styles.fieldLabel}>Label</Text>
          <View style={styles.labelRow}>
            {ADDRESS_LABELS.map((item) => {
              const selected = label === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.labelChip,
                    selected && styles.labelChipActive,
                  ]}
                  onPress={() => setLabel(item)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  aria-checked={selected}
                  accessibilityLabel={`${item} address label`}
                >
                  <Text
                    style={[
                      styles.labelChipText,
                      selected && styles.labelChipTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={saveAddress}
            accessibilityRole="button"
            accessibilityLabel="Save Address"
          >
            <Text style={styles.primaryButtonText}>Save Address</Text>
          </TouchableOpacity>
          <Text style={styles.formHint}>
            We'll use this address for your next delivery.
          </Text>
        </ScrollView>
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.lead}>
            {isCheckout
              ? 'Choose where your order should be delivered.'
              : 'Manage your saved delivery addresses.'}
          </Text>

          {notice ? (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>✓ {notice}</Text>
            </View>
          ) : null}

          {addresses.map((address) => {
            const selected = address.id === selectedAddressId;
            return (
              <TouchableOpacity
                key={address.id}
                style={[
                  styles.addressCard,
                  selected && styles.addressCardSelected,
                ]}
                activeOpacity={0.8}
                onPress={() => chooseAddress(address.id)}
                accessibilityRole="button"
                accessibilityLabel={`${address.label} address: ${formatAddressLine(address)}. ${
                  selected ? 'Selected' : 'Set as delivery address'
                }`}
              >
                <View style={styles.addressIconTile}>
                  <Text style={styles.addressEmoji}>
                    {LABEL_ICON[address.label]}
                  </Text>
                </View>
                <View style={styles.addressInfo}>
                  <View style={styles.addressTopLine}>
                    <View style={styles.labelPill}>
                      <Text style={styles.labelPillText}>{address.label}</Text>
                    </View>
                    {selected ? (
                      <View style={styles.selectedPill}>
                        <Text style={styles.selectedPillText}>
                          ✓ Selected
                        </Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.addressLine}>
                    {formatAddressLine(address)}
                  </Text>
                  {address.landmark ? (
                    <Text style={styles.addressLandmark}>
                      {address.landmark}
                    </Text>
                  ) : null}
                  <Text style={styles.addressRecipient}>
                    {address.fullName} · {address.phone}
                  </Text>
                </View>
                {isCheckout ? <Text style={styles.chevron}>›</Text> : null}
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={openForm}
            accessibilityRole="button"
            accessibilityLabel="Add New Address"
          >
            <Text style={styles.primaryButtonText}>+ Add New Address</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.gpsButton}
            onPress={useCurrentLocation}
            accessibilityRole="button"
            accessibilityLabel="Use Current Location (GPS)"
          >
            <Text style={styles.gpsButtonText}>
              📍 Use Current Location (GPS)
            </Text>
          </TouchableOpacity>

          {!isCheckout ? (
            <Text style={styles.footnote}>
              Tap an address to set it as your default delivery address.
            </Text>
          ) : null}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BRAND.white },
  scroll: { flex: 1, backgroundColor: BRAND.white },

  header: {
    backgroundColor: BRAND.navy,
    paddingTop: 56,
    paddingHorizontal: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: BRAND.white,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 24,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: BRAND.white,
    fontSize: 22,
    fontWeight: '800',
  },
  iconSpacer: { width: 42, height: 42 },

  lead: {
    fontSize: 13,
    lineHeight: 19,
    color: MUTED,
    marginBottom: 12,
  },
  notice: {
    backgroundColor: '#E8EAF0',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C0C0C0',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  noticeText: {
    color: BRAND.ink,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: BRAND.border,
    padding: 12,
    marginBottom: 10,
    ...LIGHT_CARD_SHADOW,
  },
  addressCardSelected: { borderColor: BRAND.gold },
  addressIconTile: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: BRAND.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  addressEmoji: { fontSize: 21 },
  addressInfo: { flex: 1, minWidth: 0 },
  addressTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  labelPill: {
    backgroundColor: BRAND.navy,
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  labelPillText: {
    color: BRAND.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  selectedPill: {
    backgroundColor: BRAND.goldSoft,
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  selectedPillText: {
    color: BRAND.navy,
    fontSize: 10,
    fontWeight: '800',
  },
  addressLine: {
    color: BRAND.ink,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 5,
  },
  addressLandmark: { color: MUTED, fontSize: 12, marginTop: 2 },
  addressRecipient: { color: MUTED, fontSize: 11, marginTop: 3 },
  chevron: { color: MUTED, fontSize: 24, fontWeight: '600', marginLeft: 6 },

  primaryButton: {
    backgroundColor: BRAND.gold,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 18,
  },
  primaryButtonText: { color: BRAND.white, fontSize: 16, fontWeight: '800' },
  gpsButton: {
    backgroundColor: BRAND.gold,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  gpsButtonText: { color: BRAND.white, fontSize: 15, fontWeight: '800' },
  footnote: {
    color: MUTED,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 14,
    lineHeight: 17,
  },

  // Add address form
  formContent: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 28 },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: BRAND.ink,
    marginTop: 14,
    marginBottom: 6,
  },
  fieldHelp: {
    color: MUTED,
    fontSize: 11,
    marginTop: 5,
  },
  input: {
    backgroundColor: BRAND.page,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BRAND.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: BRAND.ink,
  },
  labelRow: { flexDirection: 'row', gap: 8 },
  labelChip: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: BRAND.page,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: BRAND.border,
    paddingVertical: 10,
  },
  labelChipActive: { backgroundColor: BRAND.gold, borderColor: BRAND.gold },
  labelChipText: { color: BRAND.ink, fontSize: 13, fontWeight: '600' },
  labelChipTextActive: { color: BRAND.white, fontWeight: '800' },
  errorBox: {
    backgroundColor: '#E8EAF0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 10,
  },
  errorText: { color: '#0A2342', fontSize: 12, fontWeight: '600', lineHeight: 18 },
  formHint: {
    color: MUTED,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 12,
  },
});
