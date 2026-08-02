import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';

type Props = {
  size?: number;
};

/**
 * Provisional mark while we decide on a logo.
 * Concept: three stars on a soft arc — chance alignment, not a zodiac chart.
 */
export function FateMark({ size = 40 }: Props) {
  const s = size;
  return (
    <View style={[styles.wrap, { width: s, height: s }]} accessibilityLabel="Fate mark">
      <View style={[styles.arc, { width: s * 0.72, height: s * 0.72, borderRadius: s }]} />
      <View style={[styles.star, styles.a, { width: s * 0.14, height: s * 0.14 }]} />
      <View
        style={[
          styles.star,
          styles.b,
          { width: s * 0.1, height: s * 0.1, backgroundColor: colors.gold },
        ]}
      />
      <View style={[styles.star, styles.c, { width: s * 0.12, height: s * 0.12 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  arc: {
    borderWidth: 1.5,
    borderColor: colors.purpleSoft,
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    transform: [{ rotate: '-35deg' }],
  },
  star: {
    position: 'absolute',
    borderRadius: 99,
    backgroundColor: colors.purple,
  },
  a: { top: '18%', left: '22%' },
  b: { top: '38%', right: '20%' },
  c: { bottom: '22%', left: '40%' },
});
