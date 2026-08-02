import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
} from 'react-native-reanimated';
import { Atmosphere } from '@/components/Atmosphere';
import { FateButton } from '@/components/FateButton';
import { ProfileCard } from '@/components/ProfileCard';
import { colors, fonts, spacing } from '@/constants/theme';
import { useFateStore } from '@/store/fateStore';

export default function DiscoverScreen() {
  const deck = useFateStore((s) => s.deck);
  const like = useFateStore((s) => s.like);
  const pass = useFateStore((s) => s.pass);
  const mutualIds = useFateStore((s) => s.mutualIds);
  const resetDeck = useFateStore((s) => s.resetDeck);
  const [toast, setToast] = useState<string | null>(null);

  const current = deck[0];

  const buzz = async () => {
    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  const onLike = async () => {
    if (!current) return;
    await buzz();
    const willMutual = (() => {
      const hash = current.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
      return hash % 2 === 0;
    })();
    like(current.id);
    if (willMutual) {
      setToast(`Fate — you and ${current.name} both liked each other`);
      setTimeout(() => setToast(null), 2800);
    }
  };

  const onPass = async () => {
    if (!current) return;
    await buzz();
    pass(current.id);
  };

  return (
    <Atmosphere>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.brand}>Fate</Text>
          <Text style={styles.caption}>Choose who you’d want to meet as the light softens.</Text>
        </View>

        <View style={styles.stage}>
          {current ? (
            <Animated.View
              key={current.id}
              entering={SlideInRight.duration(320)}
              exiting={SlideOutLeft.duration(220)}
              style={styles.cardWrap}>
              <ProfileCard profile={current} />
            </Animated.View>
          ) : (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>Deck clear</Text>
              <Text style={styles.emptyBody}>
                You’ve seen everyone nearby for now. Reset to keep exploring the demo.
              </Text>
              <FateButton label="Reset demo deck" onPress={resetDeck} variant="secondary" />
            </View>
          )}
        </View>

        {current && (
          <View style={styles.actions}>
            <FateButton label="Pass" onPress={onPass} variant="ghost" style={styles.actionBtn} />
            <FateButton label="Like" onPress={onLike} variant="secondary" style={styles.actionBtn} />
          </View>
        )}

        <Text style={styles.meta}>
          {mutualIds.length} mutual · {deck.length} left
        </Text>

        {toast && (
          <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.toast}>
            <Text style={styles.toastText}>{toast}</Text>
          </Animated.View>
        )}
      </View>
    </Atmosphere>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing.xl + 8,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  header: {
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.md,
    gap: 4,
  },
  brand: {
    fontFamily: fonts.displayBold,
    fontSize: 34,
    color: colors.ink,
    letterSpacing: -0.8,
  },
  caption: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.inkMuted,
  },
  stage: {
    flex: 1,
    marginBottom: spacing.md,
  },
  cardWrap: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  actionBtn: {
    flex: 1,
  },
  meta: {
    textAlign: 'center',
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.inkMuted,
    marginBottom: spacing.sm,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
  },
  emptyTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 28,
    color: colors.ink,
  },
  emptyBody: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkMuted,
  },
  toast: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.xl,
    backgroundColor: colors.purpleDeep,
    padding: spacing.md,
    borderRadius: 14,
  },
  toastText: {
    fontFamily: fonts.bodyMedium,
    color: colors.white,
    textAlign: 'center',
    fontSize: 14,
  },
});
