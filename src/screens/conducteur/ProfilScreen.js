import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Button, Card, List, Text } from 'react-native-paper';
import { COLORS, SPACING } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

export default function ProfilScreen() {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Avatar.Text 
          size={80} 
          label={`${user?.prenom?.[0]}${user?.nom?.[0]}`} 
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.prenom} {user?.nom}</Text>
        <Text style={styles.role}>{user?.role?.toUpperCase()}</Text>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <List.Item
            title="Matricule"
            description={user?.matricule || 'N/A'}
            left={props => <List.Icon {...props} icon="card-account-details" />}
          />
          <List.Item
            title="Groupe"
            description={`Groupe ${user?.groupe_id || 'N/A'}`}
            left={props => <List.Icon {...props} icon="account-group" />}
          />
          <List.Item
            title="Téléphone"
            description={user?.telephone || 'N/A'}
            left={props => <List.Icon {...props} icon="phone" />}
          />
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        onPress={logout}
        style={styles.logoutButton}
        icon="logout"
      >
        Déconnexion
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: SPACING.xl,
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: COLORS.accent,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: SPACING.md,
  },
  role: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.8,
    marginTop: SPACING.xs,
  },
  card: {
    margin: SPACING.md,
  },
  logoutButton: {
    margin: SPACING.md,
    backgroundColor: COLORS.error,
  },
});


