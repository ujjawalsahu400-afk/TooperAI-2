import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DESIGN_SYSTEM } from '@/constants/design-system';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
}) => {
  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';

  const baseStyles: ViewStyle = {
    borderRadius: DESIGN_SYSTEM.radius.button,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled || loading ? 0.6 : 1,
  };

  const sizeStyles: Record<string, ViewStyle> = {
    small: { paddingVertical: 8, paddingHorizontal: 16 },
    medium: { paddingVertical: 14, paddingHorizontal: 24 },
    large: { paddingVertical: 18, paddingHorizontal: 32 },
  };

  const textBaseStyles: TextStyle = {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.primary,
    fontWeight: '600',
    fontSize: size === 'small' ? 14 : 16,
    textAlign: 'center',
  };

  if (isPrimary) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={[baseStyles, style]}
      >
        <LinearGradient
          colors={DESIGN_SYSTEM.colors.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            baseStyles,
            sizeStyles[size],
            { width: '100%' },
            DESIGN_SYSTEM.shadows.button,
          ]}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              {icon}
              <Text style={[textBaseStyles, { color: 'white' }, icon ? { marginLeft: 8 } : {}, textStyle]}>
                {title}
              </Text>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        baseStyles,
        sizeStyles[size],
        isOutline && { borderWidth: 1, borderColor: DESIGN_SYSTEM.colors.primary },
        variant === 'secondary' && { backgroundColor: DESIGN_SYSTEM.colors.light.card },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={DESIGN_SYSTEM.colors.primary} />
      ) : (
        <>
          {icon}
          <Text
            style={[
              textBaseStyles,
              { color: variant === 'ghost' ? DESIGN_SYSTEM.colors.light.textSecondary : DESIGN_SYSTEM.colors.primary },
              icon ? { marginLeft: 8 } : {},
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};
