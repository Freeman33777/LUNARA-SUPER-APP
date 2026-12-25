export interface Coordinate {
  latitude: number;
  longitude: number;
}

/** Kejetia Chop Bar, Kejetia Market, Kumasi. */
export const RESTAURANT_POINT: Coordinate = {
  latitude: 6.6986,
  longitude: -1.6191,
};

/** Boadi, Kumasi — the customer address used by the live-tracking demo. */
export const CUSTOMER_POINT: Coordinate = {
  latitude: 6.6798,
  longitude: -1.543,
};

/** A road-like route from Kejetia through Adum, Asafo, Oforikrom and Ayeduase to Boadi. */
export const TRACKING_ROUTE: Coordinate[] = [
  RESTAURANT_POINT,
  { latitude: 6.6936, longitude: -1.6146 },
  { latitude: 6.6888, longitude: -1.605 },
  { latitude: 6.689, longitude: -1.595 },
  { latitude: 6.686, longitude: -1.58 },
  { latitude: 6.681, longitude: -1.565 },
  CUSTOMER_POINT,
];

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

export function haversineKm(a: Coordinate, b: Coordinate) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(b.latitude - a.latitude);
  const dLon = toRadians(b.longitude - a.longitude);
  const lat1 = toRadians(a.latitude);
  const lat2 = toRadians(b.latitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(h));
}

export const ROUTE_KM = TRACKING_ROUTE.reduce(
  (total, point, index) =>
    index === 0
      ? 0
      : total + haversineKm(TRACKING_ROUTE[index - 1], point),
  0,
);

/** Returns the lat/lng at a fraction (0..1) of the total route distance. */
export function pointAlongRoute(
  route: Coordinate[],
  fraction: number,
): Coordinate {
  if (fraction <= 0) return route[0];
  if (fraction >= 1) return route[route.length - 1];

  const segmentLengths = route.map((point, index) =>
    index === 0 ? 0 : haversineKm(route[index - 1], point),
  );
  const total = segmentLengths.reduce((sum, value) => sum + value, 0);
  let target = total * fraction;
  for (let index = 1; index < route.length; index += 1) {
    if (target <= segmentLengths[index]) {
      const segmentStart = route[index - 1];
      const segmentEnd = route[index];
      const ratio = segmentLengths[index] === 0 ? 0 : target / segmentLengths[index];
      return {
        latitude:
          segmentStart.latitude +
          (segmentEnd.latitude - segmentStart.latitude) * ratio,
        longitude:
          segmentStart.longitude +
          (segmentEnd.longitude - segmentStart.longitude) * ratio,
      };
    }
    target -= segmentLengths[index];
  }
  return route[route.length - 1];
}
