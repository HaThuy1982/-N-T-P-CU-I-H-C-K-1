export type DifficultyLevel = 'Biết' | 'Hiểu' | 'Vận dụng';

export type QuestionType = 'mcq' | 'true_false' | 'fill_blank' | 'matching';

export interface BaseQuestion {
  id: string;
  stageId: number;
  lessonNumber: number;
  lessonTitle: string;
  difficulty: DifficultyLevel;
  type: QuestionType;
  prompt: string;
  code?: string;
  explanation: string;
  hint?: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface TrueFalseStatement {
  key: 'a' | 'b' | 'c' | 'd';
  text: string;
  isTrue: boolean;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  statements: [TrueFalseStatement, TrueFalseStatement, TrueFalseStatement, TrueFalseStatement];
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill_blank';
  placeholder: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  unit?: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  pairs: [MatchPair, MatchPair, MatchPair, MatchPair];
}

export type GameQuestion =
  | McqQuestion
  | TrueFalseQuestion
  | FillBlankQuestion
  | MatchingQuestion;

export interface StageConfig {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  lessons: number[];
  lessonSummary: string;
  badgeId: string;
  badgeName: string;
  badgeDescription: string;
  accentColor: string;
  mapPosition: { x: number; y: number };
  companionIntro: string;
}

export interface BadgeConfig {
  id: string;
  name: string;
  description: string;
  category: 'stage' | 'special';
  iconKey:
    | 'cpu'
    | 'terminal'
    | 'git-branch'
    | 'layers'
    | 'type'
    | 'zap'
    | 'flame'
    | 'crown';
}

export interface QuestionAttempt {
  questionId: string;
  stageId: number;
  lessonNumber: number;
  lessonTitle: string;
  isFullyCorrect: boolean;
  accuracy: number; // 0 to 1
  earnedPoints: number;
  timeSpentSec: number;
  prompt: string;
  correctSummary: string;
  explanation: string;
}

export interface StageProgress {
  completed: boolean;
  stars: 0 | 1 | 2 | 3;
  bestScore: number;
  accuracy: number; // 0 to 100
  correctCount: number;
  totalCount: number;
}

export interface LessonReviewNote {
  lessonNumber: number;
  title: string;
  keyTakeaways: string[];
}

export type CompanionMood = 'idle' | 'thinking' | 'happy' | 'encourage' | 'victory';

export type GameView = 'welcome' | 'map' | 'playing' | 'review_wrong' | 'treasure';
