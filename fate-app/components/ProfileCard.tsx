import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PhotoCarousel } from '@/components/PhotoCarousel';
import type { Profile } from '@/data/mock';
import { colors, fonts, radii, spacing } from '@/constants/theme';

type Props = {
  profile: Profile;
};

/** Profile card with swipeable photos */
export function ProfileCard({ profile }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.photoStage}>
        {profile.photos?.length ? (
          <PhotoCarousel photos={profile.photos} height={320} style={styles.carousel} />
        ) : (
          <View style={[styles.carousel, styles.fallback]} />
        )}
        <LinearGradient
          colors={['transparent', 'rgba(22,14,36,0.85)']}
          style={styles.photoFade}
        />
        <View style={styles.photoMeta}>
          <Text style={styles.distance}>{profile.distanceLabel}</Text>
        </View>
        <View style={styles.nameBlock}>
          <Text style={styles.name}>
            {profile.name}, {profile.age}
          </Text>
          <Text style={styles.looking}>{profile.lookingFor}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.bio}>{profile.bio}</Text>
        <View style={styles.tags}>
          {profile.interests.map((interest) => (
            <View key={interest} style={styles.tag}>
              <Text style={styles.tagText}>{interest}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.fogLight,
  },
  photoStage: {
    height: 320,
    justifyContent: 'flex-end',
  },
  carousel: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 320,
  },
  fallback: {
    backgroundColor: colors.mist,
  },
  photoFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 140,
  },
  photoMeta: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: 'rgba(22,14,36,0.45)',
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.sm,
  },
  distance: {
    fontFamily: fonts.bodyMedium,
    color: colors.white,
    fontSize: 12,
  },
  nameBlock: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.md,
    gap: 4,
  },
  name: {
    fontFamily: fonts.displayBold,
    fontSize: 34,
    color: colors.white,
    letterSpacing: -0.5,
  },
  looking: {
    fontFamily: fonts.displayItalic,
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
  },
  body: {
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.fogLight,
    flex: 1,
  },
  bio: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    borderBottomWidth: 1.5,
    borderBottomColor: colors.goldSoft,
    paddingBottom: 2,
  },
  tagText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.ink,
  },
});
