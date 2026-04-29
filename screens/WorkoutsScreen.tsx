import React from 'react';
import {
  type ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppScreenHeader from '../components/AppScreenHeader';
import WeekTimeline from '../components/WeekTimeline';
import { useFloatingTabBarInset } from '../hooks/useFloatingTabBarInset';
import { useTabNavigation } from '../hooks/useTabNavigation';
import { theme } from '../theme/theme';
import WorkoutSummaryCard from '../components/WorkoutSummaryCard';
import WorkoutCard from '../components/WorkoutCard';

const HEADER_ICON = 24;

const WORKOUT_IMAGES: ImageSourcePropType[] = [
  require('../assets/images/workouts/pushday.png'),
  require('../assets/images/workouts/pushday2.png'),
  require('../assets/images/workouts/pushday3.png'),
];

const TODAY_EXERCISES = [
  {
    title: 'Barbell bench press',
    bodyPart: 'Chest',
    sets: 4,
    reps: 8,
    imageIndex: 0,
  },
  {
    title: 'Incline dumbbell press',
    bodyPart: 'Upper chest',
    sets: 3,
    reps: 10,
    imageIndex: 1,
  },
  {
    title: 'Overhead press',
    bodyPart: 'Shoulders',
    sets: 4,
    reps: 8,
    imageIndex: 2,
  },
  {
    title: 'Lateral raise',
    bodyPart: 'Side delts',
    sets: 3,
    reps: 12,
    imageIndex: 0,
  },
  {
    title: 'Tricep dips',
    bodyPart: 'Triceps',
    sets: 3,
    reps: 10,
    imageIndex: 1,
  },
  {
    title: 'Cable pushdown',
    bodyPart: 'Triceps',
    sets: 3,
    reps: 12,
    imageIndex: 2,
  },
] as const;

export default function WorkoutsScreen() {
  const tabNav = useTabNavigation();
  const { tabBarInset } = useFloatingTabBarInset();

  const goBack = () => {
    tabNav?.setActiveTab('home');
  };

  const handleStartWorkout = () => {
    // Wire to active session when ready.
  };

  return (
    <View style={styles.container}>
      <AppScreenHeader
        title="Workouts"
        left={
          <Pressable
            onPress={goBack}
            style={styles.headerIconBtn}
            accessibilityRole="button"
            accessibilityLabel="Back to home"
          >
            <Ionicons name="arrow-back" size={HEADER_ICON} color={theme.colors.text} />
          </Pressable>
        }
        right={
          <Pressable
            style={styles.headerIconBtn}
            accessibilityRole="button"
            accessibilityLabel="Calendar"
          >
            <Ionicons name="calendar-outline" size={HEADER_ICON} color={theme.colors.text} />
          </Pressable>
        }
      />

      <View style={styles.timeLineWrap}>
        <WeekTimeline />
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <WorkoutSummaryCard time="45" burns="300" exerciseCount="6" level="Medium" />
        <Text style={styles.workoutTitle}>Today&apos;s Workout</Text>
        {TODAY_EXERCISES.map((ex) => (
          <WorkoutCard
            key={ex.title}
            title={ex.title}
            bodyPart={ex.bodyPart}
            sets={ex.sets}
            reps={ex.reps}
            image={WORKOUT_IMAGES[ex.imageIndex]}
          />
        ))}
      </ScrollView>
      <View style={[styles.ctaBar, { paddingBottom: tabBarInset }]}>
        <Pressable
          onPress={handleStartWorkout}
          style={({ pressed }) => [styles.startBtn, pressed && styles.startBtnPressed]}
          accessibilityRole="button"
          accessibilityLabel="Start workout"
        >
          <Ionicons name="play" size={22} color="#FFFFFF" style={styles.startBtnIcon} />
          <Text style={styles.startBtnLabel}>Start workout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeLineWrap: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: 2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  workoutTitle: {
    fontSize: 16,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    marginTop: 4,
    marginBottom: 4,
  },
  ctaBar: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.md,
    backgroundColor: 'transparent',
  },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    minHeight: 52,
    paddingHorizontal: 24,
    borderRadius: 16,
    backgroundColor: theme.colors.brand,
  },
  startBtnPressed: {
    opacity: 0.88,
  },
  startBtnIcon: {
    marginLeft: 2,
  },
  startBtnLabel: {
    fontSize: 17,
    fontFamily: theme.fonts.bold,
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
});
