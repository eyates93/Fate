/**
 * Fate visual system — dreamy, flat, chill.
 * Astrology-aligned accents (stars, constellation cues) without being a horoscope app.
 * Palette: soft purple + gold/yellow.
 */
export const colors = {
  /** Soft lilac dusk — primary surface */
  fog: '#F3EEF8',
  fogLight: '#F9F6FC',
  mist: '#E0D6EC',
  /** Deep plum ink */
  ink: '#2A1F3D',
  inkSoft: '#4A3B63',
  inkMuted: '#7A6D90',
  /** Gold accents */
  gold: '#D4A84B',
  goldDeep: '#B8892E',
  goldSoft: '#F0DFA8',
  /** Primary purple accents */
  purple: '#7B5EA7',
  purpleDeep: '#5C4580',
  purpleSoft: '#C9B5E3',
  /** Legacy aliases used across screens (mapped to new palette) */
  brass: '#D4A84B',
  brassDeep: '#B8892E',
  brassSoft: '#F0DFA8',
  slate: '#8B7BA3',
  slateDeep: '#3D3152',
  success: '#5A8F78',
  danger: '#A34D5C',
  white: '#FFFFFF',
  overlay: 'rgba(42, 31, 61, 0.48)',
  mapWater: '#D4CBE6',
  mapLand: '#F3EEF8',
  mapRoad: '#E0D6EC',
  pinLiked: '#D4A84B',
  pinMutual: '#7B5EA7',
  pinVenue: '#8B7BA3',
  star: 'rgba(212, 168, 75, 0.55)',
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
