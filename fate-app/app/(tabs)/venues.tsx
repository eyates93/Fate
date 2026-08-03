import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Atmosphere } from '@/components/Atmosphere';
import { VenueSheet } from '@/components/VenueSheet';
import { VENUES, type Venue } from '@/data/mock';
import { colors, fonts, radii, spacing } from '@/constants/theme';

export default function VenuesScreen() {
  const insets = useSafeAreaInsets();
  const [active, setActive] = useState<Venue | null>(null);

  return (
    <Atmosphere>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + spacing.xl + 12 },
        ]}>
        <Text style={styles.brand}>Associates</Text>
        <Text style={styles.caption}>
          Partner venues attract Fate pairs. Tap one for photos, details, and a one-tap
          welcome offer — no codes.
        </Text>

        <View style={styles.list}>
          {VENUES.map((venue) => (
            <Pressable
              key={venue.id}
              onPress={() => setActive(venue)}
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
              <View style={styles.rowAccent} />
              <View style={styles.rowBody}>
                <Text style={styles.venueName}>{venue.name}</Text>
                <Text style={styles.venueMeta}>
                  {venue.category} · {venue.address}
                </Text>
                <Text style={styles.offer}>{venue.offer}</Text>
              </View>
              <Text style={styles.scan}>Open</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <VenueSheet venue={active} onClose={() => setActive(null)} />
    </Atmosphere>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  brand: {
    fontFamily: fonts.displayBold,
    fontSize: 34,
    color: colors.ink,
    letterSpacing: -0.8,
    paddingHorizontal: spacing.sm,
  },
  caption: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.inkMuted,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.sm,
  },
  list: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(155, 123, 196, 0.12)',
    borderRadius: radii.md,
    overflow: 'hidden',
    paddingVertical: spacing.md,
    paddingRight: spacing.md,
  },
  rowPressed: {
    opacity: 0.88,
  },
  rowAccent: {
    width: 3,
    alignSelf: 'stretch',
    backgroundColor: colors.gold,
    marginRight: spacing.md,
  },
  rowBody: {
    flex: 1,
    gap: 2,
  },
  venueName: {
    fontFamily: fonts.bodySemi,
    fontSize: 17,
    color: colors.ink,
  },
  venueMeta: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkMuted,
  },
  offer: {
    fontFamily: fonts.displayItalic,
    fontSize: 15,
    color: colors.gold,
    marginTop: 4,
  },
  scan: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.ink,
  },
});
