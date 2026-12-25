import React, { useEffect, useState } from 'react';
import {
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  type GestureResponderEvent,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { formatAddressLine, useAddresses } from '../context/AddressContext';
import { useCart } from '../context/CartContext';
import { useSettlement } from '../context/SettlementContext';
import { useRatings } from '../context/RatingContext';
import LiveTrackingMap from '../components/LiveTrackingMap';
import { formatGhs, getCodAmounts } from '../utils/codSettlement';
import {
  ROUTE_KM,
  TRACKING_ROUTE,
  pointAlongRoute,
} from '../utils/trackingRoute';
import { BRAND, LIGHT_CARD_SHADOW } from './theme';

type Category =
  | 'All'
  | 'Waakye'
  | 'Jollof'
  | 'Banku'
  | 'Pizza'
  | 'Burgers'
  | 'Shawarma'
  | 'Local'
  | 'Drinks';

type DishCategory = Exclude<Category, 'All'>;

interface Dish {
  id: string;
  name: string;
  restaurant: string;
  area: string;
  rating: number;
  time: string;
  price: number;
  category: DishCategory;
  emoji: string;
  description: string;
}

const CATEGORIES: Category[] = [
  'All',
  'Waakye',
  'Jollof',
  'Banku',
  'Pizza',
  'Burgers',
  'Shawarma',
  'Local',
  'Drinks',
];

const CATEGORY_TINT: Record<DishCategory, string> = {
  Waakye: '#E8EAF0',
  Jollof: '#E8EAF0',
  Banku: '#E8EAF0',
  Pizza: '#E8EAF0',
  Burgers: '#E8EAF0',
  Shawarma: '#E8EAF0',
  Local: '#E8EAF0',
  Drinks: '#E8EAF0',
};

const MUTED = '#333333';

const DISHES: Dish[] = [
  {
    id: 'waakye-egg-shito',
    name: 'Waakye + Egg + Shito',
    restaurant: 'Mama Gold',
    area: 'Boadi',
    rating: 4.8,
    time: '25-30 min',
    price: 18,
    category: 'Waakye',
    emoji: '🍚',
    description: 'Hot waakye with egg, shito, gari and beef.',
  },
  {
    id: 'waakye-tilapia',
    name: 'Waakye & Tilapia',
    restaurant: 'Kejetia Chop Bar',
    area: 'Kejetia',
    rating: 4.6,
    time: '20-25 min',
    price: 32,
    category: 'Waakye',
    emoji: '🍛',
    description: 'Waakye with grilled tilapia, wele and shito.',
  },
  {
    id: 'waakye-special',
    name: 'Waakye Special',
    restaurant: 'Asanka Local Kitchen',
    area: 'Nhyiaeso',
    rating: 4.7,
    time: '25-35 min',
    price: 28,
    category: 'Waakye',
    emoji: '🍲',
    description: 'Waakye loaded with egg, beef, wele and gari.',
  },
  {
    id: 'party-jollof-chicken',
    name: 'Party Jollof + Chicken',
    restaurant: 'Spice Hub',
    area: 'Kumasi',
    rating: 4.9,
    time: '20-25 min',
    price: 22,
    category: 'Jollof',
    emoji: '🍛',
    description: 'Smoky party jollof with grilled chicken and salad.',
  },
  {
    id: 'jollof-grilled-chicken',
    name: 'Jollof & Grilled Chicken',
    restaurant: 'Asanka Local Kitchen',
    area: 'Nhyiaeso',
    rating: 4.7,
    time: '25-35 min',
    price: 45,
    category: 'Jollof',
    emoji: '🍛',
    description: 'Party jollof with half grilled chicken and plantain.',
  },
  {
    id: 'banku-tilapia',
    name: 'Banku & Grilled Tilapia',
    restaurant: 'Miliki Spot',
    area: 'Ahodwo',
    rating: 4.7,
    time: '25-35 min',
    price: 68,
    category: 'Banku',
    emoji: '🐟',
    description: 'Fresh tilapia with banku and hot pepper sauce.',
  },
  {
    id: 'banku-okro',
    name: 'Banku & Okro Stew',
    restaurant: 'Kejetia Chop Bar',
    area: 'Kejetia',
    rating: 4.6,
    time: '15-25 min',
    price: 42,
    category: 'Banku',
    emoji: '🍲',
    description: 'Banku with okro stew, fish and pepper.',
  },
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    restaurant: 'Adum Pizza & Pasta',
    area: 'Adum',
    rating: 4.5,
    time: '30-40 min',
    price: 70,
    category: 'Pizza',
    emoji: '🍕',
    description: 'Tomato, mozzarella and fresh basil.',
  },
  {
    id: 'bbq-chicken-pizza',
    name: 'BBQ Chicken Pizza',
    restaurant: 'Adum Pizza & Pasta',
    area: 'Adum',
    rating: 4.5,
    time: '30-40 min',
    price: 85,
    category: 'Pizza',
    emoji: '🍕',
    description: 'Smoky BBQ, chicken, red onion and peppers.',
  },
  {
    id: 'chicken-burger',
    name: 'Chicken Burger',
    restaurant: 'Kumasi Grill House',
    area: 'Asokwa',
    rating: 4.7,
    time: '20-30 min',
    price: 38,
    category: 'Burgers',
    emoji: '🍔',
    description: 'Crispy chicken, lettuce and spicy mayo.',
  },
  {
    id: 'beef-burger',
    name: 'Beef Burger',
    restaurant: 'Kumasi Grill House',
    area: 'Asokwa',
    rating: 4.7,
    time: '20-30 min',
    price: 42,
    category: 'Burgers',
    emoji: '🍔',
    description: 'Juicy beef patty, cheddar, lettuce and tomato.',
  },
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    restaurant: 'Kumasi Shawarma Hub',
    area: 'KNUST',
    rating: 4.8,
    time: '15-20 min',
    price: 25,
    category: 'Shawarma',
    emoji: '🌯',
    description: 'Grilled chicken, cabbage, onions and garlic sauce.',
  },
  {
    id: 'beef-shawarma',
    name: 'Beef Shawarma',
    restaurant: 'Kumasi Shawarma Hub',
    area: 'KNUST',
    rating: 4.8,
    time: '15-20 min',
    price: 30,
    category: 'Shawarma',
    emoji: '🌯',
    description: 'Spiced beef, crunchy vegetables and chilli sauce.',
  },
  {
    id: 'fufu-light-soup',
    name: 'Fufu & Light Soup',
    restaurant: 'Asanka Local Kitchen',
    area: 'Nhyiaeso',
    rating: 4.7,
    time: '25-35 min',
    price: 40,
    category: 'Local',
    emoji: '🍲',
    description: 'Pounded cassava and plantain with goat light soup.',
  },
  {
    id: 'koko-kose',
    name: 'Koko & Kose',
    restaurant: 'Mama Gold',
    area: 'Boadi',
    rating: 4.8,
    time: '15-20 min',
    price: 15,
    category: 'Local',
    emoji: '🥣',
    description: 'Millet porridge with spicy fried bean cakes.',
  },
  {
    id: 'special-fried-rice',
    name: 'Special Fried Rice',
    restaurant: "Jay's Fried Rice",
    area: 'Tafo',
    rating: 4.4,
    time: '20-30 min',
    price: 42,
    category: 'Local',
    emoji: '🍚',
    description: 'Chicken, prawns and spring onion fried rice.',
  },
  {
    id: 'sobolo-cooler',
    name: 'Sobolo Cooler',
    restaurant: 'Nsuo Juice Bar',
    area: 'Adum',
    rating: 4.6,
    time: '10-20 min',
    price: 18,
    category: 'Drinks',
    emoji: '🥤',
    description: 'Chilled hibiscus, pineapple and mint.',
  },
  {
    id: 'mango-sunrise',
    name: 'Mango Sunrise',
    restaurant: 'Nsuo Juice Bar',
    area: 'Adum',
    rating: 4.6,
    time: '10-20 min',
    price: 20,
    category: 'Drinks',
    emoji: '🥤',
    description: 'Fresh mango, orange and ginger.',
  },
];

const DELIVERY_FEE = 5;
const GENERIC_SEARCHES = ['food', 'eat', 'meal', 'meals', 'dish', 'dishes', 'restaurant', 'restaurants'];

const money = (value: number) => `GH₵${value.toFixed(2)}`;

const DELIVERY_TIME = '25-35 min';
const RIDER = { name: 'Kwame Mensah', phone: '055 987 6543' };
const TRACKING_START = 0.08;
const TRACKING_STEP = 0.015;
const TRACKING_PREPARING_UNTIL = 0.125;
const AUTO_RELEASE_MS = 2 * 60 * 60 * 1000;

