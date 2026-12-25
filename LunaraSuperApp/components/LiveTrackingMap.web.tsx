import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import {
  CUSTOMER_POINT,
  RESTAURANT_POINT,
  TRACKING_ROUTE,
  type Coordinate,
} from '../utils/trackingRoute';

interface LiveTrackingMapProps {
  rider: Coordinate;
  style?: StyleProp<ViewStyle>;
}

/**
 * Web preview version of the live map. react-native-maps is native-only, so
 * this draws an equivalent lightweight map from the same route and coordinates
 * used by the native MapView (LiveTrackingMap.tsx).
 *
 * The base map is a static SVG data image. The rider is a separate overlay
 * whose position is interpolated every animation frame between the 1-second
 * location updates, so it glides along the route instead of jumping.
 */
const WIDTH = 360;
const HEIGHT = 230;
const PAD_X = 44;
const PAD_TOP = 52;
const PAD_BOTTOM = 44;

const latMin = Math.min(...TRACKING_ROUTE.map((point) => point.latitude));
const latMax = Math.max(...TRACKING_ROUTE.map((point) => point.latitude));
const lonMin = Math.min(...TRACKING_ROUTE.map((point) => point.longitude));
const lonMax = Math.max(...TRACKING_ROUTE.map((point) => point.longitude));

function project(point: Coordinate) {
  const x =
    PAD_X +
    ((point.longitude - lonMin) / (lonMax - lonMin)) * (WIDTH - PAD_X * 2);
  const y =
    PAD_TOP +
    ((latMax - point.latitude) / (latMax - latMin)) *
      (HEIGHT - PAD_TOP - PAD_BOTTOM);
  return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
}

const ROUTE_POINTS = TRACKING_ROUTE.map((point) => {
  const p = project(point);
  return `${p.x},${p.y}`;
}).join(' ');

const START = project(RESTAURANT_POINT);
const END = project(CUSTOMER_POINT);

const BASE_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#E8EAF0"/>
  <path d="M212 -10 H370 V96 Q310 72 276 38 Q244 10 212 -10 Z" fill="#C0C0C0" opacity="0.28"/>
  <path d="M0 0 H98 Q76 42 0 66 Z" fill="#C0C0C0" opacity="0.24"/>
  <circle cx="292" cy="174" r="64" fill="#C0C0C0" opacity="0.26"/>
  <rect x="112" y="50" width="38" height="24" rx="3" fill="#FFFFFF" opacity="0.85"/>
  <rect x="158" y="22" width="32" height="20" rx="3" fill="#FFFFFF" opacity="0.85"/>
  <rect x="60" y="132" width="46" height="26" rx="3" fill="#FFFFFF" opacity="0.8"/>
  <rect x="212" y="88" width="36" height="24" rx="3" fill="#FFFFFF" opacity="0.8"/>
  <g fill="none" stroke="#C0C0C0" stroke-linecap="round">
    <path d="M-12 116 C70 104 144 122 212 96 S320 68 380 80" stroke-width="15"/>
    <path d="M96 -10 C104 58 142 130 228 250" stroke-width="14"/>
    <path d="M278 -10 C252 60 196 134 130 250" stroke-width="13"/>
    <path d="M34 232 C72 190 130 170 180 156 S280 140 380 152" stroke-width="8"/>
  </g>
  <g fill="none" stroke="#FFFFFF" stroke-linecap="round">
    <path d="M-12 116 C70 104 144 122 212 96 S320 68 380 80" stroke-width="10"/>
    <path d="M96 -10 C104 58 142 130 228 250" stroke-width="9"/>
    <path d="M278 -10 C252 60 196 134 130 250" stroke-width="8"/>
    <path d="M34 232 C72 190 130 170 180 156 S280 140 380 152" stroke-width="5"/>
  </g>
  <g fill="none" stroke="#FFFFFF" stroke-linecap="round" opacity="0.9">
    <path d="M20 64 C88 78 150 66 218 52 S310 38 360 44" stroke-width="3"/>
    <path d="M42 170 C100 140 160 142 208 124 S300 108 360 116" stroke-width="3"/>
  </g>
  <g fill="#333333" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="8" letter-spacing="1.1" opacity="0.8">
    <text x="86" y="78">ADUM</text>
    <text x="154" y="112">ASAFO</text>
    <text x="226" y="62">OFORIKROM</text>
    <text x="278" y="140">AYEDUASE</text>
    <text x="46" y="212">KUMASI</text>
  </g>
  <polyline points="${ROUTE_POINTS}" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
  <polyline points="${ROUTE_POINTS}" fill="none" stroke="#0A2342" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="${START.x}" cy="${START.y}" r="15" fill="#0A2342" stroke="#FFFFFF" stroke-width="3"/>
  <text x="${START.x}" y="${START.y + 1}" text-anchor="middle" dominant-baseline="central" font-size="16">🍲</text>
  <text x="${START.x + 20}" y="${START.y - 12}" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#0A2342">Kejetia Chop Bar</text>
  <circle cx="${END.x}" cy="${END.y}" r="15" fill="#FFFFFF" stroke="#0A2342" stroke-width="3"/>
  <text x="${END.x}" y="${END.y + 1}" text-anchor="middle" dominant-baseline="central" font-size="16">🏠</text>
  <text x="${END.x - 20}" y="${END.y - 12}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#0A2342">Boadi, Kumasi</text>
</svg>`;

const BASE_URI = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(BASE_SVG)}`;
const RIDER_ANIMATION_MS = 1000;

function percent(value: number) {
  return `${value}%` as `${number}%`;
}

export default function LiveTrackingMap({
  rider,
  style,
}: LiveTrackingMapProps) {
  const [display, setDisplay] = useState<Coordinate>(rider);
  const displayRef = useRef<Coordinate>(rider);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const from = displayRef.current;
    const to = rider;
    if (
      Math.abs(from.latitude - to.latitude) < 0.0000001 &&
      Math.abs(from.longitude - to.longitude) < 0.0000001
    ) {
      return;
    }

    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    const startedAt = Date.now();

    const tick = () => {
      const progress = Math.min(1, (Date.now() - startedAt) / RIDER_ANIMATION_MS);
      const next: Coordinate = {
        latitude: from.latitude + (to.latitude - from.latitude) * progress,
        longitude: from.longitude + (to.longitude - from.longitude) * progress,
      };
      displayRef.current = next;
      setDisplay(next);
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        frameRef.current = null;
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [rider.latitude, rider.longitude]);

  const point = project(display);
  const left = percent((point.x / WIDTH) * 100);
  const top = percent((point.y / HEIGHT) * 100);

  return (
    <View
      style={[styles.wrap, style]}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Live map showing Kejetia Chop Bar, the customer pin at Boadi, Kumasi, and the rider moving smoothly along the gold route"
    >
      <Image
        source={{ uri: BASE_URI }}
        style={styles.map}
        resizeMode="stretch"
        accessible={false}
      />
      <View pointerEvents="none" style={[styles.riderHalo, { left, top }]} />
      <View pointerEvents="none" style={[styles.riderMarker, { left, top }]}>
        <Text style={styles.riderEmoji}>🏍️</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, width: '100%', height: '100%' },
  map: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  riderHalo: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(10, 35, 66, 0.2)',
    transform: [{ translateX: -22 }, { translateY: -22 }],
  },
  riderMarker: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0A2342',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateX: -16 }, { translateY: -16 }],
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  riderEmoji: { fontSize: 16, lineHeight: 20 },
});
