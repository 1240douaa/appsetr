import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { COLORS } from '../constants/theme';

import ProfilScreen from '../screens/conducteur/ProfilScreen';
import AffectationRameScreen from '../screens/pcc/AffectationRameScreen';
import AlertesScreen from '../screens/pcc/AlertesScreen';
import DegarrageScreen from '../screens/pcc/DegarrageScreen';

const Tab = createBottomTabNavigator();

export default function PCCNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Dégarrage') iconName = focused ? 'sunrise' : 'sunrise-outline';
          else if (route.name === 'Rames') iconName = focused ? 'train' : 'train-outline';
          else if (route.name === 'Alertes') iconName = focused ? 'notifications' : 'notifications-outline';
          else if (route.name === 'Profil') iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.white,
        headerTitleStyle: { fontWeight: 'bold' },
      })}
    >
      <Tab.Screen name="Dégarrage" component={DegarrageScreen} />
      <Tab.Screen name="Rames" component={AffectationRameScreen} />
      <Tab.Screen name="Alertes" component={AlertesScreen} />
      <Tab.Screen name="Profil" component={ProfilScreen} />
    </Tab.Navigator>
  );
}