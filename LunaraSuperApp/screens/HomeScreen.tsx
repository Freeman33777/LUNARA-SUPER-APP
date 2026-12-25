import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BRAND, LIGHT_CARD_SHADOW } from './theme';
import LunaraLogo from '../components/LunaraLogo';
import { useCart } from '../context/CartContext';

interface Service {
  label: string;
  icon: string;
  route?: string;
}

const SERVICES: Service[] = [
  { label: 'Food', icon: '🍲', route: 'Food' },
  { label: 'Ride', icon: '🚕', route: 'Rides' },
  { label: 'Social', icon: '👥', route: 'Social' },
  { label: 'Booking', icon: '🏨' },
  { label: 'Rentals', icon: '🏠' },
  { label: 'Tourism', icon: '🌍', route: 'Tourism' },
  { label: 'Shop', icon: '🛍️', route: 'Shop' },
  { label: 'More', icon: '⋯', route: 'More' },
];

interface PopularFood {
  name: string;
  emoji: string;
  meta: string;
  description: string;
  price: string;
  dishId: string;
}

const POPULAR_FOOD: PopularFood[] = [
  {
    name: 'Waakye - Mama Gold',
    emoji: '🍚',
    meta: '4.8 • 25-30 min • Boadi',
    description: 'Waakye + Egg + Shito',
    price: 'GH₵18',
    dishId: 'waakye-egg-shito',
  },
  {
    name: 'Jollof - Spice Hub',
    emoji: '🍛',
    meta: '4.9 • 20-25 min • Kumasi',
    description: 'Party Jollof + Chicken',
    price: 'GH₵22',
    dishId: 'party-jollof-chicken',
  },
];

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { addToCart } = useCart();
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [addedDishId, setAddedDishId] = useState<string | null>(null);

  const openFood = (term: string) => {
    setNotice(null);
    navigation.navigate('Food', {
      query: term,
      dishId: null,
      requestId: Date.now(),
    });
  };

  const openFoodDetail = (dishId: string) => {
    setNotice(null);
    navigation.navigate('Food', {
      dishId,
      query: '',
      requestId: Date.now(),
    });
  };

  const handleAddPopular = (item: PopularFood) => {
    addToCart(item.dishId, 1);
    setAddedDishId(item.dishId);
    setTimeout(() => {
      setAddedDishId((current) => (current === item.dishId ? null : current));
    }, 1600);
  };

  const submitSearch = () => {
    const term = search.trim();
    const lower = term.toLowerCase();

    if (
      !term ||
      /(waakye|jollof|food|eat|rice|banku|pizza|drink|juice|cafe|café|restaurant)/.test(
        lower,
      )
    ) {
      openFood(term);
      return;
    }
    if (/(ride|taxi|okada|pragya|car|driver)/.test(lower)) {
      setNotice(null);
      navigation.navigate('Rides');
      return;
    }
    if (/(tour|tourism|hotel|stay|museum|lake|attraction|visit)/.test(lower)) {
      setNotice(null);
      navigation.navigate('Tourism');
      return;
    }
    if (/(shop|buy|store|market|grocer)/.test(lower)) {
      setNotice(null);
      navigation.navigate('Shop');
      return;
    }
    openFood(term);
  };

  const handleServicePress = (service: Service) => {
    if (!service.route) {
      setNotice(`${service.label} is coming soon to Lunara.`);
      return;
    }
    if (service.route === 'Food') {
      openFood('');
      return;
    }
    setNotice(null);
    navigation.navigate(service.route);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View pointerEvents="none" style={styles.headerDecor}>
          <Text style={styles.stars}>✦ ✦ ✦</Text>
          <Text style={styles.moon}>🌙</Text>
        </View>

        <View style={styles.topRow}>
          <View style={styles.logoWrap}>
            <LunaraLogo size={72} />
          </View>
          <View style={styles.greet}>
            <Text style={styles.greeting}>Good evening, Ama 👋</Text>
            <Text style={styles.location}>📍 Boadi, Kumasi ▼ | Ghana</Text>
          </View>
          <TouchableOpacity
            style={styles.bell}
            onPress={() => navigation.navigate('Orders')}
            accessibilityRole="button"
            accessibilityLabel="View orders and notifications"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.bellIcon}>🔔</Text>
            <View style={styles.bellDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.ribbon}>
          <View style={[styles.ribbonSeg, styles.ribbonRed]} />
          <View style={[styles.ribbonSeg, styles.ribbonYellow]} />
          <View style={[styles.ribbonSeg, styles.ribbonGreen]} />
          <View style={[styles.ribbonSeg, styles.ribbonBlack]} />
        </View>

        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search food, rides, stays..."
            placeholderTextColor={BRAND.muted}
            returnKeyType="search"
            onSubmitEditing={submitSearch}
            autoCorrect={false}
            underlineColorAndroid="transparent"
            accessibilityLabel="Search food, rides and stays"
          />
          <TouchableOpacity
            style={styles.searchButton}
            onPress={submitSearch}
            accessibilityRole="button"
            accessibilityLabel="Search"
          >
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Explore Services</Text>
        <View style={styles.grid}>
          {SERVICES.map((service) => (
            <TouchableOpacity
              key={service.label}
              style={styles.serviceCard}
              activeOpacity={0.8}
              onPress={() => handleServicePress(service)}
              accessibilityRole="button"
              accessibilityLabel={service.label}
            >
              <Text style={styles.serviceIcon}>{service.icon}</Text>
              <Text style={styles.serviceLabel}>{service.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {notice ? (
          <TouchableOpacity
            style={styles.notice}
            activeOpacity={0.8}
            onPress={() => setNotice(null)}
            accessibilityRole="button"
            accessibilityLabel="Dismiss notice"
            accessibilityLiveRegion="polite"
          >
            <Text style={styles.noticeText}>✨ {notice} Tap to dismiss.</Text>
            <Text style={styles.noticeClose}>✕</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <TouchableOpacity
        style={styles.banner}
        activeOpacity={0.85}
        onPress={() => openFood('Waakye')}
        accessibilityRole="button"
        accessibilityLabel="Order Waakye Wednesday now"
      >
        <View style={styles.bannerCopy}>
          <View style={styles.bannerTitleRow}>
            <Text style={styles.bannerTitle}>Waakye Wednesday</Text>
            <View style={styles.bannerPricePill}>
              <Text style={styles.bannerPrice}>GH₵18</Text>
            </View>
          </View>
          <Text style={styles.bannerText}>
            Hot waakye from Mama Gold, delivered fast.
          </Text>
          <View style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>Order Now →</Text>
          </View>
        </View>
        <Text style={styles.bannerEmoji}>🍚</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Near You</Text>
        {POPULAR_FOOD.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.foodCard}
            activeOpacity={0.8}
            onPress={() => openFoodDetail(item.dishId)}
            accessibilityRole="button"
            accessibilityLabel={`View ${item.name} details`}
          >
            <View style={styles.foodImg}>
              <Text style={styles.foodEmoji}>{item.emoji}</Text>
            </View>
            <View style={styles.foodInfo}>
              <Text style={styles.foodName}>{item.name}</Text>
              <Text style={styles.foodMeta}>
                <Text style={styles.foodStar}>★</Text> {item.meta}
              </Text>
              <Text style={styles.foodDesc}>{item.description}</Text>
            </View>
            <View style={styles.foodPriceWrap}>
              <Text style={styles.foodPrice}>{item.price}</Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={(event) => {
                  event.stopPropagation();
                  handleAddPopular(item);
                }}
                activeOpacity={0.7}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                accessibilityRole="button"
                accessibilityLabel={`Add ${item.name} to cart`}
              >
                <Text style={styles.addText}>
                  {addedDishId === item.dishId ? 'Added ✓' : 'Add +'}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BRAND.page },
  content: { paddingBottom: 44 },

  header: {
    backgroundColor: BRAND.navy,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 20,
    overflow: 'hidden',
  },
  headerDecor: {
    position: 'absolute',
    top: 14,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: { color: BRAND.onNavyMuted, fontSize: 12, letterSpacing: 6 },
  moon: { fontSize: 28, marginLeft: 14, opacity: 0.9 },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  logoWrap: {
    marginRight: 10,
    flexShrink: 0,
  },
  greet: { flex: 1, minWidth: 0 },
  greeting: { color: BRAND.white, fontSize: 17, fontWeight: '700' },
  location: { color: BRAND.onNavyMuted, fontSize: 12, marginTop: 2 },
  bell: { marginLeft: 8, padding: 4 },
  bellIcon: { fontSize: 20 },
  bellDot: {
    position: 'absolute',
    top: 4,
    right: 3,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: BRAND.red,
    borderWidth: 1,
    borderColor: BRAND.navy,
  },

  ribbon: {
    flexDirection: 'row',
    height: 5,
    borderRadius: 99,
    overflow: 'hidden',
    marginTop: 12,
    marginBottom: 10,
  },
  ribbonSeg: { flex: 1, height: 5 },
  ribbonRed: { backgroundColor: '#CE1126' },
  ribbonYellow: { backgroundColor: '#FCD116' },
  ribbonGreen: { backgroundColor: '#006B3F' },
  ribbonBlack: { backgroundColor: '#000000' },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  searchIcon: { fontSize: 13 },
  searchInput: {
    flex: 1,
    minWidth: 0,
    marginLeft: 6,
    paddingVertical: 6,
    fontSize: 13,
    color: BRAND.ink,
  },
  searchButton: {
    marginLeft: 8,
    backgroundColor: BRAND.navy,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
  },
  searchButtonText: { color: BRAND.white, fontSize: 11, fontWeight: '700' },

  section: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: BRAND.navy,
    marginBottom: 12,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    width: '23%',
    backgroundColor: BRAND.white,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 4,
    alignItems: 'center',
    marginBottom: 10,
    ...LIGHT_CARD_SHADOW,
  },
  serviceIcon: { fontSize: 24, marginBottom: 6 },
  serviceLabel: { fontSize: 11, fontWeight: '600', color: BRAND.navy },

  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.goldSoft,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C0C0C0',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 6,
  },
  noticeText: {
    flex: 1,
    color: BRAND.navy,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
  },
  noticeClose: { color: BRAND.muted, fontSize: 13, fontWeight: '700', marginLeft: 8 },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.navy,
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 16,
  },
  bannerCopy: { flex: 1, minWidth: 0 },
  bannerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  bannerTitle: { color: BRAND.white, fontSize: 16, fontWeight: '700' },
  bannerPricePill: {
    backgroundColor: BRAND.white,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  bannerPrice: { color: BRAND.navy, fontSize: 13, fontWeight: '800' },
  bannerText: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
    marginBottom: 10,
  },
  bannerButton: {
    alignSelf: 'flex-start',
    backgroundColor: BRAND.gold,
    borderWidth: 1,
    borderColor: BRAND.white,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 99,
  },
  bannerButtonText: { color: BRAND.white, fontSize: 12, fontWeight: '700' },
  bannerEmoji: { fontSize: 44, marginLeft: 12 },

  foodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    ...LIGHT_CARD_SHADOW,
  },
  foodImg: {
    width: 62,
    height: 62,
    borderRadius: 12,
    backgroundColor: BRAND.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  foodEmoji: { fontSize: 32 },
  foodInfo: { flex: 1, minWidth: 0 },
  foodName: { fontSize: 14, fontWeight: '700', color: BRAND.navy },
  foodMeta: { fontSize: 11, color: BRAND.muted, marginTop: 3 },
  foodStar: { color: BRAND.navy, fontWeight: '800' },
  foodDesc: { fontSize: 11, color: BRAND.muted, marginTop: 3 },
  foodPriceWrap: { marginLeft: 8, alignItems: 'flex-end' },
  foodPrice: { fontSize: 15, fontWeight: '700', color: BRAND.navy },
  addButton: {
    backgroundColor: BRAND.navy,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 5,
    marginTop: 4,
    alignItems: 'center',
  },
  addText: { fontSize: 11, color: BRAND.white, fontWeight: '800' },
});
