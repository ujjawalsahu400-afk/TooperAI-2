import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { LucideIcon, Ghost } from 'lucide-react-native';
import { DESIGN_SYSTEM } from '@/constants/design-system';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionTitle?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon: Icon = Ghost,
  actionTitle,
  onAction,
}) => {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = DESIGN_SYSTEM.colors[theme];

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: theme === 'light' ? '#F3F4F6' : colors.card }]}>
        <Icon size={48} color={DESIGN_SYSTEM.colors.primary} strokeWidth={1.5} />
      </View>
      <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
      <Text style={[styles.description, { color: colors.textSecondary }]}>{description}</Text>
      {actionTitle && onAction && (
        <Button
          title={actionTitle}
          onPress={onAction}
          variant="outline"
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.primary,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.secondary,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  button: {
    minWidth: 160,
  },
});
