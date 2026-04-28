import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme/colors';

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Home</Text>
      <Text style={styles.lead}>
        Dummy dashboard text. Use this area later for greeting, today&apos;s workout, and quick
        stats.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today&apos;s focus</Text>
        <Text style={styles.cardBody}>
          Placeholder: Push day · 45 min · 320 kcal — replace with real session data from your
          backend.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Streak</Text>
        <Text style={styles.cardBody}>
          Dummy streak: 2 days. This block is only for layout; hook it up to your analytics when
          ready.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tip</Text>
        <Text style={styles.cardBody}>
          Scroll to check padding above the floating tab bar. All copy here is placeholder.
        </Text>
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
