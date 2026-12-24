import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import RideScreen from './screens/RideScreen';
import FoodScreen from './screens/FoodScreen';
import ShopScreen from './screens/ShopScreen';
import TourismScreen from './screens/TourismScreen';
import OrdersScreen from './screens/OrdersScreen';
import WalletScreen from './screens/WalletScreen';
import MoreScreen from './screens/MoreScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <View style={styles.container}>
        <Tab.Navigator
          screenOptions={{
            tabBarStyle: {
              backgroundColor: '#0A2342',
              borderTopColor: '#FFFFFF',
              borderTopWidth: 1,
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
            },
            tabBarActiveTintColor: '#FFFFFF',
            tabBarInactiveTintColor: '#B0B0B0',
            headerShown: false,
          }}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Rides" component={RideScreen} />
          <Tab.Screen name="Food" component={FoodScreen} />
          <Tab.Screen name="Shop" component={ShopScreen} />
          <Tab.Screen name="Tourism" component={TourismScreen} />
          <Tab.Screen name="Orders" component={OrdersScreen} />
          <Tab.Screen name="Wallet" component={WalletScreen} />
          <Tab.Screen name="More" component={MoreScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
        <StatusBar style="light" />
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A2342',
  },
});

