import { useEffect, type ReactNode } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

function useShinyProgress(duration: number) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1, false));
  }, [progress, duration]);

  return progress;
}

function useShinyBorder(borderColors: readonly string[]) {
  const progress = useShinyProgress(2600);
  const count = borderColors.length;
  const inputRange = borderColors.map((_, index) => index / count).concat(1);
  const outputRange = [...borderColors, borderColors[0]];

  return useAnimatedStyle(() => ({
    borderColor: interpolateColor(progress.value, inputRange, outputRange),
  }));
}

type ShinyCardProps = {
  bg: string;
  borderColors: readonly string[];
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
};

export function ShinyCard({
  bg,
  borderColors,
  children,
  style,
  onPress,
  disabled = false,
  accessibilityLabel,
}: ShinyCardProps) {
  const animatedStyle = useShinyBorder(borderColors);

  const card = (
    <Animated.View style={[styles.card, { backgroundColor: bg }, animatedStyle, style]}>
      {children}
    </Animated.View>
  );

  if (!onPress) {
    return card;
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => (pressed ? styles.pressed : undefined)}>
      {card}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    transform: [{ translateY: 3 }],
  },
});
