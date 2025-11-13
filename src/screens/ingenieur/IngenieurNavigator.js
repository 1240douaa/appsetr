import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { COLORS } from '../constants/theme';

import ProfilScreen from '../screens/conducteur/ProfilScreen';
import BulletinsScreen from '../screens/ingenieur/BulletinsScreen';
import ProgrammeScreen from '../screens/ingenieur/ProgrammeScreen';
import RemarquesScreen from '../screens/ingenieur/RemarquesScreen';

const Tab = createBottomTabNavigator();

export default function IngenieurNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Bulletins') iconName = focused ? 'document-text' : 'document-text-outline';
          else if (route.name === 'Programme') iconName = focused ? 'calendar' : 'calendar-outline';
          else if (route.name === 'Remarques') iconName = focused ? 'chatbox-ellipses' : 'chatbox-ellipses-outline';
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
      <Tab.Screen name="Bulletins" component={BulletinsScreen} />
      <Tab.Screen name="Programme" component={ProgrammeScreen} />
      <Tab.Screen name="Remarques" component={RemarquesScreen} />
      <Tab.Screen name="Profil" component={ProfilScreen} />
    </Tab.Navigator>
  );
}
