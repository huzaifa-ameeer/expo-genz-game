import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText, Fonts } from '@/components/app-text';

const LOADER_DURATION = 2200;

function PulseDot({ delay }: { delay: number }) {
  const opacity = useSharedValue(0.25);

  useEffect(() => {
    opacity.set(
      withDelay(
        delay,
        withRepeat(
          withSequence(
            withTiming(1, { duration: 300, easing: Easing.inOut(Easing.quad) }),
            withTiming(0.25, { duration: 300, easing: Easing.inOut(Easing.quad) })
          ),
          -1,
          false
        )
      )
    );
  }, [delay, opacity]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return <Animated.View style={[styles.dot, style]} />;
}

type LoadingScreenProps = {
  name: string;
  onDone: () => void;
};

export function LoadingScreen({ name, onDone }: LoadingScreenProps) {
  useEffect(() => {
    const timeout = setTimeout(onDone, LOADER_DURATION);
    return () => clearTimeout(timeout);
  }, [onDone]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.center}>
        <AppText style={styles.title}>LOADING YOUR PERSONALITY</AppText>
        <View style={styles.dots}>
          <PulseDot delay={0} />
          <PulseDot delay={200} />
          <PulseDot delay={400} />
        </View>
        <AppText style={styles.sub}>{name.toUpperCase()} · ANALYZING VIBES</AppText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 38,
    lineHeight: 42,
    letterSpacing: 0.5,
    textAlign: 'center',
    color: '#111111',
  },
  dots: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 28,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#111111',
  },
  sub: {
    fontFamily: Fonts.semibold,
    fontSize: 11,
    letterSpacing: 1.8,
    color: '#9A8F92',
    marginTop: 28,
  },
});
