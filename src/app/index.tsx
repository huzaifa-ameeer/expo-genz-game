import { BlurTargetView } from 'expo-blur';
import { Image } from 'expo-image';
import { useCallback, useRef, useState, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText, Fonts } from '@/components/app-text';
import { LoadingScreen } from '@/components/loading-screen';
import { NamePopup } from '@/components/name-popup';
import { QuizScreen } from '@/components/quiz-screen';
import { ResultScreen } from '@/components/result-screen';
import { RetroButton } from '@/components/retro-button';
import { ShinyCard } from '@/components/shiny-card';
import { CAT_GIFS } from '@/data/gifs';
import { GAME_QUESTION_COUNT, type QuizQuestion } from '@/data/questions';
import { RESULT_BY_ID, type PersonalityResult } from '@/data/results';
import { getPersonalityResult } from '@/lib/personality';
import { pickQuestions } from '@/lib/quiz';

const CARDS = [
  {
    text: 'You aint an introvert gng ',
    bg: '#FFE45E',
    borderColors: ['#FF6B00', '#FF0055', '#7A00FF', '#00C2FF'],
  },
  {
    text: 'You are DUMB ASF',
    bg: '#FF9EC4',
    borderColors: ['#FF0055', '#FF8A00', '#00E0A4', '#7A00FF'],
  },
  {
    text: 'You are an extrovert',
    bg: '#8FD5FF',
    borderColors: ['#0066FF', '#7A00FF', '#FF00AA', '#FFD600'],
  },
  {
    text: 'You are a GOAT',
    bg: '#C7B6FF',
    borderColors: ['#7A00FF', '#00D4FF', '#FF3B5C', '#FFB800'],
  },
];

type Stage = 'home' | 'quiz' | 'loading' | 'result';

export default function HomeScreen() {
  const blurTargetRef = useRef<ComponentRef<typeof View>>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [stage, setStage] = useState<Stage>('home');
  const [playerName, setPlayerName] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => pickQuestions());
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<PersonalityResult | null>(null);

  const drawQuestions = () => pickQuestions(questions.map((question) => question.id));

  const startGame = (name: string) => {
    setPlayerName(name);
    setAnswers([]);
    setQuestionIndex(0);
    setResult(null);
    setQuestions(drawQuestions());
    setPopupOpen(false);
    setStage('quiz');
  };

  const handleAnswer = (optionId: string) => {
    const nextAnswers = [...answers, optionId];
    setAnswers(nextAnswers);

    if (questionIndex + 1 < GAME_QUESTION_COUNT) {
      setQuestionIndex(questionIndex + 1);
      return;
    }

    setResult(RESULT_BY_ID[getPersonalityResult(nextAnswers, playerName)]);
    setStage('loading');
  };

  const finishLoading = useCallback(() => setStage('result'), []);

  const playAgain = () => {
    setAnswers([]);
    setQuestionIndex(0);
    setResult(null);
    setQuestions(drawQuestions());
    setStage('quiz');
  };

  const goHome = () => {
    setAnswers([]);
    setQuestionIndex(0);
    setResult(null);
    setStage('home');
  };

  if (stage === 'quiz' && questions[questionIndex]) {
    return (
      <QuizScreen
        key={questions[questionIndex].id}
        playerName={playerName}
        question={questions[questionIndex]}
        questionIndex={questionIndex}
        onAnswer={handleAnswer}
      />
    );
  }

  if (stage === 'loading' && result) {
    return (
      <LoadingScreen name={playerName} onDone={finishLoading} />
    );
  }

  if (stage === 'result' && result) {
    return (
      <ResultScreen
        name={playerName}
        result={result}
        onPlayAgain={playAgain}
        onGoHome={goHome}
      />
    );
  }

  const cardGifs = [
    { source: CAT_GIFS[0], style: styles.gifTopLeft },
    { source: CAT_GIFS[1], style: styles.gifTopRight },
    { source: CAT_GIFS[2], style: styles.gifBottomLeft },
    { source: CAT_GIFS[5], style: styles.gifBottomRight },
  ];

  return (
    <View style={styles.root}>
      <BlurTargetView ref={blurTargetRef} style={styles.root}>
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
            bounces={false}>
            <AppText style={styles.title}>GUESS YOUR GEN-Z PERSONALITY</AppText>

            <View style={styles.grid}>
              {CARDS.map((card, index) => (
                <ShinyCard
                  key={card.text}
                  bg={card.bg}
                  borderColors={card.borderColors}
                  style={styles.card}>
                  <Image
                    source={cardGifs[index].source}
                    style={[styles.cardGif, cardGifs[index].style]}
                    contentFit="cover"
                  />
                  <AppText style={styles.cardText}>{card.text}</AppText>
                </ShinyCard>
              ))}
            </View>

            <View style={styles.buttonWrap}>
              <RetroButton label="TEST YOURS NOW" onPress={() => setPopupOpen(true)} />
            </View>

            <View style={styles.footer}>
              <AppText style={styles.footerText}>MADE BY HUZAIFA</AppText>
              <AppText style={styles.heart}>♥</AppText>
            </View>
          </ScrollView>
        </SafeAreaView>
      </BlurTargetView>

      {popupOpen && (
        <NamePopup
          blurTarget={blurTargetRef}
          onDismiss={() => setPopupOpen(false)}
          onStart={startGame}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 48,
    lineHeight: 50,
    letterSpacing: 0.5,
    textAlign: 'center',
    color: '#111111',
    marginBottom: 32,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  card: {
    flexBasis: '47%',
    flexGrow: 1,
    height: 150,
    padding: 16,
  },
  cardText: {
    fontFamily: Fonts.bold,
    fontSize: 19,
    lineHeight: 22,
    letterSpacing: -0.4,
    textAlign: 'center',
    color: '#111111',
  },
  cardGif: {
    position: 'absolute',
    width: 58,
    height: 58,
    borderRadius: 12,
  },
  gifTopLeft: {
    top: -14,
    left: -10,
    transform: [{ rotate: '-12deg' }],
  },
  gifTopRight: {
    top: -14,
    right: -10,
    transform: [{ rotate: '12deg' }],
  },
  gifBottomLeft: {
    bottom: -14,
    left: -10,
    transform: [{ rotate: '12deg' }],
  },
  gifBottomRight: {
    bottom: -14,
    right: -10,
    transform: [{ rotate: '-12deg' }],
  },
  buttonWrap: {
    marginTop: 28,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  footerText: {
    fontFamily: Fonts.semibold,
    fontSize: 12,
    letterSpacing: 1.8,
    color: '#111111',
  },
  heart: {
    fontFamily: Fonts.bold,
    fontSize: 14,
    color: '#FF3B5C',
  },
});
