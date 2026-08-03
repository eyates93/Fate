import * as Location from 'expo-location';
import { useState } from 'react';
import { Platform, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FateMap } from '@/components/FateMap';
import { Atmosphere } from '@/components/Atmosphere';
import { VenueSheet } from '@/components/VenueSheet';
import { PROFILES, VENUES, type Venue } from '@/data/mock';
import { colors, fonts, spacing } from '@/constants/theme';
import { useFateStore } from '@/store/fateStore';

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const locationSharing = useFateStore((s) => s.locationSharing);
  const setLocationSharing = useFateStore((s) => s.setLocationSharing);
  const likedIds = useFateStore((s) => s.likedIds);
  const mutualIds = useFateStore((s) => s.mutualIds);
  const [permissionHint, setPermissionHint] = useState<string | null>(null);
  const [activeVenue, setActiveVenue] = useState<Venue | null>(null);

  const visiblePeople = PROFILES.filter(
    (p) => likedIds.includes(p.id) && p.locationSharing
  );

  const toggleSharing = async (value: boolean) => {
    if (value && Platform.OS !== 'web') {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setPermissionHint('Location permission is needed to share. Demo map still works.');
      } else {
        setPermissionHint(null);
      }
    }
    setLocationSharing(value);
  };

  return (
    <Atmosphere>
      <View style={[styles.container, { paddingTop: insets.top + spacing.xl + 12 }]}>
        <View style={styles.header}>
          <Text style={styles.brand}>Nearby</Text>
          <Text style={styles.caption}>
            Tap a venue dot for photos and details. Gold dots are people you’ve liked.
          </Text>
        </View>

        <View style={styles.toggleRow}>
          <View style={styles.toggleCopy}>
            <Text style={styles.toggleTitle}>Share my location</Text>
            <Text style={styles.toggleSub}>
              {locationSharing
                ? 'You’re visible to mutual likes while out.'
                : 'Off — you won’t appear on anyone’s map.'}
            </Text>
          </View>
          <Switch
            value={locationSharing}
            onValueChange={toggleSharing}
            trackColor={{ false: colors.mist, true: colors.purpleSoft }}
            thumbColor={locationSharing ? colors.gold : colors.inkMuted}
          />
        </View>

        {permissionHint && <Text style={styles.hint}>{permissionHint}</Text>}

        <View style={styles.mapShell}>
          <FateMap
            people={visiblePeople}
            venues={VENUES}
            locationSharing={locationSharing}
            onVenuePress={setActiveVenue}
          />
          {!locationSharing && (
            <View style={styles.mapBanner} pointerEvents="none">
              <Text style={styles.bannerText}>
                Location sharing off — turn on to see people. Tap venues anytime.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.legend}>
          <LegendDot color={colors.purpleSoft} label="You" />
          <LegendDot color={colors.gold} label={`Liked (${visiblePeople.length})`} />
          <LegendDot color={colors.purple} label="Fate venues" />
          <Text style={styles.mutual}>
            {mutualIds.length} mutual match{mutualIds.length === 1 ? '' : 'es'}
          </Text>
        </View>
      </View>

      <VenueSheet venue={activeVenue} onClose={() => setActiveVenue(null)} />
    </Atmosphere>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendSwatch, { backgroundColor: color }]} />
      <Text style={styles.legendLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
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
    lineHeight: 20,
    color: colors.inkMuted,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.md,
  },
  toggleCopy: {
    flex: 1,
    gap: 2,
  },
  toggleTitle: {
    fontFamily: fonts.bodySemi,
    fontSize: 15,
    color: colors.ink,
  },
  toggleSub: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkMuted,
  },
  hint: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.purple,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.sm,
  },
  mapShell: {
    flex: 1,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: colors.mist,
  },
  mapBanner: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    backgroundColor: 'rgba(22, 14, 36, 0.82)',
    borderRadius: 12,
    padding: spacing.sm + 4,
  },
  bannerText: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 18,
    color: colors.inkSoft,
    textAlign: 'center',
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendSwatch: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.inkSoft,
  },
  mutual: {
    marginLeft: 'auto',
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.purple,
  },
});
