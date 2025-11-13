// src/navigation/AppNavigator.js
import { createStackNavigator } from '@react-navigation/stack';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

// Écrans d'authentification
import LoginScreen from '../screens/auth/LoginScreen';

// Écrans selon les rôles
import ChefNavigator from './ChefNavigator';
import ConducteurNavigator from './ConducteurNavigator';
import IngenieurNavigator from './IngenieurNavigator';
import PCCNavigator from './PCCNavigator';
import SuperviseurNavigator from './SuperviseurNavigator';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e3c72" />
      </View>
    );
  }

  // Si pas connecté, afficher l'écran de login
  if (!user) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    );
  }

  // Rediriger selon le rôle de l'utilisateur
  const getNavigatorByRole = () => {
    switch (user.role) {
      case 'conducteur':
        return ConducteurNavigator;
      case 'superviseur':
        return SuperviseurNavigator;
      case 'pcc':
        return PCCNavigator;
      case 'ingenieur':
        return IngenieurNavigator;
      case 'chef_service':
        return ChefNavigator;
      default:
        return LoginScreen;
    }
  };

  const RoleNavigator = getNavigatorByRole();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={RoleNavigator} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});