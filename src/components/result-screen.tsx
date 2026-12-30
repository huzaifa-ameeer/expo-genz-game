import { Image } from 'expo-image';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText, Fonts } from '@/components/app-text';
import { RetroButton } from '@/components/retro-button';
import { ShinyCard } from '@/components/shiny-card';
import { getGifForResult } from '@/data/gifs';
import type { PersonalityResult } from '@/data/results';

const RESULT_BORDER_COLORS = ['#7A00FF', '#00D4FF', '#FF3B5C', '#FFB800'];

type ResultScreenProps = {
  name: string;
  result: PersonalityResult;
  onPlayAgain: () => void;
  onGoHome: () => void;
};

export function ResultScreen({ name, result, onPlayAgain, onGoHome }: ResultScreenProps) {
  const gifSource = getGifForResult(result.id);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}>
        <Image
          source={gifSource}
          style={styles.gif}
          contentFit="contain"
          priority="high"
        />
        <AppText style={styles.kicker}>{`${name.toUpperCase()}'S RESULT`}</AppText>

        <ShinyCard bg="#C7B6FF" borderColors={RESULT_BORDER_COLORS} style={styles.card}>
          <AppText style={styles.headline}>{result.headline}</AppText>
        </ShinyCard>

        <AppText style={styles.caption}>CERTIFIED BY THE GEN-Z COUNCIL</AppText>

        <View style={styles.buttonWrap}>
          <RetroButton label="PLAY AGAIN" onPress={onPlayAgain} />
          <RetroButton label="GO HOME" onPress={onGoHome} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  gif: {
    width: 180,
    height: 160,
    alignSelf: 'center',
    borderRadius: 20,
    marginBottom: 18,
  },
  kicker: {
    fontFamily: Fonts.semibold,
    fontSize: 12,
    letterSpacing: 1.8,
    textAlign: 'center',
    color: '#111111',
    marginBottom: 20,
  },
  card: {
    width: '100%',
    minHeight: 220,
    padding: 28,
  },
  headline: {
    fontFamily: Fonts.display,
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: 0.5,
    textAlign: 'center',
    color: '#111111',
  },
  caption: {
    fontFamily: Fonts.semibold,
    fontSize: 11,
    letterSpacing: 1.4,
    textAlign: 'center',
    color: '#9A8F92',
    marginTop: 20,
  },
  buttonWrap: {
    marginTop: 28,
    gap: 14,
  },
});
