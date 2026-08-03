import { useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '@/constants/theme';

type Props = {
  photos: string[];
  height?: number;
  style?: StyleProp<ViewStyle>;
  /** When set, carousel uses this width instead of measuring screen */
  width?: number;
};

export function PhotoCarousel({ photos, height = 280, style, width }: Props) {
  const screenW = Dimensions.get('window').width;
  const [measured, setMeasured] = useState(width ?? 0);
  const pageW = width ?? (measured || screenW - 32);
  const [index, setIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (pageW <= 0) return;
    const i = Math.round(e.nativeEvent.contentOffset.x / pageW);
    setIndex(Math.max(0, Math.min(i, photos.length - 1)));
  };

  return (
    <View
      style={[styles.wrap, { height }, style]}
      onLayout={(e) => {
        if (!width) setMeasured(e.nativeEvent.layout.width);
      }}>
      {pageW > 0 && (
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          decelerationRate="fast">
          {photos.map((uri, i) => (
            <Image
              key={`${uri}-${i}`}
              source={{ uri }}
              style={{ width: pageW, height }}
              resizeMode="cover"
            />
          ))}
        </ScrollView>
      )}
      <View style={styles.dots}>
        {photos.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    overflow: 'hidden',
    backgroundColor: colors.mist,
  },
  dots: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: {
    backgroundColor: colors.gold,
    width: 16,
  },
});
