import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CARD_SHADOW, COLORS } from './theme';

type OrderStatus = 'On the way' | 'Preparing' | 'Delivered' | 'Completed' | 'Cancelled';
type OrderFilter = 'All' | 'Active' | 'Past';
type ServiceTab = 'Food' | 'Rides' | 'Shop' | 'Wallet';

interface Order {
  id: string;
  title: string;
  emoji: string;
  items: string[];
  date: string;
  total: number;
  status: OrderStatus;
  note?: string;
  payment: string;
  targetTab: ServiceTab;
}

const FILTERS: OrderFilter[] = ['All', 'Active', 'Past'];

const STATUS_TONE: Record<OrderStatus, { bg: string; fg: string }> = {
  'On the way': { bg: COLORS.tealSoft, fg: COLORS.tealDark },
  Preparing: { bg: COLORS.amberSoft, fg: COLORS.amber },
  Delivered: { bg: COLORS.greenSoft, fg: COLORS.green },
  Completed: { bg: COLORS.greenSoft, fg: COLORS.green },
  Cancelled: { bg: COLORS.redSoft, fg: COLORS.red },
};

const ORDERS: Order[] = [
  {
    id: 'LN-1049',
    title: 'Bittersweet Café',
    emoji: '☕',
    items: ['Cappuccino × 2', 'Meat Pie & Coffee × 1'],
    date: 'Today · 1:40 PM',
    total: 80.0,
    status: 'Preparing',
    note: 'Your barista is preparing the order',
    payment: 'Lunara Wallet',
    targetTab: 'Food',
  },
  {
    id: 'LN-1047',
    title: 'Asanka Local Kitchen',
    emoji: '🍲',
    items: ['Jollof & Chicken × 1', 'Waakye Special × 1'],
    date: 'Today · 1:24 PM',
    total: 91.0,
    status: 'On the way',
    note: 'Rider is on the way · 18 min',
    payment: 'Lunara Wallet',
    targetTab: 'Food',
  },
  {
    id: 'LN-1046',
    title: 'Pragya Ride',
    emoji: '🛺',
    items: ['Adum → KNUST', '4.2 km · 14 min'],
    date: 'Today · 12:58 PM',
    total: 22.68,
    status: 'On the way',
    note: 'Driver is 3 minutes away',
    payment: 'Mobile Money',
    targetTab: 'Rides',
  },
  {
    id: 'LN-1041',
    title: 'Kejetia Supermarket',
    emoji: '🛒',
    items: ['Groceries basket × 1', 'Home delivery × 1'],
    date: 'Yesterday · 5:10 PM',
    total: 86.5,
    status: 'Delivered',
    note: 'Delivered to Adum',
    payment: 'Mobile Money',
    targetTab: 'Shop',
  },
  {
    id: 'LN-1038',
    title: 'Taxi Ride',
    emoji: '🚕',
    items: ['Kumasi → Lake Bosomtwe', '28 km · 42 min'],
    date: '22 Dec · 9:02 AM',
    total: 89.36,
    status: 'Completed',
    payment: 'Lunara Wallet',
    targetTab: 'Rides',
  },
  {
    id: 'LN-1032',
    title: 'Adum Pizza & Pasta',
    emoji: '🍕',
    items: ['Margherita Pizza × 1', 'Sobolo Cooler × 2'],
    date: '19 Dec · 8:30 PM',
    total: 118.0,
    status: 'Cancelled',
    note: 'Refunded to Lunara Wallet',
    payment: 'Lunara Wallet',
    targetTab: 'Food',
  },
  {
    id: 'LN-1029',
    title: 'ECG Prepaid Top-up',
    emoji: '⚡',
    items: ['Electricity token · 100 units'],
    date: '15 Dec · 7:45 AM',
    total: 100.0,
    status: 'Completed',
    note: 'Token sent by SMS',
    payment: 'Lunara Wallet',
    targetTab: 'Wallet',
  },
];

const isActiveOrder = (order: Order) =>
  order.status === 'On the way' || order.status === 'Preparing';

