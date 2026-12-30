import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

const SPOKE_COUNT = 12;
const CYCLE_DURATION = 900;

type SpokeProps = {
  index: number;
  size: number;
  color: string;
  progress: SharedValue<number>;
};

function Spoke({ index, size, color, progress }: SpokeProps) {
  const spokeHeight = size * 0.3;
  const spokeWidth = Math.max(2, size * 0.1);
  const radius = size * 0.34;

  const opacityStyle = useAnimatedStyle(() => {
    const phase = (progress.value - index + SPOKE_COUNT) % SPOKE_COUNT;
    return {
      opacity: interpolate(phase, [0, 2, SPOKE_COUNT], [1, 0.45, 0.12]),
    };
  });

  return (
    <Animated.View
      style={[
        styles.spoke,
        {
          width: spokeWidth,
          height: spokeHeight,
          borderRadius: spokeWidth / 2,
          backgroundColor: color,
          left: (size - spokeWidth) / 2,
          top: (size - spokeHeight) / 2,
          transform: [{ rotate: `${(index * 360) / SPOKE_COUNT}deg` }, { translateY: -radius }],
        },
        opacityStyle,
      ]}
    />
  );
}

type SpinnerProps = {
  size?: number;
  color?: string;
};

export function Spinner({ size = 32, color = '#111111' }: SpinnerProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(
      withRepeat(
        withTiming(SPOKE_COUNT, { duration: CYCLE_DURATION, easing: Easing.linear }),
        -1,
        false
      )
    );
  }, [progress]);

  return (
    <View style={{ width: size, height: size }}>
      {Array.from({ length: SPOKE_COUNT }, (_, index) => (
        <Spoke key={index} index={index} size={size} color={color} progress={progress} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  spoke: {
    position: 'absolute',
  },
});
