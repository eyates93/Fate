/**
 * Fate visual system — provisional direction:
 * soft fog/pearl city atmosphere, deep ink, brass “fate thread” accent.
 * Steer with Everett’s feedback (mood / accent / hero feel).
 */
export const colors = {
  fog: '#E8E4DC',
  fogLight: '#F3F0EA',
  mist: '#D4CFC4',
  ink: '#1A1F24',
  inkSoft: '#3A424A',
  inkMuted: '#6B737C',
  brass: '#B8893B',
  brassDeep: '#8F6A2C',
  brassSoft: '#E8D5A8',
  slate: '#5C6B7A',
  slateDeep: '#2C3640',
  success: '#3D6B5A',
  danger: '#8B3A3A',
  white: '#FFFFFF',
  overlay: 'rgba(26, 31, 36, 0.45)',
  mapWater: '#B8C5CE',
  mapLand: '#E8E4DC',
  mapRoad: '#C9C3B8',
  pinLiked: '#B8893B',
  pinMutual: '#3D6B5A',
  pinVenue: '#5C6B7A',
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
