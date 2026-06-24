import React from 'react';
import { View, Text, StyleSheet, Image, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView, MotiText } from 'moti';
import { DESIGN_SYSTEM } from '@/constants/design-system';
import { Button } from '@/components/ui/Button';

export default function WelcomeScreen() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = DESIGN_SYSTEM.colors[theme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', duration: 1500 }}
          style={styles.logoContainer}
        >
          <LinearGradient
            colors={DESIGN_SYSTEM.colors.gradient}
            style={styles.logoGradient}
          >
            <Image
                source={require('@/assets/images/icon.png')}
                style={styles.logo}
                resizeMode="contain"
            />
          </LinearGradient>
        </MotiView>

        <MotiText
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 800 }}
          style={[styles.title, { color: colors.textPrimary }]}
        >
          Welcome to Topper AI
        </MotiText>

        <MotiText
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 800, delay: 200 }}
          style={[styles.subtitle, { color: colors.textSecondary }]}
        >
          Your intelligent companion for everything learning.
        </MotiText>

        <View style={styles.badgeContainer}>
            <View style={styles.badge}><Text style={styles.badgeText}>✦ GPT-4o Powered</Text></View>
            <View style={styles.badge}><Text style={styles.badgeText}>✦ 8+ AI Tools</Text></View>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
            title="Sign In"
            onPress={() => {}}
            style={styles.button}
        />
        <Button
            title="Create Free Account"
            onPress={() => {}}
            variant="secondary"
            style={styles.button}
        />
        <TouchableOpacity style={styles.guestButton}>
            <Text style={[styles.guestText, { color: colors.textSecondary }]}>Continue as Guest →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

import { TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 32,
    overflow: 'hidden',
  },
  logoGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: '100%',
    height: '100%',
    tintColor: 'white',
  },
  title: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.primary,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.secondary,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  badgeContainer: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: 'rgba(108, 59, 255, 0.1)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(108, 59, 255, 0.2)',
  },
  badgeText: {
    color: '#6C3BFF',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 40,
    gap: 16,
  },
  button: {
    width: '100%',
  },
  guestButton: {
    alignItems: 'center',
    marginTop: 8,
  },
  guestText: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.secondary,
    fontSize: 14,
  },
});
