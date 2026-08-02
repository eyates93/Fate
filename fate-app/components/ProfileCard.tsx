import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import type { Profile } from '@/data/mock';
import { colors, fonts, radii, spacing } from '@/constants/theme';

type Props = {
  profile: Profile;
};

export function ProfileCard({ profile }: Props) {
  const hue = profile.photoHue;

  return (
    <View style={styles.card}>
      <LinearGradient
        colors={[
          `hsl(${hue}, 42%, 62%)`,
          `hsl(${hue + 18}, 28%, 38%)`,
          `hsl(${hue + 30}, 22%, 22%)`,
        ]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={styles.photo}>
        <View style={styles.photoGrain} />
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
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  photoMeta: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: 'rgba(26,31,36,0.35)',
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
    color: 'rgba(255,255,255,0.88)',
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
    borderBottomColor: colors.brassSoft,
    paddingBottom: 2,
  },
  tagText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.ink,
  },
});
