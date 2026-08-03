import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Atmosphere } from '@/components/Atmosphere';
import { FateButton } from '@/components/FateButton';
import { PhotoCarousel } from '@/components/PhotoCarousel';
import { MY_PHOTOS, PROFILES } from '@/data/mock';
import { colors, fonts, radii, spacing } from '@/constants/theme';
import { useFateStore } from '@/store/fateStore';

const MY_INTERESTS = ['Jazz', 'City walks', 'Coffee', 'Photography', 'Cooking'];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const likedIds = useFateStore((s) => s.likedIds);
  const mutualIds = useFateStore((s) => s.mutualIds);
  const locationSharing = useFateStore((s) => s.locationSharing);
  const resetDeck = useFateStore((s) => s.resetDeck);

  const liked = PROFILES.filter((p) => likedIds.includes(p.id));

  return (
    <Atmosphere>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + spacing.xl + 12 },
        ]}>
        <Text style={styles.brand}>Fate</Text>
        <Text style={styles.name}>You</Text>
        <Text style={styles.bio}>
          Looking for someone who shares your pace — less inbox, more in the world.
        </Text>

        <Text style={styles.section}>Your photos</Text>
        <Text style={styles.photoHint}>Swipe left and right through your photos</Text>
        <View style={styles.photoFrame}>
          <PhotoCarousel photos={MY_PHOTOS} height={280} />
        </View>

        <View style={styles.thread} />

        <Text style={styles.section}>Looking for</Text>
        <Text style={styles.body}>Someone curious. Chemistry that starts in person.</Text>

        <Text style={styles.section}>Interests</Text>
        <View style={styles.tags}>
          {MY_INTERESTS.map((interest) => (
            <View key={interest} style={styles.tag}>
              <Text style={styles.tagText}>{interest}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>Status</Text>
        <Text style={styles.body}>
          Location sharing: {locationSharing ? 'On' : 'Off'}
          {'\n'}
          Liked: {likedIds.length} · Mutual: {mutualIds.length}
        </Text>

        {liked.length > 0 && (
          <>
            <Text style={styles.section}>People you’ve liked</Text>
            {liked.map((p) => (
              <Text key={p.id} style={styles.likedRow}>
                {p.name}
                {mutualIds.includes(p.id) ? ' · mutual' : ''}
                {p.locationSharing ? ' · sharing location' : ''}
              </Text>
            ))}
          </>
        )}

        <FateButton
          label="Reset demo data"
          onPress={resetDeck}
          variant="ghost"
          style={{ marginTop: spacing.lg }}
        />
      </ScrollView>
    </Atmosphere>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  brand: {
    fontFamily: fonts.displayBold,
    fontSize: 28,
    color: colors.gold,
    letterSpacing: -0.5,
  },
  name: {
    fontFamily: fonts.displayBold,
    fontSize: 40,
    color: colors.ink,
    letterSpacing: -1,
  },
  bio: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.inkSoft,
    marginTop: spacing.xs,
  },
  photoHint: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkMuted,
    marginBottom: spacing.xs,
  },
  photoFrame: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  thread: {
    width: 48,
    height: 2,
    backgroundColor: colors.gold,
    marginVertical: spacing.md,
  },
  section: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginTop: spacing.md,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.ink,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  tag: {
    borderBottomWidth: 1.5,
    borderBottomColor: colors.goldSoft,
    paddingBottom: 2,
  },
  tagText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.ink,
  },
  likedRow: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.inkSoft,
    paddingVertical: 4,
  },
});
