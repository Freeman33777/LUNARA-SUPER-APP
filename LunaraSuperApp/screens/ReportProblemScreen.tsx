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
import { BRAND, LIGHT_CARD_SHADOW } from './theme';

const PROBLEM_OPTIONS = [
  'Never Arrived',
  'Wrong Order',
  'Food Cold or Spoiled',
  'Late More Than 60 min',
  'Rider Rude',
] as const;

type ProblemOption = (typeof PROBLEM_OPTIONS)[number];

const MUTED = '#333333';

export default function ReportProblemScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const orderNumber =
    typeof route.params?.orderNumber === 'string'
      ? route.params.orderNumber
      : '';

  const [selected, setSelected] = useState<ProblemOption | null>(null);
  const [details, setDetails] = useState('');
  const [photoAdded, setPhotoAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelected(null);
    setDetails('');
    setPhotoAdded(false);
    setError(null);
    setSubmitted(false);
  }, [route.params?.requestId]);

  const submitReport = () => {
    if (!selected) {
      setError('Please choose what went wrong.');
      return;
    }
    if (!details.trim()) {
      setError('Please tell us what happened.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.navigate('Food')}
            accessibilityRole="button"
            accessibilityLabel="Back to Track Order"
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Report Problem</Text>
          <View style={styles.iconSpacer} />
        </View>
        {orderNumber ? (
          <Text style={styles.orderNumber}>ORDER {orderNumber}</Text>
        ) : null}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {submitted ? (
          <>
            <View style={styles.confirmationCard}>
              <View style={styles.confirmationIcon}>
                <Text style={styles.confirmationCheck}>✓</Text>
              </View>
              <Text style={styles.confirmationEyebrow}>REQUEST RECEIVED</Text>
              <Text style={styles.confirmationMessage}>
                We are reviewing. Refund in 24 hours to MoMo.
              </Text>
              <Text style={styles.confirmationHint}>
                Our support team will contact you if we need more details about
                your order.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.outlineButton}
              onPress={() => navigation.navigate('Food')}
              accessibilityRole="button"
              accessibilityLabel="Back to Track Order"
            >
              <Text style={styles.outlineButtonText}>Back to Order</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.lead}>
              Tell us what went wrong with your delivery and choose how we can
              make it right.
            </Text>

            <Text style={styles.sectionLabel}>What went wrong?</Text>
            {PROBLEM_OPTIONS.map((option) => {
              const active = selected === option;
              return (
                <TouchableOpacity
                  key={option}
                  style={[styles.optionRow, active && styles.optionRowActive]}
                  onPress={() => setSelected(option)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: active }}
                  aria-checked={active}
                  accessibilityLabel={option}
                >
                  <Text
                    style={[
                      styles.optionText,
                      active && styles.optionTextActive,
                    ]}
                  >
                    {option}
                  </Text>
                  <View
                    style={[
                      styles.optionRadio,
                      active && styles.optionRadioActive,
                    ]}
                  >
                    {active ? <View style={styles.optionRadioDot} /> : null}
                  </View>
                </TouchableOpacity>
              );
            })}

            <Text style={styles.fieldLabel}>Tell us what happened</Text>
            <TextInput
              style={styles.textArea}
              value={details}
              onChangeText={setDetails}
              placeholder="Tell us what happened"
              placeholderTextColor={BRAND.muted}
              multiline
              textAlignVertical="top"
              accessibilityLabel="Tell us what happened"
            />

            <TouchableOpacity
              style={styles.uploadButton}
              onPress={() => setPhotoAdded(true)}
              accessibilityRole="button"
              accessibilityLabel="Upload Photo"
            >
              <Text style={styles.uploadButtonText}>Upload Photo</Text>
            </TouchableOpacity>
            {photoAdded ? (
              <Text style={styles.photoHint}>✓ Photo attached</Text>
            ) : null}

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={submitReport}
              accessibilityRole="button"
              accessibilityLabel="Request Refund"
            >
              <Text style={styles.primaryButtonText}>Request Refund</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.outlineButton}
              onPress={submitReport}
              accessibilityRole="button"
              accessibilityLabel="Request Re-delivery"
            >
              <Text style={styles.outlineButtonText}>Request Re-delivery</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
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
    paddingBottom: 16,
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
  orderNumber: {
    color: BRAND.onNavyMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    textAlign: 'center',
    marginTop: 7,
  },

  content: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 30 },
  lead: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 14,
  },
  sectionLabel: {
    color: BRAND.ink,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BRAND.border,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 8,
  },
  optionRowActive: {
    backgroundColor: BRAND.navy,
    borderColor: BRAND.navy,
  },
  optionText: {
    flex: 1,
    color: BRAND.ink,
    fontSize: 14,
    fontWeight: '600',
  },
  optionTextActive: { color: BRAND.white, fontWeight: '800' },
  optionRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: BRAND.silverMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionRadioActive: { borderColor: BRAND.white },
  optionRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: BRAND.white,
  },

  fieldLabel: {
    color: BRAND.ink,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 10,
    marginBottom: 6,
  },
  textArea: {
    minHeight: 112,
    backgroundColor: BRAND.white,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BRAND.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: BRAND.ink,
  },
  uploadButton: {
    alignSelf: 'flex-start',
    backgroundColor: BRAND.white,
    borderWidth: 1.5,
    borderColor: BRAND.navy,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 10,
  },
  uploadButtonText: { color: BRAND.navy, fontSize: 13, fontWeight: '800' },
  photoHint: { color: BRAND.navy, fontSize: 11, fontWeight: '600', marginTop: 6 },

  errorBox: {
    backgroundColor: BRAND.goldSoft,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BRAND.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 12,
  },
  errorText: {
    color: BRAND.ink,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
  },

  primaryButton: {
    backgroundColor: BRAND.navy,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  primaryButtonText: { color: BRAND.white, fontSize: 14, fontWeight: '800' },
  outlineButton: {
    backgroundColor: BRAND.white,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BRAND.border,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 8,
  },
  outlineButtonText: { color: BRAND.navy, fontSize: 14, fontWeight: '800' },

  confirmationCard: {
    backgroundColor: BRAND.navy,
    borderRadius: 18,
    padding: 20,
    marginTop: 16,
    ...LIGHT_CARD_SHADOW,
  },
  confirmationIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: BRAND.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  confirmationCheck: { color: BRAND.navy, fontSize: 24, fontWeight: '800' },
  confirmationEyebrow: {
    color: BRAND.onNavyMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  confirmationMessage: {
    color: BRAND.white,
    fontSize: 20,
    lineHeight: 27,
    fontWeight: '800',
    marginTop: 6,
  },
  confirmationHint: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
  },
});
