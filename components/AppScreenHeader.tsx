import React, { useMemo } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { ms } from '../utils/responsive';

const SIDE_SIZE = 40;

type Props = {
  title: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export default function AppScreenHeader({ title, left, right, style }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={[styles.row, style]}>
      <View style={styles.side}>{left ?? <View style={styles.sideSpacer} />}</View>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.side}>{right ?? <View style={styles.sideSpacer} />}</View>
    </View>
  );
}

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.lg,
    },
    side: {
      width: SIDE_SIZE,
      height: SIDE_SIZE,
      alignItems: 'center',
      justifyContent: 'center',
    },
    sideSpacer: {
      width: SIDE_SIZE,
      height: SIDE_SIZE,
    },
    title: {
      flex: 1,
      fontSize: ms(20),
      fontFamily: theme.fonts.bold,
      color: theme.colors.text,
      textAlign: 'center',
    },
  });
}
