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
import { colors, fonts, spacing } from '@/constants/theme';
import { useFateStore } from '@/store/fateStore';

export default function WelcomeScreen() {
  const completeOnboarding = useFateStore((s) => s.completeOnboarding);
  const brand = useSharedValue(0);
  const line = useSharedValue(0);
  const body = useSharedValue(0);

  useEffect(() => {
    brand.value = withTiming(1, { duration: 900 });
    line.value = withDelay(400, withTiming(1, { duration: 700 }));
    body.value = withDelay(700, withTiming(1, { duration: 700 }));
  }, [brand, line, body]);

  const brandStyle = useAnimatedStyle(() => ({
    opacity: brand.value,
    transform: [{ translateY: (1 - brand.value) * 18 }],
  }));

  const lineStyle = useAnimatedStyle(() => ({
    opacity: line.value,
    transform: [{ scaleX: 0.4 + line.value * 0.6 }],
  }));

  const bodyStyle = useAnimatedStyle(() => ({
    opacity: body.value,
    transform: [{ translateY: (1 - body.value) * 12 }],
  }));

  const enter = () => {
    completeOnboarding();
    router.replace('/(tabs)/discover');
  };

  return (
    <Atmosphere>
      <View style={styles.content}>
        <View style={styles.hero}>
          <Animated.Text style={[styles.brand, brandStyle]}>Fate</Animated.Text>
          <Animated.View style={[styles.thread, lineStyle]} />
          <Animated.Text style={[styles.headline, bodyStyle]}>
            Meet in the wild.
          </Animated.Text>
          <Animated.Text style={[styles.sub, bodyStyle]}>
            Like people you would actually want to run into. When you are out, share
            location and find where your matches are gathering — no message avalanche.
          </Animated.Text>
        </View>

        <Animated.View style={[styles.actions, bodyStyle]}>
          <FateButton label="Begin" onPress={enter} />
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
    gap: spacing.md,
    paddingTop: spacing.xxl,
  },
  brand: {
    fontFamily: fonts.displayBold,
    fontSize: 72,
    color: colors.ink,
    letterSpacing: -1.5,
    lineHeight: 76,
  },
  thread: {
    width: 72,
    height: 2,
    backgroundColor: colors.brass,
    marginVertical: spacing.sm,
  },
  headline: {
    fontFamily: fonts.display,
    fontSize: 32,
    color: colors.inkSoft,
    letterSpacing: -0.4,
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
