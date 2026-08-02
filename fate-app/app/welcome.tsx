import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { router } from 'expo-router';
import { Atmosphere } from '@/components/Atmosphere';
import { FateButton } from '@/components/FateButton';
import { FateMark } from '@/components/FateMark';
import { colors, fonts, spacing } from '@/constants/theme';
import { useFateStore } from '@/store/fateStore';

export default function WelcomeScreen() {
  const completeOnboarding = useFateStore((s) => s.completeOnboarding);
  const brand = useSharedValue(0);
  const line = useSharedValue(0);
  const body = useSharedValue(0);

  useEffect(() => {
    brand.value = withTiming(1, { duration: 1000 });
    line.value = withDelay(450, withTiming(1, { duration: 800 }));
    body.value = withDelay(750, withTiming(1, { duration: 750 }));
  }, [brand, line, body]);

  const brandStyle = useAnimatedStyle(() => ({
    opacity: brand.value,
    transform: [{ translateY: (1 - brand.value) * 14 }],
  }));

  const lineStyle = useAnimatedStyle(() => ({
    opacity: line.value,
    transform: [{ scaleX: 0.35 + line.value * 0.65 }],
  }));

  const bodyStyle = useAnimatedStyle(() => ({
    opacity: body.value,
    transform: [{ translateY: (1 - body.value) * 10 }],
  }));

  const enter = () => {
    completeOnboarding();
    router.replace('/(tabs)/discover');
  };

  return (
    <Atmosphere dreamy>
      <View style={styles.content}>
        <View style={styles.hero}>
          <Animated.View style={bodyStyle}>
            <FateMark size={52} />
          </Animated.View>
          <Animated.Text style={[styles.eyebrow, bodyStyle]}>under the crescent</Animated.Text>
          <Animated.Text style={[styles.brand, brandStyle]}>Fate</Animated.Text>
          <Animated.View style={[styles.thread, lineStyle]} />
          <Animated.Text style={[styles.headline, bodyStyle]}>
            Meet in the wild.
          </Animated.Text>
          <Animated.Text style={[styles.sub, bodyStyle]}>
            Like people you’d actually want to cross paths with. Share location when you’re
            out, follow the gold dots, and let dusk do the introducing.
          </Animated.Text>
        </View>

        <Animated.View style={[styles.actions, bodyStyle]}>
          <FateButton label="Begin" onPress={enter} variant="secondary" />
          <Text style={styles.footnote}>
            Location sharing is always optional. You control when you appear.
          </Text>
        </Animated.View>
      </View>
    </Atmosphere>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl + 24,
    paddingBottom: spacing.xl,
    justifyContent: 'space-between',
  },
  hero: {
    gap: spacing.sm,
    paddingTop: spacing.xxl,
  },
  eyebrow: {
    fontFamily: fonts.displayItalic,
    fontSize: 15,
    color: colors.gold,
    letterSpacing: 0.5,
  },
  brand: {
    fontFamily: fonts.displayBold,
    fontSize: 76,
    color: colors.white,
    letterSpacing: -1.5,
    lineHeight: 80,
  },
  thread: {
    width: 64,
    height: 2,
    backgroundColor: colors.gold,
    marginVertical: spacing.sm,
  },
  headline: {
    fontFamily: fonts.display,
    fontSize: 30,
    color: colors.inkSoft,
    letterSpacing: -0.3,
  },
  sub: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.inkMuted,
    maxWidth: 340,
    marginTop: spacing.sm,
  },
  actions: {
    gap: spacing.md,
  },
  footnote: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 18,
    color: colors.inkMuted,
    textAlign: 'center',
  },
});
