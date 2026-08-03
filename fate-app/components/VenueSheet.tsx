import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { FateButton } from '@/components/FateButton';
import { PhotoCarousel } from '@/components/PhotoCarousel';
import type { Venue } from '@/data/mock';
import { colors, fonts, radii, spacing } from '@/constants/theme';
import { useFateStore } from '@/store/fateStore';

type Props = {
  venue: Venue | null;
  onClose: () => void;
};

/** Venue “profile” sheet — photos + details, one-tap claim (no partner code) */
export function VenueSheet({ venue, onClose }: Props) {
  const mutualIds = useFateStore((s) => s.mutualIds);
  const claimed = useFateStore((s) => s.claimedVenueIds);
  const claimVenue = useFateStore((s) => s.claimVenue);

  if (!venue) return null;

  const already = claimed.includes(venue.id);

  const onClaim = () => {
    if (mutualIds.length === 0) return;
    claimVenue(venue.id);
  };

  return (
    <Modal visible={!!venue} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <View style={styles.handle} />
          <PhotoCarousel photos={venue.photos} height={220} />
          <View style={styles.body}>
            <Text style={styles.brand}>Fate Associate</Text>
            <Text style={styles.title}>{venue.name}</Text>
            <Text style={styles.meta}>
              {venue.category} · {venue.address}
            </Text>
            <Text style={styles.offer}>{venue.offer}</Text>
            <Text style={styles.detail}>{venue.offerDetail}</Text>

            {already ? (
              <Text style={styles.result}>Offer claimed — enjoy the night.</Text>
            ) : mutualIds.length === 0 ? (
              <Text style={styles.hint}>
                Like someone who likes you back, then claim this welcome offer together.
              </Text>
            ) : (
              <FateButton label="Claim welcome offer" onPress={onClaim} variant="secondary" />
            )}

            <FateButton
              label="Close"
              onPress={onClose}
              variant="ghost"
              style={{ marginTop: spacing.sm }}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.fogLight,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    overflow: 'hidden',
    paddingBottom: spacing.xl,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.mist,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  body: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  brand: {
    fontFamily: fonts.displayItalic,
    fontSize: 14,
    color: colors.gold,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 28,
    color: colors.ink,
  },
  meta: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.inkMuted,
  },
  offer: {
    fontFamily: fonts.displayItalic,
    fontSize: 18,
    color: colors.gold,
    marginTop: spacing.xs,
  },
  detail: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
    marginBottom: spacing.sm,
  },
  hint: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.inkMuted,
  },
  result: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.success,
  },
});
