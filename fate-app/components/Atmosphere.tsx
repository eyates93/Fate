import { StyleSheet, View, type DimensionValue, type ViewStyle } from 'react-native';
import { colors } from '@/constants/theme';

type Props = {
  children?: React.ReactNode;
  style?: ViewStyle;
  /** Extra starfield density for hero screens */
  dreamy?: boolean;
};

type Star = {
  top: DimensionValue;
  left: DimensionValue;
  size: number;
  opacity: number;
  gold: boolean;
};

/**
 * Warm golden-hour dusk — flat peach wash, amber sun glow, soft purple horizon.
 * Chill, not neon.
 */
export function Atmosphere({ children, style, dreamy = false }: Props) {
  return (
    <View style={[styles.root, style]}>
      <View style={styles.wash} />
      <View style={[styles.glow, styles.sunGlow]} />
      <View style={[styles.glow, styles.horizonGlow]} />
      <View style={[styles.glow, styles.duskGlow]} />
      <StarDust dense={dreamy} />
      {children}
    </View>
  );
}

function StarDust({ dense }: { dense: boolean }) {
  const stars = dense ? STAR_FIELD_DENSE : STAR_FIELD;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {stars.map((s, i) => (
        <View
          key={i}
          style={[
            styles.star,
            {
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              opacity: s.opacity,
              backgroundColor: s.gold ? colors.gold : colors.purpleSoft,
            },
          ]}
        />
      ))}
    </View>
  );
}

const STAR_FIELD: Star[] = [
  { top: '8%', left: '12%', size: 3, opacity: 0.4, gold: true },
  { top: '14%', left: '78%', size: 2, opacity: 0.32, gold: false },
  { top: '22%', left: '88%', size: 3, opacity: 0.38, gold: true },
  { top: '38%', left: '6%', size: 2, opacity: 0.28, gold: false },
  { top: '58%', left: '92%', size: 2, opacity: 0.32, gold: true },
  { top: '72%', left: '18%', size: 3, opacity: 0.25, gold: false },
  { top: '84%', left: '70%', size: 2, opacity: 0.3, gold: true },
];

const STAR_FIELD_DENSE: Star[] = [
  ...STAR_FIELD,
  { top: '18%', left: '42%', size: 2, opacity: 0.22, gold: true },
  { top: '30%', left: '64%', size: 2, opacity: 0.28, gold: false },
  { top: '46%', left: '28%', size: 3, opacity: 0.2, gold: true },
  { top: '64%', left: '55%', size: 2, opacity: 0.26, gold: false },
  { top: '78%', left: '40%', size: 2, opacity: 0.22, gold: true },
  { top: '10%', left: '55%', size: 2, opacity: 0.18, gold: false },
];

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.fog,
  },
  wash: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.fog,
  },
  glow: {
    position: 'absolute',
    borderRadius: 200,
  },
  /** Low sun — warm amber */
  sunGlow: {
    width: 340,
    height: 340,
    top: -100,
    right: -90,
    backgroundColor: 'rgba(232, 184, 106, 0.42)',
  },
  /** Soft rose along the mid horizon */
  horizonGlow: {
    width: 300,
    height: 220,
    top: '36%' as DimensionValue,
    left: -100,
    backgroundColor: 'rgba(214, 148, 150, 0.18)',
  },
  /** Dusk purple settling in */
  duskGlow: {
    width: 320,
    height: 320,
    bottom: -80,
    right: -40,
    backgroundColor: 'rgba(122, 91, 158, 0.16)',
  },
  star: {
    position: 'absolute',
    borderRadius: 99,
  },
});
