import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { theme } from '../theme/theme';
import CalorieTrackerCard from '../components/CalorieTrackerCard';
import HomeScreenHeader from '../components/HomeScreenHeader';
import TodayWorkOutCard from '../components/TodayWorkOutCard';
import MealsCard from '../components/MealsCard';
import WaterCounter from '../components/WaterCounter';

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
        <MealsCard />
        <WaterCounter />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 120,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
  },
  lead: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
  card: {
    backgroundColor: theme.colors.surfaceSubtle,
    borderRadius: 16,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  cardTitle: {
    fontSize: 14,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
});
