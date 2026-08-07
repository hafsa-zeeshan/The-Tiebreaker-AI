export type ViewTab = 'summary' | 'proscons' | 'matrix' | 'swot' | 'quiz' | 'coinflip';

export interface ProConItem {
  text: string;
  weight: number; // 1 to 5 for pro, -1 to -5 for con
  category: string;
}

export interface DecisionOption {
  id: string;
  name: string;
  summary: string;
  pros: ProConItem[];
  cons: ProConItem[];
}

export interface DecisionCriteria {
  id: string;
  name: string;
  description: string;
}

export interface MatrixRating {
  optionId: string;
  criteriaId: string;
  score: number; // 1 to 10
  reason: string;
}

export interface SwotItem {
  optionId: string;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface ExecutiveSummary {
  recommendedOptionId: string;
  confidenceScore: number; // 0 to 100
  verdictTitle: string;
  keyTiebreakerFactor: string;
  blindSpotsToConsider: string[];
}

export interface GutCheckQuestion {
  question: string;
  optionAFeeling: string;
  optionBFeeling: string;
}

export interface DecisionAnalysis {
  id: string;
  timestamp: number;
  title: string;
  userContext?: string;
  options: DecisionOption[];
  criteriaList: DecisionCriteria[];
  matrixRatings: MatrixRating[];
  swotAnalysis: SwotItem[];
  executiveSummary: ExecutiveSummary;
  gutCheckQuestions: GutCheckQuestion[];
}

export interface PresetScenario {
  title: string;
  category: string;
  iconName: string;
  options: string[];
  context: string;
  customCriteria: string[];
  prebuiltAnalysis?: DecisionAnalysis;
}
