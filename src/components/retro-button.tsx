import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { AppText, Fonts } from '@/components/app-text';

const BUTTON_FACE_IDLE = '#FCE9EE';
const BUTTON_FACE_PRESSED = '#F2C3D0';
const BUTTON_LIP = '#E793A5';
const BUTTON_BORDER_IDLE = '#B3798A';
const BUTTON_BORDER_PRESSED = '#8A5365';
const BUTTON_TEXT = '#372B27';
const DISABLED_FACE = '#EFEAEC';
const DISABLED_LIP = '#DCD3D6';
const DISABLED_BORDER = '#C5BABE';
const DISABLED_TEXT = '#8F8589';

type RetroButtonProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
};

export function RetroButton({ label, onPress, disabled = false }: RetroButtonProps) {
  const pressed = useSharedValue(0);

  const faceStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(pressed.value, [0, 1], [0, 10]) }],
    backgroundColor: disabled
      ? DISABLED_FACE
      : interpolateColor(pressed.value, [0, 1], [BUTTON_FACE_IDLE, BUTTON_FACE_PRESSED]),
    borderColor: disabled
      ? DISABLED_BORDER
      : interpolateColor(pressed.value, [0, 1], [BUTTON_BORDER_IDLE, BUTTON_BORDER_PRESSED]),
  }));

  const handlePressIn = () => {
    pressed.set(withTiming(1, { duration: 70, easing: Easing.out(Easing.quad) }));
  };

  const handlePressOut = () => {
    pressed.set(withTiming(0, { duration: 120, easing: Easing.out(Easing.quad) }));
  };

  return (
    <Pressable
      style={styles.button3d}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}>
      <View style={[styles.buttonLip, disabled && styles.buttonLipDisabled]} />
      <Animated.View style={[styles.buttonFace, faceStyle]}>
        <AppText style={[styles.buttonText, disabled && styles.buttonTextDisabled]}>{label}</AppText>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button3d: {
    paddingBottom: 10,
  },
  buttonLip: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 10,
    height: 64,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: BUTTON_BORDER_IDLE,
    backgroundColor: BUTTON_LIP,
    boxShadow: '0px 5px 10px rgba(138, 83, 101, 0.25)',
  },
  buttonLipDisabled: {
    borderColor: DISABLED_BORDER,
    backgroundColor: DISABLED_LIP,
    boxShadow: 'none',
  },
  buttonFace: {
    height: 64,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontFamily: Fonts.bold,
    fontSize: 16,
    letterSpacing: 1,
    color: BUTTON_TEXT,
  },
  buttonTextDisabled: {
    color: DISABLED_TEXT,
  },
});
