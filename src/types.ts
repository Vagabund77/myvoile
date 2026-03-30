
export enum Center {
  GUT = 'GUT',
  HEART = 'HEART',
  HEAD = 'HEAD'
}

export enum Enneatype {
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4,
  FIVE = 5,
  SIX = 6,
  SEVEN = 7,
  EIGHT = 8,
  NINE = 9
}

export enum Instinct {
  SP = 'SP',
  SO = 'SO',
  SX = 'SX'
}

export type Subtype = `${Enneatype}_${Instinct}`;

export interface Question {
  id: string;
  phase: 1 | 2 | 3 | 4; // 4 for wings/arrows/traps
  type: 'standard' | 'implicit' | 'ipsative' | 'ranking' | 'paired' | 'q-sort' | 'sentence-completion' | 'image-choice' | 'projective';
  imageUrl?: string;
  statements?: { en: string; ru: string; weight: Record<string, number> }[];
  tags?: string[];
  text: {
    en: string;
    ru: string;
  };
  options: {
    text: {
      en: string;
      ru: string;
    };
    imageUrl?: string;
    weight: Record<string, number>;
    likelihoods?: Record<string, number>; // For Bayesian update (Subtype -> Probability)
    logic?: string;
  }[];
  timeout?: number;
  mirrorOf?: string; // ID of the mirror question
  isRetrospective?: boolean;
}

export interface ValidityMetrics {
  consistencyScore: number;
  aggravation: number;
  dissimulation: number;
  randomness: number;
  averageResponseTime: number;
}

export interface TestState {
  probabilities: Record<Subtype, number>;
  answers: Record<string, { answer: any, time: number }>;
  validity: ValidityMetrics;
  currentQuestionId: string;
  history: string[];
}

export interface TestResult {
  primaryType: Enneatype;
  instinctStack: Instinct[];
  center: Center;
  analysis: string;
  probabilities: Record<string, number>; // Type -> Probability
  validity: ValidityMetrics;
}
