import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText, Fonts } from '@/components/app-text';
import { ShinyCard } from '@/components/shiny-card';
import { Spinner } from '@/components/spinner';
import { GAME_QUESTION_COUNT, type QuizQuestion } from '@/data/questions';

const PALETTES = [
  { bg: '#FFE45E', borderColors: ['#FF6B00', '#FF0055', '#7A00FF', '#00C2FF'] },
  { bg: '#FF9EC4', borderColors: ['#FF0055', '#FF8A00', '#00E0A4', '#7A00FF'] },
  { bg: '#8FD5FF', borderColors: ['#0066FF', '#7A00FF', '#FF00AA', '#FFD600'] },
  { bg: '#C7B6FF', borderColors: ['#7A00FF', '#00D4FF', '#FF3B5C', '#FFB800'] },
];

const SELECT_DELAY = 850;

type QuizScreenProps = {
  playerName: string;
  question: QuizQuestion;
  questionIndex: number;
  onAnswer: (optionId: string) => void;
};

export function QuizScreen({ playerName, question, questionIndex, onAnswer }: QuizScreenProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handlePick = (optionId: string) => {
    if (selectedId !== null) {
      return;
    }
    setSelectedId(optionId);
    timeoutRef.current = setTimeout(() => onAnswer(optionId), SELECT_DELAY);
  };

  const progress = ((questionIndex + 1) / GAME_QUESTION_COUNT) * 100;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}>
        <View style={styles.topRow}>
          <AppText style={styles.player}>{playerName.toUpperCase()}</AppText>
          <AppText style={styles.counter}>
            {questionIndex + 1} / {GAME_QUESTION_COUNT}
          </AppText>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        <View style={styles.header}>
          <AppText style={styles.prompt}>{question.prompt}</AppText>
          <AppText style={styles.hint}>CHOOSE ONE</AppText>
        </View>

        <View style={styles.options}>
          {question.options.map((option, index) => {
            const palette = PALETTES[(questionIndex + index) % PALETTES.length];
            const isSelected = selectedId === option.id;
            const isDimmed = selectedId !== null && !isSelected;

            return (
              <ShinyCard
                key={option.id}
                bg={palette.bg}
                borderColors={palette.borderColors}
                onPress={() => handlePick(option.id)}
                disabled={selectedId !== null}
                accessibilityLabel={option.text}
                style={[
                  styles.optionCard,
                  isSelected && styles.optionSelected,
                  isDimmed && styles.optionDimmed,
                ]}>
                <AppText style={styles.optionText}>{option.text}</AppText>
                {isSelected && <Spinner size={30} />}
              </ShinyCard>
            );
          })}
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
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  player: {
    fontFamily: Fonts.semibold,
    fontSize: 12,
    letterSpacing: 1.8,
    color: '#111111',
  },
  counter: {
    fontFamily: Fonts.bold,
    fontSize: 13,
    letterSpacing: 1,
    color: '#111111',
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#F0EAEC',
    overflow: 'hidden',
    marginTop: 12,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#111111',
  },
  header: {
    marginTop: 36,
    alignItems: 'center',
  },
  prompt: {
    fontFamily: Fonts.display,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: 0.4,
    textAlign: 'center',
    color: '#111111',
  },
  hint: {
    fontFamily: Fonts.semibold,
    fontSize: 11,
    letterSpacing: 1.8,
    color: '#9A8F92',
    marginTop: 10,
  },
  options: {
    marginTop: 32,
    gap: 18,
  },
  optionCard: {
    width: '100%',
    minHeight: 148,
    padding: 24,
  },
  optionSelected: {
    borderWidth: 5,
  },
  optionDimmed: {
    opacity: 0.4,
  },
  optionText: {
    fontFamily: Fonts.bold,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.4,
    textAlign: "center",
    color: "#111111",
    marginBottom: 4,
  },
});
