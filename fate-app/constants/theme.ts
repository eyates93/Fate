/**
 * Fate visual system — warm golden-hour dusk, flat & chill.
 * Astrology-aligned accents (stars, chance) without being a horoscope app.
 * Warm amber/peach light into soft dusk purple + gold.
 */
export const colors = {
  /** Warm dusk peach — primary surface */
  fog: '#F6E8D8',
  fogLight: '#FBF1E6',
  mist: '#E8D4C0',
  /** Deep dusk plum ink */
  ink: '#2A1F35',
  inkSoft: '#4A3A52',
  inkMuted: '#7A6B78',
  /** Honey gold */
  gold: '#E0A83A',
  goldDeep: '#C48A22',
  goldSoft: '#F3D89A',
  /** Dusk purple accents */
  purple: '#7A5B9E',
  purpleDeep: '#5A4278',
  purpleSoft: '#C9B4DE',
  /** Warm sky accents */
  amber: '#E8B86A',
  amberSoft: 'rgba(232, 184, 106, 0.35)',
  roseDusk: 'rgba(214, 148, 150, 0.22)',
  /** Legacy aliases */
  brass: '#E0A83A',
  brassDeep: '#C48A22',
  brassSoft: '#F3D89A',
  slate: '#8B7498',
  slateDeep: '#3A2E48',
  success: '#5A8F78',
  danger: '#A34D5C',
  white: '#FFFFFF',
  overlay: 'rgba(42, 31, 53, 0.48)',
  mapWater: '#D4C6E0',
  mapLand: '#F6E8D8',
  mapRoad: '#E8D4C0',
  pinLiked: '#E0A83A',
  pinMutual: '#7A5B9E',
  pinVenue: '#8B7498',
  star: 'rgba(224, 168, 58, 0.55)',
} as const;

export const fonts = {
  display: 'CormorantGaramond_600SemiBold',
  displayBold: 'CormorantGaramond_700Bold',
  displayItalic: 'CormorantGaramond_500Medium_Italic',
  body: 'Outfit_400Regular',
  bodyMedium: 'Outfit_500Medium',
  bodySemi: 'Outfit_600SemiBold',
  bodyBold: 'Outfit_700Bold',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radii = {
  sm: 8,
  md: 14,
  lg: 22,
  pill: 999,
} as const;
