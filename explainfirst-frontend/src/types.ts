
export enum Step {
  SELECT_CONCEPT = 0,
  CONFIDENCE = 1,
  EXPLAIN = 2,
  CHALLENGE = 3,
  EVALUATION = 4
}

export enum Verdict {
  TEACH_READY = 'Teach-Ready',
  PARTIALLY_UNDERSTOOD = 'Partially Understood',
  MEMORIZED_ONLY = 'Memorized Only'
}

export interface User {
  id: string;
  name: string;
  email: string;
  token?: string;
}

export interface Concept {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface ChallengeQuestion {
  id: number;
  question: string;
  type: 'assumption' | 'logic' | 'failure';
}

export interface ChallengeAnswer {
  questionId: number;
  answer: string;
}

export interface DimensionMetric {
  score: number;
  feedback: string;
}

export interface EvaluationResult {
  score: number;
  verdict: Verdict;
  feedback: string;
  understandingGaps: string[];
  strengths: string[];
  dimensions: {
    reasoning: DimensionMetric;
    assumptions: DimensionMetric;
    failures: DimensionMetric;
  };
}
