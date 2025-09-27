import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

const MentorScreen = () => {
  const theme = useTheme();

  const recommendations = [
    {
      id: '1',
      title: 'Data Structures',
      description: 'Review binary trees and graph algorithms',
      time: '30 minutes',
      priority: 'High',
    },
    {
      id: '2',
      title: 'Database Systems',
      description: 'Practice SQL queries and normalization',
      time: '45 minutes',
      priority: 'Medium',
    },
    {
      id: '3',
      title: 'Computer Networks',
      description: 'Study TCP/IP protocols and routing algorithms',
      time: '60 minutes',
      priority: 'Low',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>Synapse Mentor</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.introSection}>
          <Text style={[styles.greeting, { color: theme.colors.text }]}>
            Hello, Day Scholar
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            Here are your personalized recommendations
          </Text>
        </View>

        <View style={styles.recommendationsContainer}>
          {recommendations.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.recommendationCard,
                {
                  backgroundColor: theme.colors.card,
                  borderRadius: theme.borderRadius.md,
                  ...theme.shadows.small,
                },
              ]}
            >
              <View style={styles.recommendationHeader}>
                <Text style={[styles.recommendationTitle, { color: theme.colors.text }]}>
                  {item.title}
                </Text>
                <View
                  style={[
                    styles.priorityBadge,
                    {
                      backgroundColor:
                        item.priority === 'High'
                          ? theme.colors.error
                          : item.priority === 'Medium'
                          ? theme.colors.primary
                          : theme.colors.secondary,
                    },
                  ]}
                >
                  <Text style={styles.priorityText}>{item.priority}</Text>
                </View>
              </View>
              <Text
                style={[
                  styles.recommendationDescription,
                  { color: theme.colors.textSecondary },
                ]}
              >
                {item.description}
              </Text>
              <Text style={[styles.timeText, { color: theme.colors.primary }]}>
                {item.time}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.getMoreButton,
            {
              backgroundColor: theme.colors.primary,
              borderRadius: theme.borderRadius.md,
            },
          ]}
        >
          <Text style={styles.getMoreButtonText}>Get More Recommendations</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  introSection: {
    marginTop: 20,
    marginBottom: 30,
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
  },
  recommendationsContainer: {
    marginBottom: 30,
  },
  recommendationCard: {
    padding: 20,
    marginBottom: 15,
  },
  recommendationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  recommendationDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  getMoreButton: {
    padding: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  getMoreButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MentorScreen;