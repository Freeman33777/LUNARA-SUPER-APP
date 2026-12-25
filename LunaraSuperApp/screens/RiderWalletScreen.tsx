import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { BRAND, LIGHT_CARD_SHADOW } from './theme';
import { formatGhs } from '../utils/codSettlement';
import { useSettlement } from '../context/SettlementContext';
import { useRatings } from '../context/RatingContext';

type WalletRole = 'rider' | 'seller' | 'lunara';
type MomoProvider = 'MTN MoMo' | 'Telecel Cash';

const MOMO_PROVIDERS: MomoProvider[] = ['MTN MoMo', 'Telecel Cash'];
const ROLE_LABELS: Record<WalletRole, string> = {
  rider: 'Rider',
  seller: 'Seller',
  lunara: 'Lunara',
};
const ROLE_TITLES: Record<WalletRole, string> = {
  rider: 'Rider Wallet',
  seller: 'Seller Dashboard',
  lunara: 'Lunara Admin',
};
const ROLE_OPTIONS: WalletRole[] = ['rider', 'seller', 'lunara'];

const MUTED = '#333333';
const NEGATIVE = '#B42318';

export default function RiderWalletScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const {
    riderBalance,
    owedAmount,
    isRiderBlocked,
    codOrders,
    totalSettledReceived,
    sellerPaid,
    lunaraBalance,
    settleRiderWallet,
  } = useSettlement();
  const { sellerRating, riderRating } = useRatings();

  const source = route.params?.source === 'rider' ? 'rider' : 'profile';
  const [role, setRole] = useState<WalletRole>('rider');
  const [showPayment, setShowPayment] = useState(false);
  const [provider, setProvider] = useState<MomoProvider>('MTN MoMo');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    setRole('rider');
    setShowPayment(false);
    setProvider('MTN MoMo');
    setPaymentSuccess(false);
  }, [route.params?.requestId]);

  const goBack = () => {
    navigation.navigate(source === 'rider' ? 'Food' : 'Profile');
  };

  const payNow = () => {
    if (owedAmount <= 0) return;
    settleRiderWallet();
    setShowPayment(false);
    setPaymentSuccess(true);
  };

  const riderOrders = codOrders;
  const settledCount = codOrders.filter((order) => order.status === 'settled')
    .length;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel={
              source === 'rider' ? 'Back to Track Order' : 'Back to Profile'
            }
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{ROLE_TITLES[role]}</Text>
          <View style={styles.iconSpacer} />
        </View>

        <View style={styles.roleTabs} accessibilityRole="tablist">
          {ROLE_OPTIONS.map((option) => {
            const active = role === option;
            return (
              <TouchableOpacity
                key={option}
                style={[styles.roleTab, active && styles.roleTabActive]}
                onPress={() => setRole(option)}
                accessibilityRole="tab"
                accessibilityLabel={`${ROLE_LABELS[option]} view`}
                accessibilityState={{ selected: active }}
                aria-selected={active}
              >
                <Text
                  style={[
                    styles.roleTabText,
                    active && styles.roleTabTextActive,
                  ]}
                >
                  {ROLE_LABELS[option]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {role === 'rider' ? (
          <>
            {isRiderBlocked ? (
              <View style={styles.blockedCard} accessibilityLiveRegion="polite">
                <Text style={styles.blockedTitle}>New orders blocked</Text>
                <Text style={styles.blockedText}>
                  Settle your wallet to take new orders.
                </Text>
              </View>
            ) : null}

            {paymentSuccess && owedAmount === 0 ? (
              <View style={styles.successCard} accessibilityLiveRegion="polite">
                <Text style={styles.successTitle}>Payment successful</Text>
                <Text style={styles.successText}>
                  Your MoMo payment was received. Balance is now{' '}
                  {formatGhs(riderBalance)}.
                </Text>
              </View>
            ) : null}

            <View style={styles.balanceCard}>
              <Text style={styles.cardEyebrow}>RIDER WALLET</Text>
              <Text
                style={[
                  styles.balanceAmount,
                  riderBalance < 0 && styles.negativeText,
                ]}
                accessibilityLabel={`${formatGhs(riderBalance)} ${
                  riderBalance < 0 ? '- You owe Lunara' : ''
                }`}
              >
                {formatGhs(riderBalance)}
              </Text>
              <Text
                style={[
                  styles.balanceStatus,
                  riderBalance < 0 && styles.negativeText,
                ]}
              >
                {riderBalance < 0 ? 'You owe Lunara' : 'Available balance'}
              </Text>
              <Text style={styles.balanceHint}>
                {owedAmount > 0
                  ? `Outstanding COD balance: ${formatGhs(owedAmount)}`
                  : 'No outstanding COD balance.'}
              </Text>
            </View>

            <View
              style={styles.ratingCard}
              accessibilityLabel={`Rider rating ${riderRating.average.toFixed(1)} stars from ${riderRating.count} ratings`}
            >
              <Text style={styles.ratingLabel}>RIDER RATING</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.ratingStar}>★</Text>
                <Text style={styles.ratingAverage}>
                  {riderRating.average.toFixed(1)}
                </Text>
                <Text style={styles.ratingCount}>
                  ({riderRating.count} ratings)
                </Text>
              </View>
            </View>

            {owedAmount > 0 && !showPayment ? (
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => setShowPayment(true)}
                accessibilityRole="button"
                accessibilityLabel="Settle Now - Pay via MoMo"
              >
                <Text style={styles.primaryButtonText}>
                  Settle Now - Pay via MoMo
                </Text>
              </TouchableOpacity>
            ) : null}

            {showPayment && owedAmount > 0 ? (
              <View style={styles.paymentPanel}>
                <Text style={styles.panelEyebrow}>MOMO PAYMENT</Text>
                <Text style={styles.panelTitle}>Choose a payment account</Text>
                <Text style={styles.panelAmount}>{formatGhs(owedAmount)}</Text>

                {MOMO_PROVIDERS.map((option) => {
                  const selected = provider === option;
                  return (
                    <TouchableOpacity
                      key={option}
                      style={[
                        styles.providerRow,
                        selected && styles.providerRowActive,
                      ]}
                      onPress={() => setProvider(option)}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      aria-checked={selected}
                      accessibilityLabel={option}
                    >
                      <Text style={styles.providerText}>{option}</Text>
                      <View
                        style={[
                          styles.providerRadio,
                          selected && styles.providerRadioActive,
                        ]}
                      >
                        {selected ? <View style={styles.providerRadioDot} /> : null}
                      </View>
                    </TouchableOpacity>
                  );
                })}

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={payNow}
                  accessibilityRole="button"
                  accessibilityLabel={`Pay ${formatGhs(owedAmount)} with ${provider}`}
                >
                  <Text style={styles.primaryButtonText}>
                    Pay {formatGhs(owedAmount)} with {provider}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setShowPayment(false)}
                  accessibilityRole="button"
                  accessibilityLabel="Cancel payment"
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            ) : null}

            <Text style={styles.sectionLabel}>COD settlements</Text>
            {riderOrders.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No COD orders yet</Text>
                <Text style={styles.emptyText}>
                  Cash-on-delivery orders will appear here after you mark them
                  delivered.
                </Text>
              </View>
            ) : (
              riderOrders.map((order) => {
                const settled = order.status === 'settled';
                return (
                  <View key={order.orderNumber} style={styles.codRow}>
                    <View style={styles.codTop}>
                      <Text style={styles.codOrderNumber}>
                        ORDER {order.orderNumber}
                      </Text>
                      <View
                        style={[
                          styles.statusPill,
                          settled ? styles.statusSettled : styles.statusOwed,
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusText,
                            settled
                              ? styles.statusTextSettled
                              : styles.statusTextOwed,
                          ]}
                        >
                          {settled ? 'SETTLED' : 'OWED'}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.codDetail}>
                      Customer paid {formatGhs(order.total)} cash · Rider keeps{' '}
                      {formatGhs(order.riderFee)}
                    </Text>
                    <Text style={styles.codDetail}>
                      {settled ? 'Paid to Lunara' : 'You owe Lunara'}{' '}
                      {formatGhs(order.foodAmount)} for seller.
                    </Text>
                  </View>
                );
              })
            )}
          </>
        ) : null}

        {role === 'seller' ? (
          <>
            <View
              style={styles.ratingCard}
              accessibilityLabel={`Seller rating ${sellerRating.average.toFixed(1)} stars from ${sellerRating.count} ratings`}
            >
              <Text style={styles.ratingLabel}>SELLER RATING</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.ratingStar}>★</Text>
                <Text style={styles.ratingAverage}>
                  {sellerRating.average.toFixed(1)}
                </Text>
                <Text style={styles.ratingCount}>
                  ({sellerRating.count} ratings)
                </Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.cardEyebrow}>SELLER VIEW</Text>
              <Text style={styles.infoHeading}>COD receivables</Text>
              <Text style={styles.infoText}>
                Lunara pays you directly after the rider settles. Seller does
                NOT wait for rider to bring cash.
              </Text>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Paid to you by Lunara</Text>
                <Text style={styles.statValue}>{formatGhs(sellerPaid)}</Text>
              </View>
            </View>

            <Text style={styles.sectionLabel}>COD orders</Text>
            {codOrders.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No COD orders yet</Text>
                <Text style={styles.emptyText}>
                  COD orders will appear here after the rider marks them
                  delivered.
                </Text>
              </View>
            ) : (
              codOrders.map((order) => {
                const settled = order.status === 'settled';
                return (
                  <View key={order.orderNumber} style={styles.codRow}>
                    <View style={styles.codTop}>
                      <Text style={styles.codOrderNumber}>
                        ORDER {order.orderNumber}
                      </Text>
                      <View
                        style={[
                          styles.statusPill,
                          settled ? styles.statusSettled : styles.statusOwed,
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusText,
                            settled
                              ? styles.statusTextSettled
                              : styles.statusTextOwed,
                          ]}
                        >
                          {settled ? 'PAID' : 'PENDING'}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.sellerLine}>
                      COD - {formatGhs(order.foodAmount)} - Lunara will pay you{' '}
                      {formatGhs(order.sellerPayout)} after rider settles.
                      Commission {formatGhs(order.commission)}.
                    </Text>
                    <Text style={styles.codDetail}>
                      {settled
                        ? 'Paid by Lunara'
                        : 'Waiting for rider to settle'}
                    </Text>
                  </View>
                );
              })
            )}
          </>
        ) : null}

        {role === 'lunara' ? (
          <>
            <View style={styles.balanceCard}>
              <Text style={styles.cardEyebrow}>LUNARA BALANCE</Text>
              <Text style={styles.balanceAmount}>
                {formatGhs(lunaraBalance)}
              </Text>
              <Text style={styles.balanceStatus}>Available balance</Text>
              <Text style={styles.balanceHint}>
                Lunara collects COD balances from riders, then pays sellers.
              </Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.cardEyebrow}>COD SETTLEMENT LEDGER</Text>
              <Text style={styles.infoHeading}>Rider → Lunara → Seller</Text>
              <View style={styles.ledgerRow}>
                <Text style={styles.ledgerLabel}>
                  Rider settlements received
                </Text>
                <Text style={styles.ledgerValue}>
                  {formatGhs(totalSettledReceived)}
                </Text>
              </View>
              <View style={styles.ledgerRow}>
                <Text style={styles.ledgerLabel}>Paid to sellers</Text>
                <Text style={styles.ledgerValue}>{formatGhs(sellerPaid)}</Text>
              </View>
              <View style={[styles.ledgerRow, styles.ledgerRowLast]}>
                <Text style={styles.ledgerLabel}>Lunara commission</Text>
                <Text style={styles.ledgerValue}>
                  {formatGhs(lunaraBalance)}
                </Text>
              </View>
              <Text style={styles.infoText}>
                When a rider settles, Lunara’s balance increases by the full
                food amount, then Lunara pays the seller. Lunara keeps the
                commission.
              </Text>
            </View>

            <Text style={styles.sectionLabel}>Settled COD orders</Text>
            {settledCount === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No settlements yet</Text>
                <Text style={styles.emptyText}>
                  Settled rider balances will appear here with the seller
                  payout.
                </Text>
              </View>
            ) : (
              codOrders
                .filter((order) => order.status === 'settled')
                .map((order) => (
                  <View key={order.orderNumber} style={styles.codRow}>
                    <Text style={styles.codOrderNumber}>
                      ORDER {order.orderNumber}
                    </Text>
                    <Text style={styles.codDetail}>
                      Rider paid {formatGhs(order.foodAmount)} · Seller paid{' '}
                      {formatGhs(order.sellerPayout)} · Commission{' '}
                      {formatGhs(order.commission)}
                    </Text>
                  </View>
                ))
            )}
          </>
        ) : null}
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
  roleTabs: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 14,
    borderWidth: 1,
    borderColor: 'rgba(232, 234, 240, 0.3)',
    borderRadius: 14,
    padding: 4,
  },
  roleTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 10,
  },
  roleTabActive: { backgroundColor: BRAND.white },
  roleTabText: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  roleTabTextActive: { color: BRAND.navy, fontWeight: '800' },

  content: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 32 },

  blockedCard: {
    backgroundColor: BRAND.navy,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 12,
  },
  blockedTitle: { color: BRAND.white, fontSize: 15, fontWeight: '800' },
  blockedText: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 3,
  },

  successCard: {
    backgroundColor: BRAND.goldSoft,
    borderWidth: 1,
    borderColor: BRAND.border,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  successTitle: { color: BRAND.navy, fontSize: 14, fontWeight: '800' },
  successText: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 3,
  },

  balanceCard: {
    backgroundColor: BRAND.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 18,
    ...LIGHT_CARD_SHADOW,
  },
  cardEyebrow: {
    color: MUTED,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  balanceAmount: {
    color: BRAND.navy,
    fontSize: 38,
    fontWeight: '800',
    marginTop: 4,
    letterSpacing: 0.2,
  },
  balanceStatus: {
    color: BRAND.navy,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  negativeText: { color: NEGATIVE },
  balanceHint: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 8,
  },
  ratingCard: {
    backgroundColor: BRAND.navy,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 12,
  },
  ratingLabel: {
    color: BRAND.onNavyMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingStar: {
    color: BRAND.white,
    fontSize: 21,
    fontWeight: '800',
    marginRight: 4,
  },
  ratingAverage: {
    color: BRAND.white,
    fontSize: 22,
    fontWeight: '800',
  },
  ratingCount: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
    marginTop: 3,
  },

  primaryButton: {
    backgroundColor: BRAND.navy,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  primaryButtonText: {
    color: BRAND.white,
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
  },

  paymentPanel: {
    backgroundColor: BRAND.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 14,
    marginTop: 14,
    ...LIGHT_CARD_SHADOW,
  },
  panelEyebrow: {
    color: MUTED,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  panelTitle: {
    color: BRAND.navy,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 4,
  },
  panelAmount: {
    color: BRAND.navy,
    fontSize: 28,
    fontWeight: '800',
    marginTop: 4,
    marginBottom: 6,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.goldSoft,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BRAND.border,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginTop: 8,
  },
  providerRowActive: { borderColor: BRAND.navy },
  providerText: {
    flex: 1,
    color: BRAND.navy,
    fontSize: 14,
    fontWeight: '700',
  },
  providerRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: BRAND.silverMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerRadioActive: { borderColor: BRAND.navy },
  providerRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: BRAND.navy,
  },
  cancelButton: { alignItems: 'center', paddingVertical: 10 },
  cancelText: { color: MUTED, fontSize: 12, fontWeight: '700' },

  sectionLabel: {
    color: BRAND.navy,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyCard: {
    backgroundColor: BRAND.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 16,
  },
  emptyTitle: { color: BRAND.navy, fontSize: 14, fontWeight: '800' },
  emptyText: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },

  codRow: {
    backgroundColor: BRAND.goldSoft,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 13,
    marginBottom: 8,
  },
  codTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  codOrderNumber: { color: BRAND.navy, fontSize: 12, fontWeight: '800' },
  statusPill: {
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusOwed: { backgroundColor: BRAND.navy },
  statusSettled: {
    backgroundColor: BRAND.white,
    borderWidth: 1,
    borderColor: BRAND.navy,
  },
  statusText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.6 },
  statusTextOwed: { color: BRAND.white },
  statusTextSettled: { color: BRAND.navy },
  codDetail: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  sellerLine: {
    color: BRAND.navy,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 19,
    marginTop: 8,
  },

  infoCard: {
    backgroundColor: BRAND.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 16,
    marginBottom: 4,
    ...LIGHT_CARD_SHADOW,
  },
  infoHeading: {
    color: BRAND.navy,
    fontSize: 17,
    fontWeight: '800',
    marginTop: 4,
  },
  infoText: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  statLabel: { color: MUTED, fontSize: 12 },
  statValue: { color: BRAND.navy, fontSize: 17, fontWeight: '800' },
  ledgerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: BRAND.border,
    marginTop: 10,
  },
  ledgerRowLast: { borderBottomWidth: 0 },
  ledgerLabel: { flex: 1, color: MUTED, fontSize: 12 },
  ledgerValue: {
    color: BRAND.navy,
    fontSize: 14,
    fontWeight: '800',
  },
});
