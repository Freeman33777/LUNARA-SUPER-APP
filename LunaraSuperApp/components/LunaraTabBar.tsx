import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BRAND } from '../screens/theme';
import LunaraLogo from './LunaraLogo';

const LEFT_TABS = [
  { name: 'Home', label: 'Home', icon: '⌂' },
  { name: 'Social', label: 'Social', icon: '◎' },
];

const RIGHT_TABS = [
  { name: 'Messages', label: 'Message', icon: '✉' },
  { name: 'Profile', label: 'Profile', icon: '◉' },
];

export default function LunaraTabBar({
  state,
  navigation,
  insets,
}: BottomTabBarProps) {
  const currentRoute = state.routes[state.index];
  const currentName = currentRoute?.name ?? 'Home';

  // Service screens (Food, Rides, Orders, Wallet...) are opened from Home and
  // are not part of this bar, so none of the five tabs is highlighted there.
  const isActive = (name: string) => currentName === name;

  const goTo = (name: string) => {
    const route = state.routes.find((item) => item.name === name);
    if (!route) return;

    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    if (currentRoute?.key !== route.key && !event.defaultPrevented) {
      navigation.navigate(route.name as never);
    }
  };

  const renderTab = (tab: { name: string; label: string; icon: string }) => {
    const active = isActive(tab.name);
    return (
      <TouchableOpacity
        key={tab.name}
        style={styles.tab}
        activeOpacity={0.7}
        onPress={() => goTo(tab.name)}
        accessibilityRole="tab"
        accessibilityLabel={tab.label}
        accessibilityState={{ selected: active }}
        aria-selected={active}
      >
        <Text style={[styles.tabIcon, active && styles.tabActive]}>
          {tab.icon}
        </Text>
        <Text style={[styles.tabLabel, active && styles.tabActive]}>
          {tab.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        styles.tabBar,
        { paddingBottom: Math.max(insets.bottom, 14) },
      ]}
    >
      {LEFT_TABS.map(renderTab)}

      <View style={styles.centerSlot}>
        <TouchableOpacity
          style={styles.centerButton}
          activeOpacity={0.8}
          onPress={() => goTo('More')}
          accessibilityRole="button"
          accessibilityLabel="A27 Lunara services"
        >
          <LunaraLogo size={54} />
        </TouchableOpacity>
      </View>

      {RIGHT_TABS.map(renderTab)}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderTopWidth: 1,
    borderTopColor: BRAND.backdrop,
    paddingTop: 10,
    paddingHorizontal: 10,
    overflow: 'visible',
  },
  tab: {
    flex: 1,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 22,
    lineHeight: 26,
    fontWeight: '700',
    color: BRAND.silverMid,
  },
  tabLabel: { fontSize: 11, color: BRAND.muted, marginTop: 1 },
  tabActive: { color: BRAND.navy, fontWeight: '800' },

  centerSlot: {
    flex: 1,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: BRAND.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
