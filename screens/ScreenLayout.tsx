import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';

type Props = {
  label: string;
};

export default function ScreenLayout({ label }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: theme.colors.background,
  },
  label: {
    color: theme.colors.text,
    fontSize: 32,
    fontFamily: theme.fonts.bold,
    letterSpacing: 0.5,
  },
});
