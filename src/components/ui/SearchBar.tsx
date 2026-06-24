import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  useColorScheme,
  TouchableOpacity,
} from 'react-native';
import { Search, Mic, X } from 'lucide-react-native';
import { DESIGN_SYSTEM } from '@/constants/design-system';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  onMicPress?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Ask anything...',
  onClear,
  onMicPress,
}) => {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = DESIGN_SYSTEM.colors[theme];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme === 'light' ? '#FFFFFF' : colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <Search size={20} color={colors.textSecondary} style={styles.icon} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        style={[styles.input, { color: colors.textPrimary }]}
      />
      {value.length > 0 ? (
        <TouchableOpacity onPress={onClear}>
          <X size={20} color={colors.textSecondary} style={styles.icon} />
        </TouchableOpacity>
      ) : (
        onMicPress && (
          <TouchableOpacity onPress={onMicPress}>
            <Mic size={20} color={colors.textSecondary} style={styles.icon} />
          </TouchableOpacity>
        )
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    borderRadius: 28, // Fully rounded like ChatGPT
    borderWidth: 1,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  input: {
    flex: 1,
    height: '100%',
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.secondary,
    fontSize: 16,
    marginLeft: 8,
  },
  icon: {
    marginHorizontal: 4,
  },
});
