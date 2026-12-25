import { useEffect } from 'react';
import { requireOptionalNativeModule } from 'expo';
import { StatusBar } from 'expo-status-bar';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import SocialScreen from './screens/SocialScreen';
import MessagesScreen from './screens/MessagesScreen';
import RideScreen from './screens/RideScreen';
import FoodScreen from './screens/FoodScreen';
import ShopScreen from './screens/ShopScreen';
import TourismScreen from './screens/TourismScreen';
import OrdersScreen from './screens/OrdersScreen';
import WalletScreen from './screens/WalletScreen';
import MoreScreen from './screens/MoreScreen';
import ProfileScreen from './screens/ProfileScreen';
import AddressBookScreen from './screens/AddressBookScreen';
import ReportProblemScreen from './screens/ReportProblemScreen';
import RiderWalletScreen from './screens/RiderWalletScreen';
import LunaraTabBar from './components/LunaraTabBar';
import { AddressProvider } from './context/AddressContext';
import { CartProvider } from './context/CartContext';
import { SettlementProvider } from './context/SettlementContext';
import { RatingProvider } from './context/RatingContext';
import { COLORS } from './screens/theme';

const Tab = createBottomTabNavigator();

/**
 * Expo Go / development builds show a floating Tools button (the blue gear)
 * over the top-right of the app, which sits on top of our cart button.
 * Hide that developer-only button as soon as the app starts. In production
 * builds this native module does not exist, so this is a safe no-op.
 */
function hideExpoDevToolsButton() {
  try {
    const preferences = requireOptionalNativeModule('DevMenuPreferences') as
      | {
          setPreferencesAsync?: (values: {
            showFloatingActionButton: boolean;
          }) => Promise<void>;
        }
      | null;

    if (!preferences?.setPreferencesAsync) return;
    const result = preferences.setPreferencesAsync({
      showFloatingActionButton: false,
    });
    if (result && typeof result.catch === 'function') {
      result.catch(() => {});
    }
  } catch {
    // The dev menu module is not present in production builds.
  }
}

const NAV_THEME = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.teal,
    background: COLORS.navy,
    card: COLORS.navy,
    text: COLORS.onNavy,
    border: COLORS.hairlineOnNavy,
    notification: COLORS.teal,
  },
};

export default function App() {
  useEffect(() => {
    hideExpoDevToolsButton();
  }, []);

  return (
    <AddressProvider>
      <CartProvider>
        <SettlementProvider>
          <RatingProvider>
            <NavigationContainer theme={NAV_THEME}>
          <View style={styles.container}>
            <Tab.Navigator
              initialRouteName="Home"
              tabBar={(props) => <LunaraTabBar {...props} />}
              screenOptions={{ headerShown: false }}
            >
              {/* Primary destinations shown in the bottom bar */}
              <Tab.Screen name="Home" component={HomeScreen} />
              <Tab.Screen name="Social" component={SocialScreen} />
              <Tab.Screen name="Messages" component={MessagesScreen} />
              <Tab.Screen name="Profile" component={ProfileScreen} />

              {/* Service screens opened from Home (and the A27 button) */}
              <Tab.Screen name="Rides" component={RideScreen} />
              <Tab.Screen name="Food" component={FoodScreen} />
              <Tab.Screen name="Shop" component={ShopScreen} />
              <Tab.Screen name="Tourism" component={TourismScreen} />
              <Tab.Screen name="Orders" component={OrdersScreen} />
              <Tab.Screen name="Wallet" component={WalletScreen} />
              <Tab.Screen name="More" component={MoreScreen} />

              {/* Address book, opened from Checkout and Profile (not in tab bar) */}
              <Tab.Screen name="Addresses" component={AddressBookScreen} />

              {/* Order-protection issue reporting, opened after delivery */}
              <Tab.Screen name="ReportProblem" component={ReportProblemScreen} />

              {/* Rider wallet and COD settlement views */}
              <Tab.Screen name="RiderWallet" component={RiderWalletScreen} />
            </Tab.Navigator>
            <StatusBar style="light" />
          </View>
            </NavigationContainer>
          </RatingProvider>
        </SettlementProvider>
      </CartProvider>
    </AddressProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.navy,
  },
});
