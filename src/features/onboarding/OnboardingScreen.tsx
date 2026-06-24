import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  useColorScheme,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView, MotiText } from 'moti';
import { ArrowRight, ChevronRight } from 'lucide-react-native';
import { router } from 'expo-router';
import { DESIGN_SYSTEM } from '@/constants/design-system';
import { Button } from '@/components/ui/Button';

const { width, height } = Dimensions.get('window');

const ONBOARDING_DATA = [
  {
    id: '1',
    title: 'Your AI Learning Companion',
    description: 'Topper AI is your personal AI tutor that helps you learn, understand and excel in any subject with confidence.',
    image: require('@/assets/images/logo-glow.png'), // Placeholder for icon.png in center
    highlight: 'AI',
    accentColor: '#6C3BFF',
  },
  {
    id: '2',
    title: 'Smart Notes, Mind Maps & More',
    description: 'Generate AI-powered notes, beautiful mind maps, summaries and flashcards in seconds and study smarter.',
    image: require('@/assets/images/logo-glow.png'),
    highlight: 'Notes',
    accentColor: '#00D4FF',
  },
  {
    id: '3',
    title: 'Learn. Compete. Achieve. All with Topper AI',
    description: 'Join millions of learners, take quizzes, participate in challenges and achieve your goals with Topper AI.',
    image: require('@/assets/images/logo-glow.png'),
    highlight: 'Topper AI',
    accentColor: '#6C3BFF',
  },
];

export const OnboardingScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = DESIGN_SYSTEM.colors[theme];

  const handleNext = () => {
    if (currentIndex < ONBOARDING_DATA.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      router.replace('/(auth)/welcome' as any);
    }
  };

  const handleSkip = () => {
    router.replace('/(auth)/welcome');
  };

  const renderItem = ({ item, index }: { item: typeof ONBOARDING_DATA[0]; index: number }) => {
    const titleParts = item.title.split(item.highlight);

    return (
      <View style={[styles.slide, { width }]}>
        <View style={styles.imageContainer}>
           <MotiView
            from={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 1000, delay: 200 }}
            style={styles.logoCircle}
          >
            <View style={styles.innerCircle}>
                <Image
                    source={require('@/assets/images/icon.png')}
                    style={styles.logoImage}
                    resizeMode="contain"
                />
            </View>
          </MotiView>

          {/* Decorative Subject Bubbles (Simplified representation of UI) */}
          <MotiView
            animate={{ translateY: [0, -10, 0] }}
            transition={{ loop: true, duration: 3000, type: 'timing' }}
            style={[styles.subjectBadge, { top: '10%', left: '10%' }]}
          >
            <LinearGradient colors={['#6C3BFF', '#9D7BFF']} style={styles.badgeGradient}>
                <Text style={styles.badgeText}>AI Tutor</Text>
            </LinearGradient>
          </MotiView>

          <MotiView
            animate={{ translateY: [0, 10, 0] }}
            transition={{ loop: true, duration: 3500, type: 'timing' }}
            style={[styles.subjectBadge, { top: '15%', right: '10%' }]}
          >
            <LinearGradient colors={['#00D4FF', '#56E5FF']} style={styles.badgeGradient}>
                <Text style={styles.badgeText}>Smart Learning</Text>
            </LinearGradient>
          </MotiView>
        </View>

        <View style={styles.textContainer}>
          <MotiText
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 600 }}
            style={[styles.title, { color: colors.textPrimary }]}
          >
            {titleParts[0]}
            <Text style={{ color: item.accentColor }}>{item.highlight}</Text>
            {titleParts[1]}
          </MotiText>

          <MotiText
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 600, delay: 200 }}
            style={[styles.description, { color: colors.textSecondary }]}
          >
            {item.description}
          </MotiText>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={[styles.skipText, { color: colors.textSecondary }]}>Skip</Text>
          <ArrowRight size={16} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatListRef}
        data={ONBOARDING_DATA}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width));
        }}
        keyExtractor={(item) => item.id}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {ONBOARDING_DATA.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  backgroundColor: currentIndex === index ? DESIGN_SYSTEM.colors.primary : colors.border,
                  width: currentIndex === index ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        <Button
          title={currentIndex === ONBOARDING_DATA.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          icon={<ArrowRight size={20} color="white" />}
          style={styles.nextButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    height: 60,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  skipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.05)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  skipText: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.primary,
    fontSize: 14,
    marginRight: 4,
  },
  slide: {
    flex: 1,
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(108, 59, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(108, 59, 255, 0.1)',
  },
  innerCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6C3BFF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  logoImage: {
    width: 100,
    height: 100,
  },
  subjectBadge: {
    position: 'absolute',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  badgeGradient: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.primary,
  },
  textContainer: {
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
  title: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.primary,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 42,
    marginBottom: 16,
  },
  description: {
    fontFamily: DESIGN_SYSTEM.typography.fontFamily.secondary,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 40,
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    marginBottom: 32,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  nextButton: {
    width: '100%',
  },
});
