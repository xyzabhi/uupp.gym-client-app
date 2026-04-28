import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme/colors';
import CalorieTrackerCard from '../components/CalorieTrackerCard';
import HomeScreenHeader from '../components/HomeScreenHeader';
import TodayWorkOutCard from '../components/TodayWorkOutCard';

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >


      <View>
        <HomeScreenHeader name="Abhinav" />
        <TodayWorkOutCard title="Push Day" muscles={['Chest', 'Shoulders', 'Triceps']} />
        <CalorieTrackerCard />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 120,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
  },
  lead: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.textMuted,
  },
  card: {
    backgroundColor: COLORS.surfaceSubtle,
    borderRadius: 16,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textMuted,
  },
});
