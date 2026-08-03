import { Platform, Pressable, StyleSheet, Text, View, type DimensionValue } from 'react-native';
import MapView, { Circle, Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import type { Profile, Venue } from '@/data/mock';
import { USER_LOCATION } from '@/data/mock';
import { colors, fonts, radii, spacing } from '@/constants/theme';

type Props = {
  people: Profile[];
  venues: Venue[];
  locationSharing: boolean;
  onVenuePress?: (venue: Venue) => void;
};

type PctPos = { top: DimensionValue; left: DimensionValue };

const PERSON_POSITIONS: PctPos[] = [
  { top: '32%', left: '62%' },
  { top: '58%', left: '38%' },
  { top: '40%', left: '28%' },
  { top: '62%', left: '68%' },
  { top: '28%', left: '44%' },
  { top: '70%', left: '52%' },
];

const VENUE_POSITIONS: PctPos[] = [
  { top: '46%', left: '58%' },
  { top: '66%', left: '42%' },
  { top: '24%', left: '55%' },
];

export function FateMap({ people, venues, locationSharing, onVenuePress }: Props) {
  if (Platform.OS === 'web') {
    return (
      <WebMapFallback
        people={people}
        venues={venues}
        locationSharing={locationSharing}
        onVenuePress={onVenuePress}
      />
    );
  }

  return (
    <MapView
      style={styles.map}
      provider={PROVIDER_DEFAULT}
      initialRegion={{
        latitude: USER_LOCATION.lat,
        longitude: USER_LOCATION.lng,
        latitudeDelta: 0.045,
        longitudeDelta: 0.045,
      }}
      userInterfaceStyle="dark">
      <Marker
        coordinate={{ latitude: USER_LOCATION.lat, longitude: USER_LOCATION.lng }}
        title="You"
        pinColor={colors.purpleSoft}
      />
      {locationSharing &&
        people.map((p) => (
          <Marker
            key={p.id}
            coordinate={{ latitude: p.lat, longitude: p.lng }}
            title={p.name}
            description={p.locationSharing ? 'Sharing location' : 'Last known area'}
            pinColor={colors.gold}
          />
        ))}
      {venues.map((v) => (
        <Marker
          key={v.id}
          coordinate={{ latitude: v.lat, longitude: v.lng }}
          title={v.name}
          description={v.offer}
          pinColor={colors.slate}
          onPress={() => onVenuePress?.(v)}
        />
      ))}
      {locationSharing && (
        <Circle
          center={{ latitude: USER_LOCATION.lat, longitude: USER_LOCATION.lng }}
          radius={900}
          strokeColor="rgba(224,168,58,0.45)"
          fillColor="rgba(224,168,58,0.08)"
        />
      )}
    </MapView>
  );
}

function WebMapFallback({ people, venues, locationSharing, onVenuePress }: Props) {
  return (
    <View style={styles.fallback}>
      <View style={styles.fallbackGrid} />
      <Text style={styles.fallbackTitle}>Your city</Text>
      <Text style={styles.fallbackSub}>
        {locationSharing
          ? `${people.length} people you liked are nearby`
          : 'Turn on location sharing to reveal dots'}
      </Text>

      <View style={[styles.dot, styles.you, { top: '48%', left: '48%' }]}>
        <Text style={styles.dotLabel}>You</Text>
      </View>

      {locationSharing &&
        people.map((p, i) => {
          const pos = PERSON_POSITIONS[i % PERSON_POSITIONS.length];
          return (
            <View key={p.id} style={[styles.dot, styles.person, pos]}>
              <Text style={styles.dotLabel}>{p.name}</Text>
            </View>
          );
        })}

      {venues.map((v, i) => {
        const pos = VENUE_POSITIONS[i % VENUE_POSITIONS.length];
        return (
          <Pressable
            key={v.id}
            onPress={() => onVenuePress?.(v)}
            style={[styles.dot, styles.venue, pos]}>
            <Text style={styles.dotLabelSmall}>{v.name.split(' ')[0]}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  fallback: {
    flex: 1,
    backgroundColor: colors.mapLand,
    overflow: 'hidden',
  },
  fallbackGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.35,
    backgroundColor: colors.mapRoad,
  },
  fallbackTitle: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    fontFamily: fonts.displayBold,
    fontSize: 28,
    color: colors.ink,
  },
  fallbackSub: {
    position: 'absolute',
    top: spacing.lg + 36,
    left: spacing.lg,
    right: spacing.lg,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.inkMuted,
  },
  dot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: radii.pill,
    alignItems: 'center',
  },
  you: {
    backgroundColor: colors.purpleSoft,
    width: 16,
    height: 16,
  },
  person: {
    backgroundColor: colors.gold,
  },
  venue: {
    backgroundColor: colors.purple,
    width: 12,
    height: 12,
  },
  dotLabel: {
    position: 'absolute',
    top: 18,
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.ink,
    width: 72,
    textAlign: 'center',
    marginLeft: -29,
  },
  dotLabelSmall: {
    position: 'absolute',
    top: 14,
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.inkMuted,
    width: 64,
    textAlign: 'center',
    marginLeft: -27,
  },
});
