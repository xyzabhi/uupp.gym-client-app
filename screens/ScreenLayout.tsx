import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { ms, scale } from '../utils/responsive';

type Props = {
  label: string;
};

export default function ScreenLayout({ label }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: scale(24),
      backgroundColor: theme.colors.background,
    },
    label: {
      color: theme.colors.text,
      fontSize: ms(32),
      fontFamily: theme.fonts.bold,
      letterSpacing: 0.5,
    },
  });
}
