import React from 'react';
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

const USER = {
  name: 'Ama Mensah',
  initials: 'AM',
  phone: '+233 24 555 0142',
  email: 'ama.mensah@lunara.app',
  location: 'Boadi, Kumasi',
  memberSince: 'March 2025',
  memberId: 'LN-004821',
};

const STATS = [
  { label: 'Rides', value: '48' },
  { label: 'Orders', value: '31' },
  { label: 'Rating', value: '4.9' },
];

const ACCOUNT_LINKS: {
  icon: string;
  label: string;
  detail: string;
  route?: string;
}[] = [
  {
    icon: '🧾',
    label: 'My orders',
    detail: 'Track active orders and reorder your favourites.',
    route: 'Orders',
  },
  {
    icon: '💳',
    label: 'Payment methods',
    detail: 'Lunara Wallet · Mobile Money · Visa •••• 4821',
    route: 'Wallet',
  },
  {
    icon: '📍',
    label: 'My Addresses',
    detail: 'Choose or add a delivery address.',
    route: 'Addresses',
  },
  {
    icon: '🛵',
    label: 'Rider Wallet',
    detail: 'COD settlements, MoMo repayment and seller payouts.',
    route: 'RiderWallet',
  },
  {
    icon: '🔔',
    label: 'Notifications',
    detail: 'Order updates, ride alerts and offers are switched on.',
  },
  {
    icon: '💬',
    label: 'Help & support',
    detail: 'Chat with the Lunara team, 7am – 10pm daily.',
  },
];

interface InfoRowProps {
  icon: string;
  label: string;
  value: string;
  last?: boolean;
}

function InfoRow({ icon, label, value, last = false }: InfoRowProps) {
  return (
    <View style={[styles.infoRow, !last && styles.infoRowBorder]}>
      <View style={styles.infoIconTile}>
        <Text style={styles.infoIcon}>{icon}</Text>
      </View>
      <View style={styles.infoText}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const navigation = useNavigation<any>();

  const openLink = (link: (typeof ACCOUNT_LINKS)[number]) => {
    if (link.route === 'Addresses') {
      navigation.navigate('Addresses', {
        source: 'profile',
        requestId: Date.now(),
      });
      return;
    }
    if (link.route === 'RiderWallet') {
      navigation.navigate('RiderWallet', {
        source: 'profile',
        requestId: Date.now(),
      });
      return;
    }
    if (link.route) {
      navigation.navigate(link.route);
      return;
    }
    Alert.alert(link.label, link.detail);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>MY LUNARA</Text>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>
          Your account, preferences and Lunara details.
        </Text>
      </View>

      <View style={styles.identityCard}>
        <View style={styles.identityTop}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{USER.initials}</Text>
          </View>
          <View style={styles.identityInfo}>
            <Text style={styles.name}>{USER.name}</Text>
            <View style={styles.verifiedPill}>
              <Text style={styles.verifiedText}>✓ Verified account</Text>
            </View>
            <Text style={styles.memberSince}>
              Member since {USER.memberSince}
            </Text>
          </View>
        </View>
        <View style={styles.identityDivider} />
        <View style={styles.identityFooter}>
          <Text style={styles.identityMeta}>📍 {USER.location}</Text>
          <Text style={styles.memberId}>ID {USER.memberId}</Text>
        </View>
      </View>

      <View style={styles.statsCard}>
        {STATS.map((stat, index) => (
          <React.Fragment key={stat.label}>
            {index > 0 ? <View style={styles.statDivider} /> : null}
            <View style={styles.stat}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          </React.Fragment>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Personal information</Text>
      <View style={styles.infoCard}>
        <InfoRow icon="📞" label="Phone number" value={USER.phone} />
        <InfoRow icon="✉️" label="Email address" value={USER.email} />
        <InfoRow icon="📍" label="Location" value={USER.location} />
        <InfoRow icon="🪪" label="Member ID" value={USER.memberId} last />
      </View>

      <Text style={styles.sectionTitle}>Account & support</Text>
      <View style={styles.linksCard}>
        {ACCOUNT_LINKS.map((link, index) => (
          <TouchableOpacity
            key={link.label}
            style={[
              styles.linkRow,
              index < ACCOUNT_LINKS.length - 1 && styles.linkRowBorder,
            ]}
            onPress={() => openLink(link)}
            accessibilityRole="button"
            accessibilityLabel={link.label}
          >
            <View style={styles.linkIconTile}>
              <Text style={styles.linkIcon}>{link.icon}</Text>
            </View>
            <Text style={styles.linkLabel}>{link.label}</Text>
            <Text style={styles.linkChevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() =>
          Alert.alert('Log out', `You are signed in as ${USER.name}.`)
        }
        accessibilityRole="button"
      >
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Lunara Super App · Version 1.0.0</Text>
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
    marginBottom: 14,
  },
  eyebrow: {
    color: COLORS.teal,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  title: { fontSize: 32, fontWeight: '800', color: COLORS.onNavy },
  subtitle: { color: COLORS.onNavyMuted, fontSize: 14, marginTop: 8 },

  identityCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 18,
    ...CARD_SHADOW,
  },
  identityTop: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.tealSoft,
    borderWidth: 2,
    borderColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: { color: COLORS.navy, fontSize: 24, fontWeight: '800' },
  identityInfo: { flex: 1, minWidth: 0 },
  name: { color: COLORS.ink, fontSize: 22, fontWeight: '800' },
  verifiedPill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.tealSoft,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 3,
    marginTop: 5,
  },
  verifiedText: { color: COLORS.green, fontSize: 11, fontWeight: '800' },
  memberSince: { color: COLORS.muted, fontSize: 12, marginTop: 6 },
  identityDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  identityFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 4,
  },
  identityMeta: { color: COLORS.ink, fontSize: 13, fontWeight: '600' },
  memberId: { color: COLORS.muted, fontSize: 12, fontWeight: '600' },

  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 14,
    borderRadius: 18,
    paddingVertical: 16,
    ...CARD_SHADOW,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { color: COLORS.ink, fontSize: 22, fontWeight: '800' },
  statLabel: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  statDivider: { width: 1, height: 32, backgroundColor: COLORS.border },

  sectionTitle: {
    color: COLORS.ink,
    fontSize: 18,
    fontWeight: '800',
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 18,
    paddingHorizontal: 16,
    ...CARD_SHADOW,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 },
  infoRowBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  infoIconTile: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoIcon: { fontSize: 17 },
  infoText: { flex: 1, minWidth: 0 },
  infoLabel: { color: COLORS.muted, fontSize: 11, fontWeight: '600' },
  infoValue: { color: COLORS.ink, fontSize: 15, fontWeight: '700', marginTop: 2 },

  linksCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 18,
    paddingHorizontal: 16,
    ...CARD_SHADOW,
  },
  linkRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 },
  linkRowBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  linkIconTile: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  linkIcon: { fontSize: 17 },
  linkLabel: { flex: 1, color: COLORS.ink, fontSize: 15, fontWeight: '700' },
  linkChevron: { color: COLORS.muted, fontSize: 24, fontWeight: '600' },

  logoutBtn: {
    backgroundColor: COLORS.navy,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    ...CARD_SHADOW,
  },
  logoutText: { color: COLORS.white, fontSize: 15, fontWeight: '800' },
  version: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 18,
  },
});