const PAYMENT_METHODS = [
  { label: 'MTN MoMo', icon: '📱', protected: true },
  { label: 'Telecel Cash', icon: '📲', protected: true },
  { label: 'AirtelTigo Money', icon: '💳', protected: true },
  { label: 'Card', icon: '💳', protected: true },
  { label: 'Cash on Delivery', icon: '💵', protected: false },
];

const PROTECTED_PAYMENT_BADGE =
  '🛡️ Order Protection - Money held, full refund if problem.';
const COD_PAYMENT_BADGE =
  'Cash on Delivery - No Order Protection. Please check your food before you pay rider. No refund via app for cash orders - resolve with rider.';

const ORDER_STAGES = ['Preparing', 'On the way', 'Delivered'];

interface PlacedOrder {
  number: string;
  total: number;
  payment: string;
  deliveryTime: string;
  address: string;
  customerName: string;
  customerPhone: string;
  itemCount: number;
  items: { name: string; qty: number; price: number; emoji: string }[];
}

interface NoticeBannerProps {
  text: string;
  onDismiss: () => void;
}

function NoticeBanner({ text, onDismiss }: NoticeBannerProps) {
  return (
    <View style={styles.notice} accessibilityLiveRegion="polite">
      <Text style={styles.noticeText}>✓ {text}</Text>
      <TouchableOpacity
        onPress={onDismiss}
        accessibilityRole="button"
        accessibilityLabel="Dismiss message"
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={styles.noticeClose}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function FoodScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { selectedAddress } = useAddresses();
  const { cart, addToCart, setItemQuantity, clearCart } = useCart();
  const { recordCodDelivery, codOrders, isRiderBlocked } = useSettlement();
  const { addRatings } = useRatings();
  const initialQuery =
    typeof route.params?.query === 'string' ? route.params.query : '';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<Category>('All');
  const [detailId, setDetailId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState<string | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('MTN MoMo');
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [trackingRole, setTrackingRole] = useState<'customer' | 'rider'>(
    'customer',
  );
  const [trackingProgress, setTrackingProgress] = useState(TRACKING_START);
  const [paymentReleased, setPaymentReleased] = useState(false);
  const [releaseMethod, setReleaseMethod] = useState<
    'customer' | 'auto' | null
  >(null);
  const [ratingStep, setRatingStep] = useState<
    'seller' | 'rider' | 'thanks' | null
  >(null);
  const [sellerStars, setSellerStars] = useState(0);
  const [riderStars, setRiderStars] = useState(0);
  const [sellerComment, setSellerComment] = useState('');
  const [riderComment, setRiderComment] = useState('');
  const [ratingError, setRatingError] = useState<string | null>(null);

  // Home opens Food with a query (search, category or banner) or a dishId
  // (a Popular Near You card). Every navigation passes a fresh requestId.
  useEffect(() => {
    const requestedDishId =
      typeof route.params?.dishId === 'string' ? route.params.dishId : null;
    const validDishId =
      requestedDishId && DISHES.some((dish) => dish.id === requestedDishId)
        ? requestedDishId
        : null;

    if (!validDishId && typeof route.params?.query !== 'string') return;

    setQuery(validDishId ? '' : route.params.query);
    setCategory('All');
    setDetailId(validDishId);
    setCartOpen(false);
    setQuantity(1);
    setNotice(null);
    setCheckoutOpen(false);
    setPaymentMethod('MTN MoMo');
    setPlacedOrder(null);
    setTrackingOpen(false);
    setTrackingRole('customer');
    setTrackingProgress(TRACKING_START);
    setPaymentReleased(false);
    setReleaseMethod(null);
    setRatingStep(null);
    setSellerStars(0);
    setRiderStars(0);
    setSellerComment('');
    setRiderComment('');
    setRatingError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.params?.requestId]);

  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(null), 4500);
    return () => clearTimeout(timeout);
  }, [notice]);

  // Simulated live tracking: a new point on the Kejetia -> Boadi route is
  // sampled every second. The map component animates smoothly between samples.
  useEffect(() => {
    if (!trackingOpen || !placedOrder) return;
    const interval = setInterval(() => {
      setTrackingProgress((previous) =>
        Math.min(1, Number((previous + TRACKING_STEP).toFixed(3))),
      );
    }, 1000);
    return () => clearInterval(interval);
  }, [trackingOpen, placedOrder]);

  const normalizedQuery = query.trim().toLowerCase();
  const searchTerm = GENERIC_SEARCHES.includes(normalizedQuery)
    ? ''
    : normalizedQuery;

  const filteredDishes = DISHES.filter((dish) => {
    if (category !== 'All' && dish.category !== category) return false;
    if (!searchTerm) return true;
    return [
      dish.name,
      dish.restaurant,
      dish.area,
      dish.category,
      dish.description,
    ].some((value) => value.toLowerCase().includes(searchTerm));
  });

  const selectedDish = detailId
    ? DISHES.find((dish) => dish.id === detailId)
    : undefined;

  const cartItems = DISHES.filter((dish) => (cart[dish.id] || 0) > 0).map(
    (dish) => ({ dish, qty: cart[dish.id] }),
  );
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.dish.price * item.qty,
    0,
  );
  const deliveryFee = cartCount > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  const riderPosition = pointAlongRoute(TRACKING_ROUTE, trackingProgress);
  const trackingStage =
    trackingProgress < TRACKING_PREPARING_UNTIL
      ? 0
      : trackingProgress >= 1
        ? 2
        : 1;
  const remainingKm = Math.max(0, ROUTE_KM * (1 - trackingProgress));
  const remainingMinutes =
    trackingProgress >= 1
      ? 0
      : Math.max(1, Math.ceil((1 - trackingProgress) * 20));
  const liveInfoText =
    trackingProgress >= 1
      ? 'Rider has arrived - 0 km'
      : `Rider is ${remainingMinutes} min away - ${remainingKm.toFixed(1)} km`;
  const isCashPayment = paymentMethod === 'Cash on Delivery';
  const orderIsCash = placedOrder?.payment === 'Cash on Delivery';

  // If the customer does not confirm a delivered order within two hours,
  // release the seller's payment automatically.
  useEffect(() => {
    if (!placedOrder || orderIsCash || trackingStage < 2 || paymentReleased) {
      return;
    }
    const timeout = setTimeout(() => {
      setPaymentReleased(true);
      setReleaseMethod('auto');
    }, AUTO_RELEASE_MS);
    return () => clearTimeout(timeout);
  }, [placedOrder, orderIsCash, trackingStage, paymentReleased]);

  const codSettlement =
    placedOrder && orderIsCash
      ? getCodAmounts(placedOrder.total, DELIVERY_FEE)
      : null;
  const currentCodSettlement =
    placedOrder && orderIsCash
      ? codOrders.find((order) => order.orderNumber === placedOrder.number)
      : undefined;

  // Once a COD delivery is completed, the rider holds the seller's food
  // amount until they settle it through Rider Wallet.
  useEffect(() => {
    if (!placedOrder || !orderIsCash || trackingStage < 2) return;
    recordCodDelivery({
      orderNumber: placedOrder.number,
      total: placedOrder.total,
      riderFee: DELIVERY_FEE,
    });
  }, [placedOrder, orderIsCash, trackingStage, recordCodDelivery]);

  const openDetail = (dishId: string) => {
    setDetailId(dishId);
    setCartOpen(false);
    setCheckoutOpen(false);
    setTrackingOpen(false);
    setPlacedOrder(null);
    setQuantity(1);
    setNotice(null);
  };

  const openCart = () => {
    setDetailId(null);
    setCartOpen(true);
    setCheckoutOpen(false);
    setTrackingOpen(false);
    setPlacedOrder(null);
    setQuantity(1);
    setNotice(null);
  };

  const handleBack = () => {
    if (trackingOpen) {
      setTrackingOpen(false);
      setTrackingRole('customer');
      return;
    }
    if (placedOrder) {
      setPlacedOrder(null);
      setTrackingOpen(false);
      setPaymentReleased(false);
      setReleaseMethod(null);
      setRatingStep(null);
      setSellerStars(0);
      setRiderStars(0);
      setSellerComment('');
      setRiderComment('');
      setRatingError(null);
      setTrackingProgress(TRACKING_START);
      setCheckoutOpen(false);
      setDetailId(null);
      setCartOpen(false);
      setNotice(null);
      navigation.navigate('Home');
      return;
    }
    if (checkoutOpen) {
      setCheckoutOpen(false);
      setCartOpen(true);
      return;
    }
    if (detailId || cartOpen) {
      setDetailId(null);
      setCartOpen(false);
      setQuantity(1);
      setNotice(null);
      return;
    }
    navigation.navigate('Home');
  };

  const addFromList = (dish: Dish, event: GestureResponderEvent) => {
    event.stopPropagation();
    addToCart(dish.id, 1);
    setNotice(`Added ${dish.name} to cart.`);
  };

  const addFromDetail = (dish: Dish) => {
    addToCart(dish.id, quantity);
    setNotice(`Added ${quantity} × ${dish.name} to cart.`);
    setQuantity(1);
  };

  const openCheckout = () => {
    if (cartCount === 0) return;
    setCartOpen(false);
    setDetailId(null);
    setCheckoutOpen(true);
    setTrackingOpen(false);
    setPlacedOrder(null);
    setNotice(null);
    setQuantity(1);
  };

  const payNow = () => {
    if (cartCount === 0) return;
    const orderNumber = `LUN-${Math.floor(1000 + Math.random() * 9000)}`;
    setPlacedOrder({
      number: orderNumber,
      total,
      payment: paymentMethod,
      deliveryTime: DELIVERY_TIME,
      address: formatAddressLine(selectedAddress),
      customerName: selectedAddress.fullName,
      customerPhone: selectedAddress.phone,
      itemCount: cartCount,
      items: cartItems.map(({ dish, qty }) => ({
        name: dish.name,
        qty,
        price: dish.price,
        emoji: dish.emoji,
      })),
    });
    clearCart();
    setCartOpen(false);
    setDetailId(null);
    setCheckoutOpen(false);
    setTrackingOpen(false);
    setTrackingRole('customer');
    setTrackingProgress(TRACKING_START);
    setPaymentReleased(false);
    setReleaseMethod(null);
    setRatingStep(null);
    setSellerStars(0);
    setRiderStars(0);
    setSellerComment('');
    setRiderComment('');
    setRatingError(null);
    setNotice(null);
    setQuantity(1);
  };

  const openTracking = () => {
    if (!placedOrder) return;
    setTrackingOpen(true);
    setTrackingRole('customer');
    setNotice(null);
  };

  const callPhone = (phone: string) => {
    const dialable = phone.replace(/[^\d+]/g, '');
    if (!dialable) return;
    Linking.openURL(`tel:${dialable}`).catch(() => {});
  };

  const confirmDelivery = () => {
    if (!placedOrder) return;
    setPaymentReleased(true);
    setReleaseMethod('customer');
    setSellerStars(0);
    setRiderStars(0);
    setSellerComment('');
    setRiderComment('');
    setRatingError(null);
    setRatingStep('seller');
  };

  const goToRiderRating = () => {
    if (sellerStars < 1) {
      setRatingError('Please select a star rating for the food.');
      return;
    }
    setRatingError(null);
    setRatingStep('rider');
  };

  const submitRatings = () => {
    if (riderStars < 1) {
      setRatingError('Please select a star rating for the rider.');
      return;
    }
    addRatings(sellerStars, riderStars);
    setRatingError(null);
    setRatingStep('thanks');
  };

  const finishRating = () => {
    setRatingStep(null);
    setSellerStars(0);
    setRiderStars(0);
    setSellerComment('');
    setRiderComment('');
    setRatingError(null);
    setPlacedOrder(null);
    setTrackingOpen(false);
    setPaymentReleased(false);
    setReleaseMethod(null);
    setTrackingProgress(TRACKING_START);
    setCheckoutOpen(false);
    setDetailId(null);
    setCartOpen(false);
    setNotice(null);
    navigation.navigate('Home');
  };

  useEffect(() => {
    if (ratingStep !== 'thanks') return;
    const timeout = setTimeout(() => {
      finishRating();
    }, 1800);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ratingStep]);

  const openReportProblem = () => {
    if (!placedOrder) return;
    navigation.navigate('ReportProblem', {
      orderNumber: placedOrder.number,
      requestId: Date.now(),
    });
  };

  const listTitle = searchTerm
    ? 'Search results'
    : category === 'All'
      ? 'Popular in Kumasi'
      : `${category} in Kumasi`;

  const headerTitle = trackingOpen
    ? 'Track Order'
    : placedOrder
      ? 'Order Placed'
      : checkoutOpen
        ? 'Checkout'
        : 'Food';

  const showCartInHeader = !placedOrder && !checkoutOpen;

  const backLabel = trackingOpen
    ? 'Back to order confirmation'
    : placedOrder
      ? 'Back to Home'
      : checkoutOpen
        ? 'Back to cart'
        : detailId || cartOpen
          ? 'Back to food list'
          : 'Back to Home';

  const header = (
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
        {showCartInHeader ? (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={openCart}
            accessibilityRole="button"
            accessibilityLabel={`Open cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Text style={styles.cartIcon}>🛒</Text>
            {cartCount > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>
                  {cartCount > 99 ? '99+' : cartCount}
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        ) : (
          <View style={styles.iconSpacer} />
        )}
      </View>

      {!detailId && !cartOpen && !checkoutOpen && !placedOrder ? (
        <>
          <Text style={styles.headerSubtitle}>
            Kumasi, Ghana · Delivered to your door
          </Text>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={(value) => {
                setQuery(value);
                setCategory('All');
                setNotice(null);
              }}
              placeholder="Search waakye, jollof, pizza..."
              placeholderTextColor={BRAND.muted}
              returnKeyType="search"
              autoCorrect={false}
              underlineColorAndroid="transparent"
              accessibilityLabel="Search waakye, jollof, pizza"
            />
            {query.length > 0 ? (
              <TouchableOpacity
                onPress={() => setQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Text style={styles.clearSearch}>✕</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </>
      ) : null}
    </View>
  );

  if (checkoutOpen) {
    return (
      <View style={styles.screen}>
        {header}
        <ScrollView
          key="checkout"
          style={styles.scroll}
          contentContainerStyle={styles.checkoutContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.checkoutLead}>
            Confirm delivery and choose how to pay.
          </Text>

          <Text style={styles.sectionLabel}>Delivery address</Text>
          <TouchableOpacity
            style={styles.checkoutInfoCard}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('Addresses', {
                source: 'checkout',
                requestId: Date.now(),
              })
            }
            accessibilityRole="button"
            accessibilityLabel={`Delivery address: ${formatAddressLine(selectedAddress)}. Tap to change.`}
          >
            <View style={styles.checkoutInfoIcon}>
              <Text style={styles.checkoutInfoEmoji}>📍</Text>
            </View>
            <View style={styles.checkoutInfoCopy}>
              <Text style={styles.checkoutInfoValue}>
                {formatAddressLine(selectedAddress)}
              </Text>
              <Text style={styles.checkoutInfoHint}>
                {selectedAddress.fullName} · {selectedAddress.label}
              </Text>
              <Text style={styles.checkoutInfoHint}>
                {selectedAddress.phone} · Tap to change
              </Text>
            </View>
            <Text style={styles.changeChevron}>›</Text>
          </TouchableOpacity>

          <Text style={styles.sectionLabel}>Delivery time</Text>
          <View style={styles.checkoutInfoCard}>
            <View style={styles.checkoutInfoIcon}>
              <Text style={styles.checkoutInfoEmoji}>🕒</Text>
            </View>
            <View style={styles.checkoutInfoCopy}>
              <Text style={styles.checkoutInfoValue}>{DELIVERY_TIME}</Text>
              <Text style={styles.checkoutInfoHint}>Standard delivery</Text>
            </View>
          </View>

          <Text style={styles.sectionLabel}>Payment method</Text>
          {PAYMENT_METHODS.map((method) => {
            const selected = paymentMethod === method.label;
            return (
              <TouchableOpacity
                key={method.label}
                style={[styles.paymentRow, selected && styles.paymentRowActive]}
                onPress={() => setPaymentMethod(method.label)}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                aria-checked={selected}
                accessibilityLabel={method.label}
              >
                <View style={styles.paymentIconTile}>
                  <Text style={styles.paymentEmoji}>{method.icon}</Text>
                </View>
                <View style={styles.paymentTextWrap}>
                  <Text
                    style={[
                      styles.paymentLabel,
                      selected && styles.paymentLabelActive,
                    ]}
                  >
                    {method.label}
                  </Text>
                  <View
                    style={[
                      styles.paymentTag,
                      method.protected
                        ? styles.paymentTagProtected
                        : styles.paymentTagCod,
                    ]}
                  >
                    <Text
                      style={[
                        styles.paymentTagText,
                        method.protected
                          ? styles.paymentTagTextProtected
                          : styles.paymentTagTextCod,
                      ]}
                    >
                      {method.protected ? '🛡️ Protected' : 'No Protection'}
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.radioOuter,
                    selected && styles.radioOuterActive,
                  ]}
                >
                  {selected ? <View style={styles.radioDot} /> : null}
                </View>
              </TouchableOpacity>
            );
          })}

          <View
            style={[
              styles.protectionBox,
              isCashPayment && styles.protectionBoxCash,
            ]}
            accessibilityLabel={
              isCashPayment ? COD_PAYMENT_BADGE : PROTECTED_PAYMENT_BADGE
            }
          >
            {isCashPayment ? (
              <Text style={styles.codWarningText}>{COD_PAYMENT_BADGE}</Text>
            ) : (
              <>
                <Text style={styles.protectionTitle}>
                  {PROTECTED_PAYMENT_BADGE}
                </Text>
                <Text style={styles.protectionText}>
                  Your money is safe. Pay now, we hold it. Seller gets paid only
                  after you confirm delivery. Full refund if food never arrives
                  or is wrong.
                </Text>
              </>
            )}
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>{money(subtotal)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>{money(deliveryFee)}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRowLast}>
              <Text style={styles.summaryTotalLabel}>Total</Text>
              <View style={styles.summaryTotalChip}>
                <Text style={styles.summaryTotalValue}>{money(total)}</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={payNow}
            accessibilityRole="button"
            accessibilityLabel={`Pay ${money(total)}`}
          >
            <Text style={styles.checkoutText}>Pay {money(total)}</Text>
          </TouchableOpacity>
          <Text style={styles.secureNote}>
            🔒 Secure checkout · Lunara Payments
          </Text>
        </ScrollView>
      </View>
    );
  }

  if (placedOrder && !trackingOpen) {
    return (
      <View style={styles.screen}>
        {header}
        <ScrollView
          key="success"
          style={styles.scroll}
          contentContainerStyle={styles.successContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.successIcon}>
            <Text style={styles.successCheck}>✓</Text>
          </View>
          <Text style={styles.successTitle}>Order Placed!</Text>
          <Text style={styles.successSubtitle}>
            Your waakye is being prepared
          </Text>

          <View style={styles.orderNumberCard}>
            <Text style={styles.orderNumberLabel}>Order Number</Text>
            <Text style={styles.orderNumber}>{placedOrder.number}</Text>
          </View>

          <View
            style={[
              styles.orderProtectionBadge,
              orderIsCash
                ? styles.orderProtectionBadgeCash
                : styles.orderProtectionBadgeProtected,
            ]}
            accessibilityLabel={
              orderIsCash
                ? `Cash on Delivery - Pay ${money(placedOrder.total)} to rider on delivery`
                : '🛡️ Protected - Payment Held'
            }
          >
            <Text
              style={[
                styles.orderProtectionBadgeText,
                orderIsCash && styles.orderProtectionBadgeTextCash,
              ]}
            >
              {orderIsCash
                ? `Cash on Delivery - Pay ${money(placedOrder.total)} to rider on delivery`
                : '🛡️ Protected - Payment Held'}
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Items</Text>
              <Text style={styles.summaryValue}>
                {placedOrder.itemCount}{' '}
                {placedOrder.itemCount === 1 ? 'item' : 'items'}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Payment</Text>
              <Text style={styles.summaryValue}>{placedOrder.payment}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>
                {placedOrder.deliveryTime}
              </Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRowLast}>
              <Text style={styles.summaryTotalLabel}>
                {orderIsCash ? 'Total due' : 'Total paid'}
              </Text>
              <View style={styles.summaryTotalChip}>
                <Text style={styles.summaryTotalValue}>
                  {money(placedOrder.total)}
                </Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={openTracking}
            accessibilityRole="button"
            accessibilityLabel="Track Order"
          >
            <Text style={styles.checkoutText}>Track Order</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.homeLinkButton}
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
          >
            <Text style={styles.homeLinkText}>Back to Home</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (placedOrder && trackingOpen) {
    return (
      <View style={styles.screen}>
        {header}
        <ScrollView
          key="tracking"
          style={styles.scroll}
          contentContainerStyle={styles.trackingContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.mapFrame}>
            <LiveTrackingMap rider={riderPosition} />
            <View style={styles.mapOrderBadge}>
              <Text style={styles.mapOrderBadgeText}>
                ORDER {placedOrder.number}
              </Text>
            </View>
            <View style={styles.mapLiveBadge}>
              <View style={styles.mapLiveDot} />
              <Text style={styles.mapLiveText}>LIVE</Text>
            </View>
          </View>

          <View style={styles.liveInfoCard}>
            <View style={styles.liveInfoTop}>
              <View style={styles.liveInfoPulse} />
              <Text style={styles.liveInfoText}>{liveInfoText}</Text>
            </View>
            <View style={styles.liveStatusRow}>
              <Text style={styles.liveStatusLabel}>STATUS</Text>
              <Text style={styles.liveStatusValue}>
                {ORDER_STAGES[trackingStage]}
              </Text>
              <Text style={styles.liveUpdateNote}>Updates every 1s</Text>
            </View>
            <View style={styles.liveDivider} />
            {trackingRole === 'customer' ? (
              <View style={styles.contactRow}>
                <View style={styles.contactAvatar}>
                  <Text style={styles.contactEmoji}>🛵</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactRole}>YOUR RIDER</Text>
                  <Text style={styles.contactName}>{RIDER.name}</Text>
                  <Text style={styles.contactPhone}>{RIDER.phone}</Text>
                </View>
                <TouchableOpacity
                  style={styles.callButton}
                  onPress={() => callPhone(RIDER.phone)}
                  accessibilityRole="button"
                  accessibilityLabel={`Call Rider at ${RIDER.phone}`}
                >
                  <Text style={styles.callButtonText}>Call Rider</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.contactRow}>
                <View style={styles.contactAvatar}>
                  <Text style={styles.contactEmoji}>👤</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactRole}>CUSTOMER</Text>
                  <Text style={styles.contactName}>
                    {placedOrder.customerName}
                  </Text>
                  <Text style={styles.contactPhone}>
                    {placedOrder.customerPhone}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.callButton}
                  onPress={() => callPhone(placedOrder.customerPhone)}
                  accessibilityRole="button"
                  accessibilityLabel={`Call Customer at ${placedOrder.customerPhone}`}
                >
                  <Text style={styles.callButtonText}>Call Customer</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <View
            style={styles.progressCard}
            accessibilityLabel="Order status steps: Preparing, then On the way, then Delivered"
          >
            {ORDER_STAGES.map((stage, index) => {
              const highlighted = index <= trackingStage;
              return (
                <React.Fragment key={stage}>
                  {index > 0 ? (
                    <Text style={styles.stageArrow}>→</Text>
                  ) : null}
                  <View style={styles.stage}>
                    <View
                      style={[
                        styles.stageCircle,
                        highlighted && styles.stageCircleActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.stageNumber,
                          highlighted && styles.stageNumberActive,
                        ]}
                      >
                        {index < trackingStage ? '✓' : index + 1}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.stageLabel,
                        highlighted && styles.stageLabelActive,
                      ]}
                    >
                      {stage}
                    </Text>
                  </View>
                </React.Fragment>
              );
            })}
          </View>

          {trackingRole === 'rider' &&
          orderIsCash &&
          trackingStage === 2 &&
          codSettlement ? (
            <View style={styles.riderSettlementCard}>
              <Text style={styles.riderSettlementEyebrow}>
                COD RIDER SETTLEMENT
              </Text>
              <Text style={styles.riderSettlementText}>
                You collected {formatGhs(codSettlement.total)} cash from
                customer. Keep {formatGhs(codSettlement.riderFee)} as your pay.
                You owe Lunara {formatGhs(codSettlement.foodAmount)} for seller.
              </Text>
              {currentCodSettlement?.status === 'settled' ? (
                <Text style={styles.riderSettlementSettled}>
                  ✓ Settled with Lunara
                </Text>
              ) : null}
              <TouchableOpacity
                style={styles.riderWalletButton}
                onPress={() =>
                  navigation.navigate('RiderWallet', {
                    source: 'rider',
                    requestId: Date.now(),
                  })
                }
                accessibilityRole="button"
                accessibilityLabel="Open Rider Wallet"
              >
                <Text style={styles.riderWalletButtonText}>
                  Open Rider Wallet
                </Text>
              </TouchableOpacity>
              {isRiderBlocked ? (
                <Text style={styles.riderBlockedNotice}>
                  Settle your wallet to take new orders.
                </Text>
              ) : null}
            </View>
          ) : null}

          {trackingRole === 'customer' && trackingStage === 2 ? (
            paymentReleased ? (
              <View style={styles.releasedCard} accessibilityLiveRegion="polite">
                <Text style={styles.releasedCheck}>✓</Text>
                <View style={styles.releasedCopy}>
                  <Text style={styles.releasedTitle}>
                    {orderIsCash
                      ? 'Delivery Confirmed'
                      : 'Payment Released to Seller'}
                  </Text>
                  <Text style={styles.releasedNote}>
                    {orderIsCash
                      ? 'You paid cash to rider.'
                      : releaseMethod === 'auto'
                        ? 'Auto-released after 2 hours without confirmation.'
                        : 'Thanks for confirming your delivery.'}
                  </Text>
                </View>
              </View>
            ) : orderIsCash ? (
              <View style={styles.deliveryActionCard}>
                <Text style={styles.deliveryActionTitle}>Cash on Delivery</Text>
                <Text style={styles.deliveryActionText}>
                  You paid cash to rider. Confirm you received your food.
                </Text>
                <TouchableOpacity
                  style={styles.confirmButton}
                  onPress={confirmDelivery}
                  accessibilityRole="button"
                  accessibilityLabel="Confirm Delivered"
                >
                  <Text style={styles.confirmButtonText}>
                    Confirm Delivered
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.deliveryActionCard}>
                <Text style={styles.deliveryActionTitle}>
                  Delivery confirmation
                </Text>
                <Text style={styles.deliveryActionText}>
                  Confirm to release payment to seller. If you don't confirm
                  within 2 hours, payment releases automatically.
                </Text>
                <TouchableOpacity
                  style={styles.confirmButton}
                  onPress={confirmDelivery}
                  accessibilityRole="button"
                  accessibilityLabel="Confirm Delivered"
                >
                  <Text style={styles.confirmButtonText}>
                    Confirm Delivered
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.reportProblemButton}
                  onPress={openReportProblem}
                  accessibilityRole="button"
                  accessibilityLabel="Report Problem"
                >
                  <Text style={styles.reportProblemButtonText}>
                    Report Problem
                  </Text>
                </TouchableOpacity>
              </View>
            )
          ) : null}

          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery address</Text>
              <Text style={styles.summaryValue}>{placedOrder.address}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery time</Text>
              <Text style={styles.summaryValue}>
                {placedOrder.deliveryTime}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryRowNoMargin]}>
              <Text style={styles.summaryLabel}>Payment</Text>
              <Text style={styles.summaryValue}>{placedOrder.payment}</Text>
            </View>
          </View>

          <View style={styles.roleSwitchRow}>
            <Text style={styles.roleSwitchLabel}>View as</Text>
            {(['customer', 'rider'] as const).map((role) => {
              const active = trackingRole === role;
              return (
                <TouchableOpacity
                  key={role}
                  style={[styles.roleChip, active && styles.roleChipActive]}
                  onPress={() => setTrackingRole(role)}
                  accessibilityRole="button"
                  accessibilityLabel={
                    role === 'customer' ? 'Customer view' : 'Rider view'
                  }
                  accessibilityState={{ selected: active }}
                  aria-selected={active}
                >
                  <Text
                    style={[
                      styles.roleChipText,
                      active && styles.roleChipTextActive,
                    ]}
                  >
                    {role === 'customer' ? 'Customer view' : 'Rider view'}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.homeLinkButton}
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Back to order confirmation"
          >
            <Text style={styles.homeLinkText}>Back to Order</Text>
          </TouchableOpacity>
        </ScrollView>
        {ratingStep !== null ? (
          <Modal
            visible
            transparent
            animationType="fade"
            onRequestClose={() => {}}
          >
            <View style={styles.ratingOverlay}>
              <View style={styles.ratingCard}>
                {ratingStep === 'seller' ? (
                  <>
                    <Text style={styles.ratingStepLabel}>STEP 1 OF 2</Text>
                    <Text style={styles.ratingTitle}>Rate Seller / Food</Text>
                    <Text style={styles.ratingSubtitle}>
                      Food quality? Hot / Fresh?
                    </Text>
                    <View style={styles.ratingStarsRow}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <TouchableOpacity
                          key={star}
                          style={styles.ratingStarButton}
                          onPress={() => {
                            setSellerStars(star);
                            setRatingError(null);
                          }}
                          accessibilityRole="button"
                          accessibilityLabel={`Food rating ${star} ${
                            star === 1 ? 'star' : 'stars'
                          }`}
                          accessibilityState={{
                            selected: sellerStars === star,
                          }}
                          hitSlop={6}
                        >
                          <Text
                            style={[
                              styles.ratingStar,
                              star <= sellerStars && styles.ratingStarActive,
                            ]}
                          >
                            ★
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                    <TextInput
                      style={styles.ratingCommentInput}
                      value={sellerComment}
                      onChangeText={setSellerComment}
                      placeholder="Comment (optional)"
                      placeholderTextColor={BRAND.muted}
                      multiline
                      textAlignVertical="top"
                      accessibilityLabel="Food comment (optional)"
                    />
                    {ratingError ? (
                      <Text style={styles.ratingError}>{ratingError}</Text>
                    ) : null}
                    <TouchableOpacity
                      style={styles.ratingPrimaryButton}
                      onPress={goToRiderRating}
                      accessibilityRole="button"
                      accessibilityLabel="Next - Rate Rider"
                    >
                      <Text style={styles.ratingPrimaryButtonText}>
                        Next - Rate Rider
                      </Text>
                    </TouchableOpacity>
                  </>
                ) : ratingStep === 'rider' ? (
                  <>
                    <Text style={styles.ratingStepLabel}>STEP 2 OF 2</Text>
                    <Text style={styles.ratingTitle}>Rate Rider</Text>
                    <Text style={styles.ratingSubtitle}>
                      Rider was polite? Fast? Food handled well?
                    </Text>
                    <View style={styles.ratingStarsRow}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <TouchableOpacity
                          key={star}
                          style={styles.ratingStarButton}
                          onPress={() => {
                            setRiderStars(star);
                            setRatingError(null);
                          }}
                          accessibilityRole="button"
                          accessibilityLabel={`Rider rating ${star} ${
                            star === 1 ? 'star' : 'stars'
                          }`}
                          accessibilityState={{
                            selected: riderStars === star,
                          }}
                          hitSlop={6}
                        >
                          <Text
                            style={[
                              styles.ratingStar,
                              star <= riderStars && styles.ratingStarActive,
                            ]}
                          >
                            ★
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                    <TextInput
                      style={styles.ratingCommentInput}
                      value={riderComment}
                      onChangeText={setRiderComment}
                      placeholder="Comment (optional)"
                      placeholderTextColor={BRAND.muted}
                      multiline
                      textAlignVertical="top"
                      accessibilityLabel="Rider comment (optional)"
                    />
                    {ratingError ? (
                      <Text style={styles.ratingError}>{ratingError}</Text>
                    ) : null}
                    <TouchableOpacity
                      style={styles.ratingPrimaryButton}
                      onPress={submitRatings}
                      accessibilityRole="button"
                      accessibilityLabel="Submit Ratings"
                    >
                      <Text style={styles.ratingPrimaryButtonText}>
                        Submit Ratings
                      </Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <View style={styles.ratingThanksIcon}>
                      <Text style={styles.ratingThanksCheck}>✓</Text>
                    </View>
                    <Text style={styles.ratingThanksTitle}>
                      Thank you! Your rating helps Lunara.
                    </Text>
                    <TouchableOpacity
                      style={styles.ratingPrimaryButton}
                      onPress={finishRating}
                      accessibilityRole="button"
                      accessibilityLabel="Back to Home"
                    >
                      <Text style={styles.ratingPrimaryButtonText}>
                        Back to Home
                      </Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>
          </Modal>
        ) : null}
      </View>
    );
  }

  if (selectedDish) {
    const detailTotal = selectedDish.price * quantity;
    return (
      <View style={styles.screen}>
        {header}
        <ScrollView
          key={`detail-${selectedDish.id}`}
          style={styles.scroll}
          contentContainerStyle={styles.detailContent}
          showsVerticalScrollIndicator={false}
        >
          {notice ? (
            <NoticeBanner text={notice} onDismiss={() => setNotice(null)} />
          ) : null}

          <View
            style={[
              styles.detailHero,
              { backgroundColor: CATEGORY_TINT[selectedDish.category] },
            ]}
          >
            <Text style={styles.detailEmoji}>{selectedDish.emoji}</Text>
          </View>

          <View style={styles.detailBody}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryBadgeText}>
                {selectedDish.category.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.detailName}>{selectedDish.name}</Text>
            <View style={styles.detailMetaRow}>
              <Text style={styles.detailRating}>
                ★ {selectedDish.rating.toFixed(1)}
              </Text>
              <Text style={styles.metaDot}>•</Text>
              <Text style={styles.detailMetaText}>{selectedDish.time}</Text>
            </View>

            <View style={styles.restaurantCard}>
              <View style={styles.restaurantIconTile}>
                <Text style={styles.restaurantIcon}>🏪</Text>
              </View>
              <View style={styles.restaurantInfo}>
                <Text style={styles.restaurantName}>
                  {selectedDish.restaurant}
                </Text>
                <Text style={styles.restaurantArea}>
                  📍 {selectedDish.area}, Kumasi
                </Text>
              </View>
            </View>

            <Text style={styles.description}>{selectedDish.description}</Text>

            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Price</Text>
              <View style={styles.detailPriceChip}>
                <Text style={styles.detailPriceText}>
                  {money(selectedDish.price)}
                </Text>
              </View>
            </View>

            <View style={styles.quantityCard}>
              <View style={styles.quantityCopy}>
                <Text style={styles.quantityLabel}>Quantity</Text>
                <Text style={styles.quantityHint}>
                  How many do you want?
                </Text>
              </View>
              <View style={styles.stepper}>
                <TouchableOpacity
                  style={[
                    styles.stepButton,
                    quantity <= 1 && styles.stepButtonDisabled,
                  ]}
                  disabled={quantity <= 1}
                  onPress={() => setQuantity((value) => Math.max(1, value - 1))}
                  accessibilityRole="button"
                  accessibilityLabel="Decrease quantity"
                  accessibilityState={{ disabled: quantity <= 1 }}
                >
                  <Text style={styles.stepButtonText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.quantityValue}>{quantity}</Text>
                <TouchableOpacity
                  style={styles.stepButton}
                  onPress={() => setQuantity((value) => Math.min(20, value + 1))}
                  accessibilityRole="button"
                  accessibilityLabel="Increase quantity"
                >
                  <Text style={styles.stepButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={styles.addToCartButton}
              onPress={() => addFromDetail(selectedDish)}
              accessibilityRole="button"
              accessibilityLabel={`Add to Cart, ${quantity} ${selectedDish.name}, ${money(detailTotal)}`}
            >
              <Text style={styles.addToCartText}>
                Add to Cart · {money(detailTotal)}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  if (cartOpen) {
    return (
      <View style={styles.screen}>
        {header}
        <ScrollView
          key="cart"
          style={styles.scroll}
          contentContainerStyle={styles.cartContent}
          showsVerticalScrollIndicator={false}
        >
          {notice ? (
            <NoticeBanner text={notice} onDismiss={() => setNotice(null)} />
          ) : null}

          <View style={styles.cartHeader}>
            <Text style={styles.cartTitle}>Your cart</Text>
            <Text style={styles.cartSubtitle}>
              {cartCount} item{cartCount === 1 ? '' : 's'} from Kumasi
            </Text>
          </View>

          {cartItems.length === 0 ? (
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyEmoji}>🛒</Text>
              <Text style={styles.emptyTitle}>Your cart is empty</Text>
              <Text style={styles.emptyText}>
                Add something delicious from Kumasi.
              </Text>
              <TouchableOpacity
                style={styles.emptyButton}
                onPress={() => setCartOpen(false)}
                accessibilityRole="button"
              >
                <Text style={styles.emptyButtonText}>Browse food</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {cartItems.map(({ dish, qty }) => (
                <View key={dish.id} style={styles.cartItem}>
                  <View
                    style={[
                      styles.cartImage,
                      { backgroundColor: CATEGORY_TINT[dish.category] },
                    ]}
                  >
                    <Text style={styles.cartEmoji}>{dish.emoji}</Text>
                  </View>
                  <View style={styles.cartInfo}>
                    <Text style={styles.cartName}>{dish.name}</Text>
                    <Text style={styles.cartRestaurant}>
                      {dish.restaurant} · {dish.area}
                    </Text>
                    <Text style={styles.cartLinePrice}>
                      {money(dish.price * qty)}
                    </Text>
                  </View>
                  <View style={styles.cartStepper}>
                    <TouchableOpacity
                      style={styles.cartStepButton}
                      onPress={() => setItemQuantity(dish.id, qty - 1)}
                      accessibilityRole="button"
                      accessibilityLabel={`Remove one ${dish.name}`}
                    >
                      <Text style={styles.cartStepText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.cartQty}>{qty}</Text>
                    <TouchableOpacity
                      style={styles.cartStepButton}
                      onPress={() => setItemQuantity(dish.id, qty + 1)}
                      accessibilityRole="button"
                      accessibilityLabel={`Add another ${dish.name}`}
                    >
                      <Text style={styles.cartStepText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}

              <View style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>{money(subtotal)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Delivery</Text>
                  <Text style={styles.summaryValue}>{money(deliveryFee)}</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryRowLast}>
                  <Text style={styles.summaryTotalLabel}>Total</Text>
                  <View style={styles.summaryTotalChip}>
                    <Text style={styles.summaryTotalValue}>{money(total)}</Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity
                style={styles.checkoutButton}
                onPress={openCheckout}
                accessibilityRole="button"
                accessibilityLabel={`Place order, ${money(total)}`}
              >
                <Text style={styles.checkoutText}>
                  Place order · {money(total)}
                </Text>
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {header}

      {notice ? (
        <NoticeBanner text={notice} onDismiss={() => setNotice(null)} />
      ) : null}

      <View style={styles.categoriesWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        >
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => {
                  setCategory(item);
                  setNotice(null);
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`${item} category`}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        key="list"
        style={styles.scroll}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>{listTitle}</Text>
          <Text style={styles.listCount}>
            {filteredDishes.length} {filteredDishes.length === 1 ? 'dish' : 'dishes'}
          </Text>
        </View>

        {filteredDishes.length === 0 ? (
          <View style={styles.emptyWrapInline}>
            <Text style={styles.emptyEmoji}>🍽️</Text>
            <Text style={styles.emptyTitle}>No dishes found</Text>
            <Text style={styles.emptyText}>
              Try another dish, restaurant or category.
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => {
                setQuery('');
                setCategory('All');
              }}
              accessibilityRole="button"
            >
              <Text style={styles.emptyButtonText}>Clear filters</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredDishes.map((dish) => (
            <TouchableOpacity
              key={dish.id}
              activeOpacity={0.85}
              style={styles.card}
              onPress={() => openDetail(dish.id)}
              accessibilityRole="button"
              accessibilityLabel={`${dish.name} from ${dish.restaurant}, ${dish.area}. ${money(dish.price)}. View details.`}
            >
              <View
                style={[
                  styles.imageTile,
                  { backgroundColor: CATEGORY_TINT[dish.category] },
                ]}
              >
                <Text style={styles.imageEmoji}>{dish.emoji}</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.dishName}>{dish.name}</Text>
                <Text style={styles.restaurantLine}>
                  {dish.restaurant} · {dish.area}
                </Text>
                <View style={styles.metaRow}>
                  <Text style={styles.ratingText}>
                    ★ {dish.rating.toFixed(1)}
                  </Text>
                  <Text style={styles.metaDot}>•</Text>
                  <Text style={styles.timeText}>{dish.time}</Text>
                </View>
                <View style={styles.cardFooter}>
                  <View style={styles.priceChip}>
                    <Text style={styles.priceText}>{money(dish.price)}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.addButton}
                    activeOpacity={0.8}
                    onPress={(event) => addFromList(dish, event)}
                    accessibilityRole="button"
                    accessibilityLabel={`ADD ${dish.name} to cart`}
                  >
                    <Text style={styles.addButtonText}>ADD</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))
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
  backIcon: { color: BRAND.white, fontSize: 22, fontWeight: '700', lineHeight: 24 },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: BRAND.white,
    fontSize: 24,
    fontWeight: '800',
  },
  cartIcon: { fontSize: 20 },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: BRAND.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: { color: BRAND.navy, fontSize: 10, fontWeight: '800' },
  headerSubtitle: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    marginTop: 6,
    marginBottom: 12,
    textAlign: 'center',
  },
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
    fontSize: 14,
    color: BRAND.ink,
  },
  clearSearch: {
    color: BRAND.muted,
    fontSize: 15,
    fontWeight: '700',
    paddingHorizontal: 6,
    paddingVertical: 6,
  },

  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8EAF0',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C0C0C0',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  noticeText: {
    flex: 1,
    color: BRAND.ink,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
  },
  noticeClose: { color: MUTED, fontSize: 13, fontWeight: '700', marginLeft: 8 },

  categoriesWrap: {
    backgroundColor: BRAND.white,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: BRAND.border,
  },
  categoriesContent: { paddingHorizontal: 16, gap: 8, paddingRight: 24 },
  chip: {
    backgroundColor: BRAND.page,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: BRAND.border,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  chipActive: { backgroundColor: BRAND.navy, borderColor: BRAND.navy },
  chipText: { color: BRAND.ink, fontSize: 13, fontWeight: '600' },
  chipTextActive: { color: BRAND.white, fontWeight: '800' },

  listContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 28 },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  listTitle: { fontSize: 17, fontWeight: '800', color: BRAND.ink },
  listCount: { fontSize: 12, color: MUTED, fontWeight: '600' },

  card: {
    flexDirection: 'row',
    backgroundColor: BRAND.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 12,
    marginBottom: 12,
    ...LIGHT_CARD_SHADOW,
  },
  imageTile: {
    width: 84,
    height: 84,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  imageEmoji: { fontSize: 42 },
  cardInfo: { flex: 1, minWidth: 0 },
  dishName: { fontSize: 16, fontWeight: '800', color: BRAND.ink },
  restaurantLine: {
    fontSize: 12,
    color: MUTED,
    fontWeight: '600',
    marginTop: 2,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  ratingText: { fontSize: 12, fontWeight: '800', color: BRAND.ink },
  timeText: { fontSize: 12, color: MUTED, fontWeight: '600' },
  metaDot: { color: BRAND.muted, marginHorizontal: 5, fontSize: 12 },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  priceChip: {
    backgroundColor: BRAND.goldSoft,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  priceText: { color: BRAND.navy, fontSize: 14, fontWeight: '800' },
  addButton: {
    backgroundColor: BRAND.gold,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  addButtonText: {
    color: BRAND.white,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  emptyWrap: {
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 24,
    marginHorizontal: 16,
    marginTop: 8,
  },
  emptyWrapInline: {
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 24,
    marginTop: 4,
    ...LIGHT_CARD_SHADOW,
  },
  emptyEmoji: { fontSize: 40, marginBottom: 8 },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: BRAND.ink },
  emptyText: {
    fontSize: 13,
    color: MUTED,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 19,
  },
  emptyButton: {
    backgroundColor: BRAND.gold,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 14,
  },
  emptyButtonText: { color: BRAND.white, fontWeight: '800', fontSize: 13 },

  // Food detail
  detailContent: { paddingBottom: 28 },
  detailHero: {
    height: 170,
    borderRadius: 24,
    marginHorizontal: 16,
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailEmoji: { fontSize: 88 },
  detailBody: { paddingHorizontal: 16, paddingTop: 16 },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: BRAND.navy,
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryBadgeText: {
    color: BRAND.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  detailName: {
    fontSize: 28,
    lineHeight: 33,
    fontWeight: '800',
    color: BRAND.ink,
    marginTop: 10,
  },
  detailMetaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  detailRating: { fontSize: 13, fontWeight: '800', color: BRAND.ink },
  detailMetaText: { fontSize: 13, color: MUTED, fontWeight: '600' },
  restaurantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.page,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 12,
    marginTop: 14,
  },
  restaurantIconTile: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: BRAND.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  restaurantIcon: { fontSize: 20 },
  restaurantInfo: { flex: 1, minWidth: 0 },
  restaurantName: { fontSize: 15, fontWeight: '800', color: BRAND.ink },
  restaurantArea: { fontSize: 12, color: MUTED, marginTop: 2 },
  description: { fontSize: 14, lineHeight: 21, color: '#333333', marginTop: 14 },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: BRAND.border,
  },
  priceLabel: { fontSize: 14, fontWeight: '700', color: MUTED },
  detailPriceChip: {
    backgroundColor: BRAND.goldSoft,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  detailPriceText: { color: BRAND.navy, fontSize: 22, fontWeight: '800' },
  quantityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BRAND.page,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 14,
    marginTop: 16,
  },
  quantityCopy: { flex: 1, minWidth: 0, marginRight: 10 },
  quantityLabel: { fontSize: 15, fontWeight: '800', color: BRAND.ink },
  quantityHint: { fontSize: 11, color: MUTED, marginTop: 2 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 3,
  },
  stepButton: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: BRAND.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonDisabled: { backgroundColor: '#C0C0C0' },
  stepButtonText: { color: BRAND.white, fontSize: 18, fontWeight: '800' },
  quantityValue: {
    minWidth: 34,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '800',
    color: BRAND.ink,
  },
  addToCartButton: {
    backgroundColor: BRAND.gold,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  addToCartText: { color: BRAND.white, fontSize: 16, fontWeight: '800' },

  // Cart
  cartContent: { paddingBottom: 28 },
  cartHeader: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  cartTitle: { fontSize: 24, fontWeight: '800', color: BRAND.ink },
  cartSubtitle: { fontSize: 12, color: MUTED, marginTop: 3 },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 10,
  },
  cartImage: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cartEmoji: { fontSize: 28 },
  cartInfo: { flex: 1, minWidth: 0 },
  cartName: { fontSize: 14, fontWeight: '800', color: BRAND.ink },
  cartRestaurant: { fontSize: 11, color: MUTED, marginTop: 2 },
  cartLinePrice: { fontSize: 13, fontWeight: '800', color: BRAND.gold, marginTop: 4 },
  cartStepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.page,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 2,
    marginLeft: 8,
  },
  cartStepButton: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: BRAND.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartStepText: { color: BRAND.ink, fontSize: 16, fontWeight: '800' },
  cartQty: {
    minWidth: 24,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '800',
    color: BRAND.ink,
  },
  summaryCard: {
    marginHorizontal: 16,
    marginTop: 6,
    backgroundColor: BRAND.page,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: { fontSize: 13, color: MUTED, fontWeight: '600' },
  summaryValue: { fontSize: 13, color: BRAND.ink, fontWeight: '700' },
  summaryDivider: { height: 1, backgroundColor: BRAND.border, marginVertical: 4, marginBottom: 10 },
  summaryRowLast: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryTotalLabel: { fontSize: 16, color: BRAND.ink, fontWeight: '800' },
  summaryTotalChip: {
    backgroundColor: BRAND.goldSoft,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  summaryTotalValue: { color: BRAND.navy, fontSize: 18, fontWeight: '800' },
  checkoutButton: {
    marginHorizontal: 16,
    marginTop: 14,
    backgroundColor: BRAND.gold,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  checkoutText: { color: BRAND.white, fontSize: 16, fontWeight: '800' },
  iconSpacer: { width: 42, height: 42 },
  summaryRowNoMargin: { marginBottom: 0 },

  // Checkout
  checkoutContent: { paddingBottom: 28 },
  checkoutLead: {
    fontSize: 13,
    lineHeight: 19,
    color: MUTED,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: BRAND.ink,
    paddingHorizontal: 16,
    marginTop: 18,
    marginBottom: 8,
  },
  checkoutInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.page,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BRAND.border,
    padding: 12,
    marginHorizontal: 16,
  },
  checkoutInfoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: BRAND.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkoutInfoEmoji: { fontSize: 19 },
  checkoutInfoCopy: { flex: 1, minWidth: 0 },
  checkoutInfoValue: { fontSize: 15, fontWeight: '800', color: BRAND.ink },
  checkoutInfoHint: { fontSize: 11, color: MUTED, marginTop: 2 },
  changeChevron: {
    color: MUTED,
    fontSize: 24,
    fontWeight: '600',
    marginLeft: 6,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BRAND.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  paymentRowActive: { borderColor: BRAND.navy, backgroundColor: '#E8EAF0' },
  paymentIconTile: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: BRAND.page,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  paymentEmoji: { fontSize: 16 },
  paymentTextWrap: { flex: 1, minWidth: 0, marginRight: 8 },
  paymentLabel: { color: BRAND.ink, fontSize: 14, fontWeight: '600' },
  paymentLabelActive: { fontWeight: '800' },
  paymentTag: {
    alignSelf: 'flex-start',
    borderRadius: 99,
    paddingHorizontal: 7,
    paddingVertical: 3,
    marginTop: 4,
  },
  paymentTagProtected: { backgroundColor: BRAND.navy },
  paymentTagCod: {
    backgroundColor: BRAND.goldSoft,
    borderWidth: 1,
    borderColor: BRAND.border,
  },
  paymentTagText: { fontSize: 10, fontWeight: '800' },
  paymentTagTextProtected: { color: BRAND.white },
  paymentTagTextCod: { color: '#333333' },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#C0C0C0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: { borderColor: BRAND.gold },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: BRAND.gold,
  },
  secureNote: {
    textAlign: 'center',
    fontSize: 11,
    color: MUTED,
    marginTop: 12,
    paddingHorizontal: 16,
  },

  // Order success
  successContent: { paddingBottom: 28 },
  successIcon: {
    alignSelf: 'center',
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: BRAND.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  successCheck: {
    color: BRAND.white,
    fontSize: 48,
    fontWeight: '800',
    lineHeight: 54,
  },
  successTitle: {
    alignSelf: 'center',
    fontSize: 28,
    fontWeight: '800',
    color: BRAND.ink,
    marginTop: 18,
    textAlign: 'center',
  },
  successSubtitle: {
    alignSelf: 'center',
    fontSize: 15,
    color: '#333333',
    marginTop: 6,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  orderNumberCard: {
    backgroundColor: BRAND.navy,
    borderRadius: 18,
    marginHorizontal: 16,
    marginTop: 20,
    paddingVertical: 18,
    alignItems: 'center',
  },
  orderNumberLabel: {
    color: BRAND.onNavyMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  orderNumber: {
    color: BRAND.white,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 4,
  },
  orderProtectionBadge: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginTop: 14,
    alignItems: 'center',
  },
  orderProtectionBadgeProtected: { backgroundColor: BRAND.navy },
  orderProtectionBadgeCash: {
    backgroundColor: BRAND.goldSoft,
    borderWidth: 1,
    borderColor: BRAND.border,
  },
  orderProtectionBadgeText: {
    color: BRAND.white,
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 18,
    textAlign: 'center',
  },
  orderProtectionBadgeTextCash: { color: '#333333' },
  homeLinkButton: {
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 18,
  },
  homeLinkText: {
    color: BRAND.navy,
    fontSize: 13,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },

  // Tracking
  trackingContent: { paddingBottom: 28 },
  trackingHeading: { paddingHorizontal: 16, paddingTop: 18 },
  trackingEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: BRAND.navy,
    letterSpacing: 1.2,
  },
  trackingHeadingText: {
    fontSize: 18,
    fontWeight: '800',
    color: BRAND.ink,
    marginTop: 4,
  },
  trackingStatusCard: {
    backgroundColor: BRAND.navy,
    borderRadius: 18,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 18,
  },
  trackingStatusLabel: {
    color: BRAND.onNavyMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  trackingStatusValue: {
    color: BRAND.white,
    fontSize: 28,
    fontWeight: '800',
    marginTop: 3,
  },
  trackingStatusHint: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    marginTop: 3,
  },
  progressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BRAND.border,
    marginHorizontal: 16,
    marginTop: 14,
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  stage: { flex: 1, alignItems: 'center' },
  stageCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: BRAND.page,
    borderWidth: 1.5,
    borderColor: BRAND.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageCircleActive: { backgroundColor: BRAND.gold, borderColor: BRAND.gold },
  stageNumber: { color: MUTED, fontSize: 13, fontWeight: '800' },
  stageNumberActive: { color: BRAND.white },
  stageLabel: {
    color: MUTED,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  stageLabelActive: { color: BRAND.ink, fontWeight: '800' },
  stageArrow: {
    color: '#C0C0C0',
    fontSize: 16,
    fontWeight: '700',
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BRAND.border,
    marginHorizontal: 16,
    marginTop: 14,
    padding: 12,
    ...LIGHT_CARD_SHADOW,
  },
  contactAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: BRAND.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  contactEmoji: { fontSize: 20 },
  contactInfo: { flex: 1, minWidth: 0 },
  contactRole: {
    color: MUTED,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  contactName: {
    color: BRAND.ink,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 1,
  },
  contactPhone: {
    color: BRAND.ink,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 1,
  },
  callButton: {
    backgroundColor: BRAND.gold,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginLeft: 8,
  },
  callButtonText: { color: BRAND.white, fontSize: 12, fontWeight: '800' },
  roleSwitchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
    paddingHorizontal: 16,
  },
  roleSwitchLabel: { color: MUTED, fontSize: 11, fontWeight: '600' },
  roleChip: {
    backgroundColor: BRAND.page,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: BRAND.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  roleChipActive: { backgroundColor: BRAND.gold, borderColor: BRAND.gold },
  roleChipText: { color: BRAND.ink, fontSize: 11, fontWeight: '600' },
  roleChipTextActive: { color: BRAND.white, fontWeight: '800' },

  // Live tracking map and info
  mapFrame: {
    height: 230,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#E8EAF0',
    borderWidth: 1,
    borderColor: BRAND.border,
  },
  mapOrderBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(10, 35, 66, 0.92)',
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  mapOrderBadgeText: {
    color: BRAND.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  mapLiveBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderRadius: 99,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  mapLiveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#0A2342',
    marginRight: 5,
  },
  mapLiveText: {
    color: BRAND.navy,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  liveInfoCard: {
    backgroundColor: BRAND.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BRAND.border,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 14,
    ...LIGHT_CARD_SHADOW,
  },
  liveInfoTop: { flexDirection: 'row', alignItems: 'center' },
  liveInfoPulse: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: BRAND.gold,
    marginRight: 8,
  },
  liveInfoText: {
    flex: 1,
    color: BRAND.ink,
    fontSize: 17,
    fontWeight: '800',
  },
  liveStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 7,
  },
  liveStatusLabel: {
    color: MUTED,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  liveStatusValue: {
    color: BRAND.navy,
    fontSize: 12,
    fontWeight: '800',
    backgroundColor: BRAND.goldSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    overflow: 'hidden',
  },
  liveUpdateNote: { color: MUTED, fontSize: 10, marginLeft: 'auto' },
  liveDivider: {
    height: 1,
    backgroundColor: BRAND.border,
    marginVertical: 12,
  },
  contactRow: { flexDirection: 'row', alignItems: 'center' },

  // Order protection
  protectionBox: {
    backgroundColor: BRAND.navy,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginHorizontal: 16,
    marginTop: 14,
  },
  protectionBoxCash: {
    backgroundColor: BRAND.goldSoft,
    borderWidth: 1,
    borderColor: BRAND.border,
  },
  codWarningText: {
    color: '#333333',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '600',
  },
  protectionTitle: {
    color: BRAND.white,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
  },
  protectionText: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  deliveryActionCard: {
    backgroundColor: BRAND.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BRAND.border,
    marginHorizontal: 16,
    marginTop: 14,
    padding: 14,
    ...LIGHT_CARD_SHADOW,
  },
  deliveryActionTitle: {
    color: BRAND.ink,
    fontSize: 15,
    fontWeight: '800',
  },
  deliveryActionText: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
    marginBottom: 12,
  },
  confirmButton: {
    backgroundColor: BRAND.navy,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: BRAND.white,
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  reportProblemButton: {
    backgroundColor: BRAND.white,
    borderWidth: 1.5,
    borderColor: BRAND.silverMid,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  reportProblemButtonText: {
    color: BRAND.navy,
    fontSize: 13,
    fontWeight: '800',
  },
  releasedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.goldSoft,
    borderWidth: 1,
    borderColor: BRAND.border,
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 14,
    padding: 14,
  },
  releasedCheck: {
    color: BRAND.navy,
    fontSize: 20,
    fontWeight: '800',
    marginRight: 10,
  },
  releasedCopy: { flex: 1, minWidth: 0 },
  releasedTitle: {
    color: BRAND.navy,
    fontSize: 14,
    fontWeight: '800',
  },
  releasedNote: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 2,
  },
  riderSettlementCard: {
    backgroundColor: BRAND.navy,
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 14,
    padding: 14,
  },
  riderSettlementEyebrow: {
    color: BRAND.onNavyMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  riderSettlementText: {
    color: BRAND.white,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '600',
    marginTop: 6,
  },
  riderSettlementSettled: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 10,
  },
  riderWalletButton: {
    backgroundColor: BRAND.white,
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
    marginTop: 12,
  },
  riderWalletButtonText: {
    color: BRAND.navy,
    fontSize: 13,
    fontWeight: '800',
  },
  riderBlockedNotice: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '700',
    marginTop: 10,
  },

  // Rating popup
  ratingOverlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(10, 35, 66, 0.72)',
  },
  ratingCard: {
    width: '100%',
    backgroundColor: BRAND.white,
    borderRadius: 22,
    padding: 22,
  },
  ratingStepLabel: {
    color: MUTED,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  ratingTitle: {
    color: BRAND.navy,
    fontSize: 24,
    fontWeight: '800',
    marginTop: 4,
  },
  ratingSubtitle: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  ratingStarsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 4,
  },
  ratingStarButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingStar: {
    color: BRAND.silverMid,
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 40,
  },
  ratingStarActive: { color: BRAND.navy },
  ratingCommentInput: {
    minHeight: 78,
    backgroundColor: BRAND.white,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BRAND.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: BRAND.ink,
    marginTop: 8,
  },
  ratingError: {
    color: BRAND.navy,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  ratingPrimaryButton: {
    backgroundColor: BRAND.navy,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 14,
  },
  ratingPrimaryButtonText: {
    color: BRAND.white,
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
  },
  ratingThanksIcon: {
    alignSelf: 'center',
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: BRAND.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  ratingThanksCheck: {
    color: BRAND.navy,
    fontSize: 26,
    fontWeight: '800',
  },
  ratingThanksTitle: {
    color: BRAND.navy,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '800',
    textAlign: 'center',
  },
});