export default function OrdersScreen() {
  const navigation = useNavigation<any>();
  const [filter, setFilter] = useState<OrderFilter>('All');

  const activeCount = ORDERS.filter(isActiveOrder).length;
  const counts: Record<OrderFilter, number> = {
    All: ORDERS.length,
    Active: activeCount,
    Past: ORDERS.length - activeCount,
  };

  const visibleOrders = ORDERS.filter((order) => {
    if (filter === 'All') return true;
    return filter === 'Active' ? isActiveOrder(order) : !isActiveOrder(order);
  });

  const trackOrder = (order: Order) => {
    Alert.alert(
      `Tracking ${order.id}`,
      `${order.title}\n${order.status}${order.note ? ` · ${order.note}` : ''}`,
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>LUNARA ORDERS</Text>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Orders</Text>
          <View style={styles.activeBadge}>
            <Text style={styles.activeBadgeText}>
              {activeCount} active
            </Text>
          </View>
        </View>
        <Text style={styles.subtitle}>
          Track deliveries and revisit your past orders.
        </Text>
      </View>

      <View style={styles.filtersRow}>
        {FILTERS.map((item) => {
          const isSelected = filter === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.filterChip, isSelected && styles.filterChipActive]}
              onPress={() => setFilter(item)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
            >
              <Text
                style={[
                  styles.filterText,
                  isSelected && styles.filterTextActive,
                ]}
              >
                {item}
              </Text>
              <Text
                style={[
                  styles.filterCount,
                  isSelected && styles.filterCountActive,
                ]}
              >
                {counts[item]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {visibleOrders.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>🧾</Text>
          <Text style={styles.emptyTitle}>No orders here yet</Text>
          <Text style={styles.emptyText}>
            When you order food, book a ride or shop, you'll see it here.
          </Text>
          <TouchableOpacity
            style={styles.emptyBtn}
            onPress={() => navigation.navigate('Food')}
            accessibilityRole="button"
          >
            <Text style={styles.emptyBtnText}>Browse food</Text>
          </TouchableOpacity>
        </View>
      ) : (
        visibleOrders.map((order) => {
          const active = isActiveOrder(order);
          const tone = STATUS_TONE[order.status];
          return (
            <View key={order.id} style={styles.card}>
              <View style={styles.cardTop}>
                <View style={styles.iconTile}>
                  <Text style={styles.icon}>{order.emoji}</Text>
                </View>
                <View style={styles.titleBlock}>
                  <Text style={styles.orderTitle}>{order.title}</Text>
                  <Text style={styles.orderMeta}>
                    #{order.id} · {order.date}
                  </Text>
                </View>
              </View>

              <View style={styles.statusRow}>
                <View style={[styles.statusPill, { backgroundColor: tone.bg }]}>
                  <View style={[styles.statusDot, { backgroundColor: tone.fg }]} />
                  <Text style={[styles.statusText, { color: tone.fg }]}>
                    {order.status}
                  </Text>
                </View>
                <View style={styles.protectedBadge}>
                  <Text style={styles.protectedBadgeText}>Protected</Text>
                </View>
                {order.note ? (
                  <Text style={styles.note}>{order.note}</Text>
                ) : null}
              </View>

              <View style={styles.itemsBox}>
                {order.items.map((line) => (
                  <Text key={line} style={styles.itemLine}>
                    {line}
                  </Text>
                ))}
              </View>

              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.total}>GH₵{order.total.toFixed(2)}</Text>
                  <Text style={styles.payment}>{order.payment}</Text>
                </View>
                {active ? (
                  <TouchableOpacity
                    style={styles.primaryBtn}
                    onPress={() => trackOrder(order)}
                    accessibilityRole="button"
                    accessibilityLabel={`Track order ${order.id}`}
                  >
                    <Text style={styles.primaryBtnText}>Track order</Text>
                  </TouchableOpacity>
                ) : order.status !== 'Cancelled' ? (
                  <TouchableOpacity
                    style={styles.secondaryBtn}
                    onPress={() => navigation.navigate(order.targetTab)}
                    accessibilityRole="button"
                    accessibilityLabel={`Reorder from ${order.title}`}
                  >
                    <Text style={styles.secondaryBtnText}>Reorder</Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { paddingBottom: 32 },
  header: {
    backgroundColor: COLORS.navy,
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 2,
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
  activeBadge: {
    backgroundColor: COLORS.teal,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  activeBadgeText: { color: COLORS.navy, fontSize: 12, fontWeight: '800' },

  filtersRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 20,
    marginTop: 18,
    marginBottom: 16,
  },
  filterChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: { backgroundColor: COLORS.navy, borderColor: COLORS.navy },
  filterText: { color: COLORS.ink, fontSize: 13, fontWeight: '700' },
  filterTextActive: { color: COLORS.white, fontWeight: '800' },
  filterCount: {
    marginLeft: 6,
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '800',
    overflow: 'hidden',
  },
  filterCountActive: {
    backgroundColor: COLORS.white,
    color: COLORS.navy,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 14,
    ...CARD_SHADOW,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  iconTile: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  icon: { fontSize: 24 },
  titleBlock: { flex: 1, minWidth: 0 },
  orderTitle: { color: COLORS.ink, fontSize: 17, fontWeight: '800' },
  orderMeta: { color: COLORS.muted, fontSize: 12, marginTop: 3 },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  statusText: { fontSize: 12, fontWeight: '800' },
  protectedBadge: {
    backgroundColor: COLORS.navy,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  protectedBadgeText: { color: COLORS.white, fontSize: 11, fontWeight: '800' },
  note: { flexShrink: 1, color: COLORS.muted, fontSize: 12 },

  itemsBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 12,
  },
  itemLine: { color: COLORS.ink, fontSize: 13, lineHeight: 20, fontWeight: '600' },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalLabel: { color: COLORS.muted, fontSize: 11, fontWeight: '600' },
  total: { color: COLORS.ink, fontSize: 19, fontWeight: '800', marginTop: 1 },
  payment: { color: COLORS.muted, fontSize: 11, marginTop: 2 },
  primaryBtn: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 12,
  },
  primaryBtnText: { color: COLORS.white, fontSize: 13, fontWeight: '800' },
  secondaryBtn: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },
  secondaryBtnText: { color: COLORS.ink, fontSize: 13, fontWeight: '800' },

  emptyCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    ...CARD_SHADOW,
  },
  emptyEmoji: { fontSize: 38, marginBottom: 8 },
  emptyTitle: { color: COLORS.ink, fontSize: 18, fontWeight: '800' },
  emptyText: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 6,
  },
  emptyBtn: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 16,
  },
  emptyBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '800' },
});
