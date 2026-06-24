import React from 'react';
import { View, StyleSheet, ViewStyle, useColorScheme } from 'react-native';
import { DESIGN_SYSTEM } from '@/constants/design-system';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'glass';
  padding?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  variant = 'default',
  padding = 20,
}) => {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = DESIGN_SYSTEM.colors[theme];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: variant === 'glass' ? 'rgba(255, 255, 255, 0.7)' : colors.card,
          borderColor: colors.border,
          padding,
        },
        DESIGN_SYSTEM.shadows.card,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: DESIGN_SYSTEM.radius.card,
    borderWidth: 1,
  },
});
