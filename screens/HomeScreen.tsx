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
      <View style={styles.stack}>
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
  },
  stack: {
    gap: theme.spacing.lg,
  },
});
