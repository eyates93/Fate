import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import type { Profile } from '@/data/mock';
import { colors, fonts, radii, spacing } from '@/constants/theme';

type Props = {
  profile: Profile;
};

/** Flat dreamy card — golden-hour wash into soft dusk violet */
export function ProfileCard({ profile }: Props) {
  const hue = 28 + (profile.photoHue % 50);

  return (
    <View style={styles.card}>
      <LinearGradient
        colors={[
          `hsl(${hue}, 48%, 68%)`,
          `hsl(${(hue + 40) % 360}, 32%, 48%)`,
          `hsl(275, 28%, 34%)`,
        ]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.75, y: 1 }}
        style={styles.photo}>
        <View style={styles.photoGrain} />
        <View style={styles.constellation}>
          <View style={[styles.spark, { top: 18, left: 22 }]} />
          <View style={[styles.spark, styles.sparkGold, { top: 36, left: 48 }]} />
          <View style={[styles.spark, { top: 28, right: 40 }]} />
        </View>
        <View style={styles.photoMeta}>
          <Text style={styles.distance}>{profile.distanceLabel}</Text>
        </View>
        <View style={styles.nameBlock}>
          <Text style={styles.name}>
            {profile.name}, {profile.age}
          </Text>
          <Text style={styles.looking}>{profile.lookingFor}</Text>
        </View>
      </LinearGradient>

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
  photo: {
    flex: 1.35,
    justifyContent: 'flex-end',
    padding: spacing.lg,
    minHeight: 280,
  },
  photoGrain: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  constellation: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  spark: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  sparkGold: {
    backgroundColor: colors.goldSoft,
    width: 3,
    height: 3,
  },
  photoMeta: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: 'rgba(42,31,61,0.28)',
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
    gap: 4,
  },
  name: {
    fontFamily: fonts.displayBold,
    fontSize: 36,
    color: colors.white,
    letterSpacing: -0.5,
  },
  looking: {
    fontFamily: fonts.displayItalic,
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
  },
  body: {
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.fogLight,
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
