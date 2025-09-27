import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

const ActionCard = ({ title, icon, onPress, color }) => {
  const theme = useTheme();
  
  return (
    <TouchableOpacity
      style={[
        styles.actionCard,
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.borderRadius.lg,
          ...theme.shadows.medium,
        },
      ]}
      onPress={onPress}
    >
      <Text style={{ fontSize: 24, marginBottom: 8 }}>{icon}</Text>
      <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const StatusCard = ({ title, status, icon, color }) => {
  const theme = useTheme();
  
  return (
    <View
      style={[
        styles.statusCard,
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.borderRadius.md,
          ...theme.shadows.small,
        },
      ]}
    >
      <View style={styles.statusHeader}>
        <Text style={[styles.statusTitle, { color: theme.colors.text }]}>{title}</Text>
        <Text style={{ fontSize: 20 }}>{icon}</Text>
      </View>
      <Text style={[styles.statusText, { color: theme.colors.textSecondary }]}>{status}</Text>
    </View>
  );
};

const HomeScreen = ({ navigation }) => {
  const theme = useTheme();
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.appName, { color: theme.colors.primary }]}>SYNAPSE</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={{ fontSize: 24 }}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={{ fontSize: 24 }}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={[styles.greetingText, { color: theme.colors.text }]}>
            Hi, Day Scholar 👋
          </Text>
          <Text style={[styles.dateText, { color: theme.colors.textSecondary }]}>
            {currentDate}
          </Text>
          <Text style={[styles.statusText, { color: theme.colors.secondary }]}>
            Attendance Pending
          </Text>
        </View>

        {/* Action Cards */}
        <View style={styles.actionCardsContainer}>
          <View style={styles.actionRow}>
            <ActionCard
              title="Mark Attendance"
              icon="📋"
              onPress={() => navigation.navigate('Attendance')}
            />
            <ActionCard
              title="Synapse Mentor"
              icon="🧠"
              onPress={() => navigation.navigate('Mentor')}
            />
          </View>
          <ActionCard
            title="Time Table"
            icon="📅"
            onPress={() => {}}
            color={theme.colors.secondary}
          />
        </View>

        {/* Status Cards */}
        <View style={styles.statusCardsContainer}>
          <StatusCard
            title="Attendance Status"
            status="Not marked yet"
            icon="❌"
            color="red"
          />
          <StatusCard
            title="Recommendation"
            status="Next free slot at 3 PM. Try reviewing Data Structures."
            icon="💡"
            color="yellow"
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 15,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  greeting: {
    marginTop: 20,
    marginBottom: 30,
  },
  greetingText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  dateText: {
    fontSize: 16,
    marginBottom: 5,
  },
  statusText: {
    fontSize: 16,
  },
  actionCardsContainer: {
    marginBottom: 25,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  actionCard: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 5,
    height: 120,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statusCardsContainer: {
    marginBottom: 30,
  },
  statusCard: {
    padding: 15,
    marginBottom: 15,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 14,
    lineHeight: 20,
  },
});

export default HomeScreen;