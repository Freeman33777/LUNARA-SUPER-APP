import React, { useEffect, useRef } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import MapView, {
  AnimatedRegion,
  Marker,
  MarkerAnimated,
  Polyline,
  PROVIDER_GOOGLE,
} from 'react-native-maps';
import { BRAND } from '../screens/theme';
import {
  CUSTOMER_POINT,
  RESTAURANT_POINT,
  TRACKING_ROUTE,
  type Coordinate,
} from '../utils/trackingRoute';

// MarkerAnimated is the animated MapMarker wrapper. Casting it lets us pass
// custom children (the motorbike marker) while keeping the ref for the native
// Android animateMarkerToCoordinate command.
const AnimatedMarker = MarkerAnimated as any;

interface LiveTrackingMapProps {
  /** Current simulated rider position along the route. */
  rider: Coordinate;
}

/**
 * Native live map (Google Maps on Android, Apple Maps on iOS via
 * react-native-maps). The web preview uses LiveTrackingMap.web.tsx.
 */
export default function LiveTrackingMap({ rider }: LiveTrackingMapProps) {
  // AnimatedRegion is used for iOS; Android uses the native
  // animateMarkerToCoordinate command (see the effect below).
  const initialRider = useRef(rider);
  const animatedRegion = useRef(
    new AnimatedRegion({
      latitude: initialRider.current.latitude,
      longitude: initialRider.current.longitude,
      latitudeDelta: 0,
      longitudeDelta: 0,
    }),
  ).current;
  const riderMarkerRef = useRef<any>(null);

  useEffect(() => {
    const duration = 1000;
    if (Platform.OS === 'android') {
      riderMarkerRef.current?.animateMarkerToCoordinate(rider, duration);
      return;
    }

    // iOS Apple/Google Maps: glide the animated region to each new 1-second
    // location update instead of snapping to the new coordinate.
    animatedRegion.stopAnimation(() => {});
    animatedRegion
      .timing({
        latitude: rider.latitude,
        longitude: rider.longitude,
        latitudeDelta: 0,
        longitudeDelta: 0,
        toValue: 0,
        duration,
        useNativeDriver: true,
      })
      .start();
  }, [animatedRegion, rider.latitude, rider.longitude]);

  return (
    <MapView
      style={styles.map}
      provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
      initialRegion={{
        latitude: 6.6888,
        longitude: -1.581,
        latitudeDelta: 0.045,
        longitudeDelta: 0.115,
      }}
      scrollEnabled={false}
      zoomEnabled={false}
      rotateEnabled={false}
      pitchEnabled={false}
      toolbarEnabled={false}
      showsCompass={false}
      loadingEnabled
      accessibilityLabel="Live map from Kejetia Chop Bar to Boadi, Kumasi showing the restaurant, customer and moving rider"
    >
      <Polyline
        coordinates={TRACKING_ROUTE}
        strokeColor={BRAND.gold}
        strokeWidth={5}
        lineCap="round"
        lineJoin="round"
      />

      <Marker
        coordinate={RESTAURANT_POINT}
        title="Kejetia Chop Bar"
        description="Restaurant pick-up"
        anchor={{ x: 0.5, y: 0.5 }}
        tracksViewChanges={false}
      >
        <View style={styles.restaurantMarker}>
          <Text style={styles.markerEmoji}>🍲</Text>
        </View>
      </Marker>

      <Marker
        coordinate={CUSTOMER_POINT}
        title="Boadi, Kumasi"
        description="Customer delivery address"
        anchor={{ x: 0.5, y: 0.5 }}
        tracksViewChanges={false}
      >
        <View style={styles.customerMarker}>
          <Text style={styles.markerEmoji}>🏠</Text>
        </View>
      </Marker>

      <AnimatedMarker
        ref={riderMarkerRef}
        coordinate={
          Platform.OS === 'android'
            ? initialRider.current
            : (animatedRegion as unknown as Coordinate)
        }
        title="Your rider"
        description="Motorbike rider"
        anchor={{ x: 0.5, y: 0.5 }}
      >
        <View style={styles.riderMarker}>
          <Text style={styles.riderEmoji}>🏍️</Text>
        </View>
      </AnimatedMarker>
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  restaurantMarker: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: BRAND.navy,
    borderWidth: 2,
    borderColor: BRAND.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customerMarker: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: BRAND.white,
    borderWidth: 2,
    borderColor: BRAND.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerEmoji: { fontSize: 17 },
  riderMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: BRAND.gold,
    borderWidth: 2,
    borderColor: BRAND.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  riderEmoji: { fontSize: 20 },
});
