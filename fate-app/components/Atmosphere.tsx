import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { colors } from '@/constants/theme';

type Props = {
  children?: React.ReactNode;
  style?: ViewStyle;
};

/** Soft fog atmosphere — not flat white, not generic dark */
export function Atmosphere({ children, style }: Props) {
  return (
    <View style={[styles.root, style]}>
      <LinearGradient
        colors={['#F6F2EA', '#E8E4DC', '#D9E0E6']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(184,137,59,0.12)', 'transparent', 'rgba(92,107,122,0.14)']}
        start={{ x: 0, y: 0.2 }}
        end={{ x: 1, y: 0.9 }}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.fog,
  },
});
