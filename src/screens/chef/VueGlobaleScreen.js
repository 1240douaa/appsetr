
// src/screens/chef/VueGlobaleScreen.js
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { COLORS, SPACING } from '../../constants/theme';

export default function VueGlobaleScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vue Globale</Text>
      <Text style={styles.subtitle}>Activité générale</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    padding: SPACING.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray,
    marginTop: SPACING.sm,
  },
});