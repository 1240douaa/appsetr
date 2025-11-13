import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { COLORS } from '../constants/theme';

import DashboardScreen from '../screens/chef/DashboardScreen';
import RapportsScreen from '../screens/chef/RapportsScreen';
import VueGlobaleScreen from '../screens/chef/VueGlobaleScreen';
import ProfilScreen from '../screens/conducteur/ProfilScreen';

const Tab = createBottomTabNavigator();

export default function ChefNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Tableau de bord') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Rapports') iconName = focused ? 'document' : 'document-outline';
          else if (route.name === 'Vue globale') iconName = focused ? 'eye' : 'eye-outline';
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
      <Tab.Screen name="Tableau de bord" component={DashboardScreen} />
      <Tab.Screen name="Rapports" component={RapportsScreen} />
      <Tab.Screen name="Vue globale" component={VueGlobaleScreen} />
      <Tab.Screen name="Profil" component={ProfilScreen} />
    </Tab.Navigator>
  );
}