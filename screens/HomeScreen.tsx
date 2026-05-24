import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import CalorieTrackerCard from '../components/CalorieTrackerCard';
import HomeScreenHeader from '../components/HomeScreenHeader';
import TodayWorkOutCard from '../components/TodayWorkOutCard';
import MealsCard from '../components/MealsCard';
import WaterCounter from '../components/WaterCounter';
import { useTheme } from '../hooks/useAppTheme';
import { useFloatingTabBarInset } from '../hooks/useFloatingTabBarInset';
import { useResponsive } from '../hooks/useResponsive';
import type { AppTheme } from '../theme/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { screenPadding } = useResponsive();
  const { tabBarInset } = useFloatingTabBarInset();
  const styles = useMemo(() => createStyles(theme, screenPadding), [theme, screenPadding]);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingBottom: tabBarInset }]}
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

function createStyles(theme: AppTheme, screenPadding: number) {
  return StyleSheet.create({
    scroll: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      paddingHorizontal: screenPadding,
      paddingTop: theme.spacing.lg,
    },
    stack: {
      gap: theme.spacing.lg,
    },
  });
}
