/**
 * Fate visual system — dark purple dusk, flat & chill.
 * More purple, darker surfaces, white type, gold accents + crescent moon.
 * Astrology-aligned feeling without being a horoscope app.
 */
export const colors = {
  /** Deep purple night — primary surface */
  fog: '#160E24',
  fogLight: '#1F1532',
  mist: '#342448',
  /** White / light text on dark */
  ink: '#FFFFFF',
  inkSoft: '#E4DCF0',
  inkMuted: '#A898BC',
  /** Honey gold accents */
  gold: '#E0A83A',
  goldDeep: '#C48A22',
  goldSoft: '#F3D89A',
  /** Purple accents (richer than surfaces) */
  purple: '#9B7BC4',
  purpleDeep: '#6B4D96',
  purpleSoft: '#C9B4DE',
  /** Soft glows */
  amber: '#E8B86A',
  amberSoft: 'rgba(224, 168, 58, 0.22)',
  roseDusk: 'rgba(154, 100, 160, 0.2)',
  /** Legacy aliases */
  brass: '#E0A83A',
  brassDeep: '#C48A22',
  brassSoft: '#F3D89A',
  slate: '#8B7498',
  slateDeep: '#2A1C3C',
  success: '#7CB89A',
  danger: '#D46A78',
  white: '#FFFFFF',
  overlay: 'rgba(10, 6, 18, 0.72)',
  mapWater: '#2A2040',
  mapLand: '#1A122C',
  mapRoad: '#2E223F',
  pinLiked: '#E0A83A',
  pinMutual: '#9B7BC4',
  pinVenue: '#C9B4DE',
  star: 'rgba(224, 168, 58, 0.65)',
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
