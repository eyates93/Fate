import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { ProfileCard } from '@/components/ProfileCard';
import type { Profile } from '@/data/mock';
import { colors, fonts } from '@/constants/theme';

const SCREEN_W = Dimensions.get('window').width;
const SWIPE_X = SCREEN_W * 0.28;

type Props = {
  profile: Profile;
  onLike: () => void;
  onPass: () => void;
};

/** Thumb-swipeable discover card — left = pass, right = like */
export function SwipeableProfile({ profile, onLike, onPass }: Props) {
  const x = useSharedValue(0);
  const y = useSharedValue(0);

  const finish = (liked: boolean) => {
    if (liked) onLike();
    else onPass();
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-18, 18])
    .onUpdate((e) => {
      x.value = e.translationX;
      y.value = e.translationY * 0.15;
    })
    .onEnd((e) => {
      if (e.translationX > SWIPE_X) {
        x.value = withTiming(SCREEN_W * 1.2, { duration: 220 }, () => {
          runOnJS(finish)(true);
        });
      } else if (e.translationX < -SWIPE_X) {
        x.value = withTiming(-SCREEN_W * 1.2, { duration: 220 }, () => {
          runOnJS(finish)(false);
        });
      } else {
        x.value = withSpring(0, { damping: 18 });
        y.value = withSpring(0, { damping: 18 });
      }
    });

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.value },
      { translateY: y.value },
      { rotate: `${interpolate(x.value, [-SCREEN_W, 0, SCREEN_W], [-12, 0, 12])}deg` },
    ],
  }));

  const likeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(x.value, [24, SWIPE_X], [0, 1], 'clamp'),
  }));

  const passStyle = useAnimatedStyle(() => ({
    opacity: interpolate(x.value, [-SWIPE_X, -24], [1, 0], 'clamp'),
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.wrap, cardStyle]}>
        <ProfileCard profile={profile} />
        <Animated.View style={[styles.stamp, styles.likeStamp, likeStyle]}>
          <Text style={styles.likeText}>LIKE</Text>
        </Animated.View>
        <Animated.View style={[styles.stamp, styles.passStamp, passStyle]}>
          <Text style={styles.passText}>PASS</Text>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
  },
  stamp: {
    position: 'absolute',
    top: 48,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 3,
    borderRadius: 8,
  },
  likeStamp: {
    left: 24,
    borderColor: colors.gold,
    transform: [{ rotate: '-12deg' }],
  },
  passStamp: {
    right: 24,
    borderColor: colors.purpleSoft,
    transform: [{ rotate: '12deg' }],
  },
  likeText: {
    fontFamily: fonts.bodyBold,
    color: colors.gold,
    fontSize: 22,
    letterSpacing: 2,
  },
  passText: {
    fontFamily: fonts.bodyBold,
    color: colors.purpleSoft,
    fontSize: 22,
    letterSpacing: 2,
  },
});
