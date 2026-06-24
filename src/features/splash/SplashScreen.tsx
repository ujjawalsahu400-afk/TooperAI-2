import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, useColorScheme } from 'react-native';
import { MotiView, MotiText } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { DESIGN_SYSTEM } from '@/constants/design-system';

export const SplashScreen = () => {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = DESIGN_SYSTEM.colors[theme];

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(onboarding)/' as any);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <MotiView
        from={{ opacity: 0, scale: 0.5 }}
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
        transition={{ type: 'timing', duration: 800, delay: 500 }}
        style={[styles.appName, { color: colors.textPrimary }]}
      >
        Topper AI
      </MotiText>

      <MotiText
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: 'timing', duration: 1000, delay: 1000 }}
        style={[styles.tagline, { color: colors.textSecondary }]}
      >
        Your AI Learning Companion
      </MotiText>

      <View style={styles.loaderContainer}>
        <MotiView
            from={{ width: 0 }}
            animate={{ width: 200 }}
            transition={{ type: 'timing', duration: 2000 }}
            style={styles.loaderBar}
        >
            <LinearGradient
                colors={DESIGN_SYSTEM.colors.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.loaderGradient}
            />
        </MotiView>
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Loading...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    marginBottom: 24,
    shadowColor: '#6C3BFF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logoGradient: {
    flex: 1,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: '100%',
    height: '100%',
    tintColor: 'white',
  },
  appName: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.primary,
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tagline: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.secondary,
    fontSize: 16,
    letterSpacing: 1,
  },
  loaderContainer: {
    position: 'absolute',
    bottom: 80,
    alignItems: 'center',
  },
  loaderBar: {
    height: 6,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  loaderGradient: {
    flex: 1,
  },
  loadingText: {
    fontSize: 12,
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.secondary,
  }
});
