export type Lang = 'en' | 'ur';
export type TextSize = 'normal' | 'large' | 'xl';
export type ContrastMode = 'normal' | 'high';
export type ThemeMode = 'day' | 'night';
export type WorryType = 'breaking' | 'money' | 'tricked' | 'foolish';
export type GoalType = 'connect' | 'money' | 'safety' | 'social' | 'forms';

export interface UserSettings {
  lang: Lang;
  textSize: TextSize;
  contrast: ContrastMode;
  theme?: ThemeMode;
  seniorMode?: boolean;
  leftHanded?: boolean;
  voiceOn: boolean;
  voiceSpeed: number; // 0.75 | 0.9 | 1.0
  commandsOn: boolean;
  reduceMotion: boolean;
  onboarded: boolean;
  name?: string;
  goals: GoalType[];
  worry?: WorryType;
}

export interface MissionProgress {
  status: 'new' | 'practising' | 'comfortable';
  confidenceBefore?: 1 | 2 | 3 | 4 | 5;
  confidenceAfter?: 1 | 2 | 3 | 4 | 5;
  attempts: number;
  hintsUsed: {
    nudge: number;
    highlight: number;
    show: number;
  };
  stepsNeedingSupport: string[];
  teachBackDone?: boolean;
  lastPracticed?: string;
}

export interface PlayerState {
  missionId?: string;
  stepIndex: number;
  hintLevel: 0 | 1 | 2 | 3;
  awaitingRepeat: boolean;
}

export interface AppState {
  settings: UserSettings;
  progress: Record<string, MissionProgress>;
  badges: string[];
  player: PlayerState;
  
  // Actions
  updateSettings: (settings: Partial<UserSettings>) => void;
  setLang: (lang: Lang) => void;
  setTextSize: (size: TextSize) => void;
  setContrast: (contrast: ContrastMode) => void;
  setTheme: (theme: ThemeMode) => void;
  setSeniorMode: (enabled: boolean) => void;
  setLeftHanded: (enabled: boolean) => void;
  setOnboarded: (onboarded: boolean) => void;
  unlockBadge: (badgeId: string) => void;
  
  // Progress Actions
  recordConfidenceBefore: (missionId: string, level: 1 | 2 | 3 | 4 | 5) => void;
  recordConfidenceAfter: (missionId: string, level: 1 | 2 | 3 | 4 | 5) => void;
  recordHintUsed: (missionId: string, hintLevel: 1 | 2 | 3) => void;
  recordStepSupport: (missionId: string, stepId: string) => void;
  completeMission: (missionId: string) => void;
  resetAll: () => void;
}

