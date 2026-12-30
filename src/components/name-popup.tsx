import { BlurView, type BlurViewProps } from 'expo-blur';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { AppText, Fonts } from '@/components/app-text';
import { RetroButton } from '@/components/retro-button';

const MIN_NAME_LENGTH = 4;

type NamePopupProps = {
  blurTarget: NonNullable<BlurViewProps['blurTarget']>;
  onStart: (name: string) => void;
  onDismiss: () => void;
};

export function NamePopup({ blurTarget, onStart, onDismiss }: NamePopupProps) {
  const [name, setName] = useState('');
  const trimmedName = name.trim();
  const isTooShort = trimmedName.length > 0 && trimmedName.length < MIN_NAME_LENGTH;
  const canStart = trimmedName.length >= MIN_NAME_LENGTH;

  const handleStart = () => {
    if (!canStart) {
      return;
    }
    onStart(trimmedName);
  };

  return (
    <BlurView
      intensity={60}
      tint="light"
      blurMethod="dimezisBlurView"
      blurTarget={blurTarget}
      style={styles.overlay}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onDismiss} />
      <KeyboardAvoidingView
        pointerEvents="box-none"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.center}>
        <View style={styles.card}>
          <AppText style={styles.title}>ENTER YOUR NAME</AppText>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor="#9A8F92"
            autoFocus
            autoCapitalize="words"
            autoCorrect={false}
            maxLength={24}
            returnKeyType="done"
            accessibilityLabel="Your name"
          />
          <AppText style={[styles.hint, isTooShort && styles.hintError]}>
            MINIMUM 4 LETTERS
          </AppText>
          <View style={styles.buttonWrap}>
            <RetroButton label="START GAME" onPress={handleStart} disabled={!canStart} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
    padding: 24,
    boxShadow: '0px 12px 32px rgba(55, 43, 39, 0.18)',
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 30,
    lineHeight: 34,
    letterSpacing: 0.5,
    textAlign: 'center',
    color: '#111111',
    marginBottom: 20,
  },
  input: {
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#B3798A',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 16,
    fontFamily: Fonts.semibold,
    fontSize: 18,
    textAlign: 'center',
    color: '#111111',
  },
  hint: {
    fontFamily: Fonts.semibold,
    fontSize: 11,
    letterSpacing: 1.4,
    textAlign: 'center',
    color: '#9A8F92',
    marginTop: 10,
  },
  hintError: {
    color: '#FF3B5C',
  },
  buttonWrap: {
    marginTop: 20,
  },
});
