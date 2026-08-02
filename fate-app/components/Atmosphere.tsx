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

/** Flat lilac field + soft gold star dust — chill, not neon */
export function Atmosphere({ children, style, dreamy = false }: Props) {
  return (
    <View style={[styles.root, style]}>
      <View style={styles.wash} />
      <View style={[styles.glow, styles.glowTop]} />
      <View style={[styles.glow, styles.glowBottom]} />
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
  { top: '8%', left: '12%', size: 3, opacity: 0.45, gold: true },
  { top: '14%', left: '78%', size: 2, opacity: 0.35, gold: false },
  { top: '22%', left: '88%', size: 3, opacity: 0.4, gold: true },
  { top: '38%', left: '6%', size: 2, opacity: 0.3, gold: false },
  { top: '58%', left: '92%', size: 2, opacity: 0.35, gold: true },
  { top: '72%', left: '18%', size: 3, opacity: 0.28, gold: false },
  { top: '84%', left: '70%', size: 2, opacity: 0.32, gold: true },
];

const STAR_FIELD_DENSE: Star[] = [
  ...STAR_FIELD,
  { top: '18%', left: '42%', size: 2, opacity: 0.25, gold: true },
  { top: '30%', left: '64%', size: 2, opacity: 0.3, gold: false },
  { top: '46%', left: '28%', size: 3, opacity: 0.22, gold: true },
  { top: '64%', left: '55%', size: 2, opacity: 0.28, gold: false },
  { top: '78%', left: '40%', size: 2, opacity: 0.24, gold: true },
  { top: '10%', left: '55%', size: 2, opacity: 0.2, gold: false },
];

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.fog,
  },
  wash: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.fog,
  },
  glow: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
  },
  glowTop: {
    top: -80,
    right: -60,
    backgroundColor: 'rgba(201, 181, 227, 0.35)',
  },
  glowBottom: {
    bottom: -40,
    left: -80,
    backgroundColor: 'rgba(240, 223, 168, 0.22)',
  },
  star: {
    position: 'absolute',
    borderRadius: 99,
  },
});
