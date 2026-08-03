import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';

type Props = {
  size?: number;
};

/**
 * Provisional mark: crescent moon + gold fleck — fate at dusk.
 */
export function FateMark({ size = 40 }: Props) {
  const s = size;
  const cut = s * 0.78;
  return (
    <View style={[styles.wrap, { width: s, height: s }]} accessibilityLabel="Fate mark">
      <View
        style={[
          styles.disc,
          {
            width: s,
            height: s,
            borderRadius: s / 2,
            backgroundColor: colors.goldSoft,
          },
        ]}
      />
      <View
        style={[
          styles.cut,
          {
            width: cut,
            height: cut,
            borderRadius: cut / 2,
            top: s * 0.04,
            left: s * 0.24,
            backgroundColor: colors.fog,
          },
        ]}
      />
      <View
        style={[
          styles.fleck,
          {
            width: s * 0.12,
            height: s * 0.12,
            top: s * 0.16,
            left: s * 0.1,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  disc: {
    position: 'absolute',
  },
  cut: {
    position: 'absolute',
  },
  fleck: {
    position: 'absolute',
    borderRadius: 99,
    backgroundColor: colors.gold,
  },
});
