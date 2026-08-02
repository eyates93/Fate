import { StyleSheet, View, type DimensionValue, type ViewStyle } from 'react-native';
import { colors } from '@/constants/theme';

type Props = {
  children?: React.ReactNode;
  style?: ViewStyle;
  /** Extra starfield + larger moon for hero screens */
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
 * Dark purple dusk — deep plum wash, soft purple glows,
 * crescent moon with gold accents, chill star dust.
 */
export function Atmosphere({ children, style, dreamy = false }: Props) {
  return (
    <View style={[styles.root, style]}>
      <View style={styles.wash} />
      <View style={[styles.glow, styles.glowViolet]} />
      <View style={[styles.glow, styles.glowPlum]} />
      <View style={[styles.glow, styles.glowGold]} />
      <CrescentMoon dreamy={dreamy} />
      <StarDust dense={dreamy} />
      {children}
    </View>
  );
}

function CrescentMoon({ dreamy }: { dreamy: boolean }) {
  const size = dreamy ? 120 : 72;
  const cut = size * 0.82;
  return (
    <View
      pointerEvents="none"
      style={[
        styles.moonWrap,
        dreamy ? styles.moonDreamy : styles.moonCompact,
        { width: size, height: size },
      ]}>
      <View
        style={[
          styles.moonDisc,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors.goldSoft,
          },
        ]}
      />
      <View
        style={[
          styles.moonCut,
          {
            width: cut,
            height: cut,
            borderRadius: cut / 2,
            top: size * 0.02,
            left: size * 0.22,
            backgroundColor: colors.fog,
          },
        ]}
      />
      {/* Soft gold rim fleck */}
      <View
        style={[
          styles.moonFleck,
          {
            width: size * 0.08,
            height: size * 0.08,
            top: size * 0.18,
            left: size * 0.08,
          },
        ]}
      />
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
  { top: '10%', left: '14%', size: 3, opacity: 0.55, gold: true },
  { top: '16%', left: '72%', size: 2, opacity: 0.4, gold: false },
  { top: '24%', left: '88%', size: 3, opacity: 0.5, gold: true },
  { top: '40%', left: '8%', size: 2, opacity: 0.35, gold: false },
  { top: '55%', left: '90%', size: 2, opacity: 0.42, gold: true },
  { top: '70%', left: '20%', size: 3, opacity: 0.32, gold: false },
  { top: '82%', left: '68%', size: 2, opacity: 0.4, gold: true },
];

const STAR_FIELD_DENSE: Star[] = [
  ...STAR_FIELD,
  { top: '18%', left: '48%', size: 2, opacity: 0.3, gold: true },
  { top: '32%', left: '62%', size: 2, opacity: 0.35, gold: false },
  { top: '48%', left: '30%', size: 3, opacity: 0.28, gold: true },
  { top: '62%', left: '52%', size: 2, opacity: 0.32, gold: false },
  { top: '76%', left: '42%', size: 2, opacity: 0.28, gold: true },
  { top: '12%', left: '58%', size: 2, opacity: 0.25, gold: false },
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
  glowViolet: {
    width: 360,
    height: 360,
    top: -120,
    right: -100,
    backgroundColor: 'rgba(107, 77, 150, 0.45)',
  },
  glowPlum: {
    width: 300,
    height: 300,
    bottom: -90,
    left: -100,
    backgroundColor: 'rgba(74, 40, 110, 0.4)',
  },
  glowGold: {
    width: 180,
    height: 180,
    top: '12%' as DimensionValue,
    right: '8%' as DimensionValue,
    backgroundColor: 'rgba(224, 168, 58, 0.12)',
  },
  moonWrap: {
    position: 'absolute',
    overflow: 'visible',
  },
  moonDreamy: {
    top: 56,
    right: 28,
  },
  moonCompact: {
    top: 48,
    right: 20,
  },
  moonDisc: {
    position: 'absolute',
  },
  moonCut: {
    position: 'absolute',
  },
  moonFleck: {
    position: 'absolute',
    borderRadius: 99,
    backgroundColor: colors.gold,
    opacity: 0.85,
  },
  star: {
    position: 'absolute',
    borderRadius: 99,
  },
});
