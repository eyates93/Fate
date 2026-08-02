import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Atmosphere } from '@/components/Atmosphere';
import { FateButton } from '@/components/FateButton';
import { VENUES, type Venue } from '@/data/mock';
import { colors, fonts, radii, spacing } from '@/constants/theme';
import { useFateStore } from '@/store/fateStore';

export default function VenuesScreen() {
  const mutualIds = useFateStore((s) => s.mutualIds);
  const [active, setActive] = useState<Venue | null>(null);
  const [code, setCode] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const openScan = (venue: Venue) => {
    setActive(venue);
    setCode('');
    setResult(null);
  };

  const claim = () => {
    if (!active) return;
    if (mutualIds.length === 0) {
      setResult('You need a mutual Fate match to claim a pair offer.');
      return;
    }
    if (code.trim().toUpperCase() !== active.partnerCode) {
      setResult(`Try the partner code on the demo plaque: ${active.partnerCode}`);
      return;
    }
    setResult(
      `Claimed at ${active.name}. ${active.offer} — you pay for yours; theirs is covered once.`
    );
  };

  return (
    <Atmosphere>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.brand}>Associates</Text>
        <Text style={styles.caption}>
          Partner venues attract Fate pairs. Meet someone from the map, scan together, and
          unlock a one-time welcome offer.
        </Text>

        <View style={styles.list}>
          {VENUES.map((venue) => (
            <Pressable
              key={venue.id}
              onPress={() => openScan(venue)}
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
              <View style={styles.rowAccent} />
              <View style={styles.rowBody}>
                <Text style={styles.venueName}>{venue.name}</Text>
                <Text style={styles.venueMeta}>
                  {venue.category} · {venue.address}
                </Text>
                <Text style={styles.offer}>{venue.offer}</Text>
              </View>
              <Text style={styles.scan}>Scan</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.footnote}>
          Demo: tap a venue and enter its partner code. Real QR claiming comes later.
        </Text>
      </ScrollView>

      <Modal visible={!!active} animationType="slide" transparent>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <Text style={styles.modalBrand}>Fate</Text>
            <Text style={styles.modalTitle}>{active?.name}</Text>
            <Text style={styles.modalBody}>{active?.offerDetail}</Text>

            <Text style={styles.inputLabel}>Partner code</Text>
            <TextInput
              value={code}
              onChangeText={setCode}
              autoCapitalize="characters"
              placeholder="FATE-XXXX"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />

            {result && <Text style={styles.result}>{result}</Text>}

            <FateButton label="Claim offer" onPress={claim} variant="secondary" />
            <FateButton
              label="Close"
              onPress={() => setActive(null)}
              variant="ghost"
              style={{ marginTop: spacing.sm }}
            />
          </View>
        </View>
      </Modal>
    </Atmosphere>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.xl + 8,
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
    backgroundColor: 'rgba(255,255,255,0.45)',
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
    backgroundColor: colors.brass,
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
    color: colors.brassDeep,
    marginTop: 4,
  },
  scan: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.ink,
  },
  footnote: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.inkMuted,
    paddingHorizontal: spacing.sm,
    marginTop: spacing.sm,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.fogLight,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  modalBrand: {
    fontFamily: fonts.displayBold,
    fontSize: 22,
    color: colors.brass,
  },
  modalTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 28,
    color: colors.ink,
  },
  modalBody: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.inkSoft,
    marginBottom: spacing.sm,
  },
  inputLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.inkMuted,
  },
  input: {
    borderBottomWidth: 1.5,
    borderBottomColor: colors.brass,
    paddingVertical: spacing.sm,
    fontFamily: fonts.bodySemi,
    fontSize: 18,
    color: colors.ink,
    letterSpacing: 1,
    marginBottom: spacing.md,
  },
  result: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.success,
    marginBottom: spacing.sm,
  },
});
