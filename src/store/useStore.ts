import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AppState, UserSettings, Lang, TextSize, ContrastMode, ThemeMode } from '../types/store';
import i18n from '../i18n';

const defaultSettings: UserSettings = {
  lang: 'en',
  textSize: 'normal',
  contrast: 'normal',
  theme: 'day',
  seniorMode: false,
  leftHanded: false,
  voiceOn: true,
  voiceSpeed: 0.9,
  commandsOn: false,
  reduceMotion: false,
  onboarded: false,
  name: '',
  goals: ['connect'],
  worry: 'breaking',
};

const defaultPlayer = {
  missionId: undefined,
  stepIndex: 0,
  hintLevel: 0 as const,
  awaitingRepeat: false,
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      settings: defaultSettings,
      progress: {},
      badges: [],
      player: defaultPlayer,

      updateSettings: (newSettings) =>
        set((state) => {
          const updated = { ...state.settings, ...newSettings };
          if (newSettings.lang && newSettings.lang !== state.settings.lang) {
            i18n.changeLanguage(newSettings.lang);
            document.documentElement.lang = newSettings.lang;
            document.documentElement.dir = newSettings.lang === 'ur' ? 'rtl' : 'ltr';
          }
          if (newSettings.textSize) {
            document.documentElement.setAttribute('data-text-size', newSettings.textSize);
          }
          if (newSettings.contrast) {
            document.documentElement.setAttribute('data-contrast', newSettings.contrast);
          }
          if (newSettings.theme) {
            document.documentElement.setAttribute('data-theme', newSettings.theme);
          }
          if (newSettings.seniorMode !== undefined) {
            document.documentElement.setAttribute('data-senior-mode', String(newSettings.seniorMode));
          }
          if (newSettings.leftHanded !== undefined) {
            document.documentElement.setAttribute('data-left-handed', String(newSettings.leftHanded));
          }
          return { settings: updated };
        }),

      setLang: (lang: Lang) =>
        set((state) => {
          i18n.changeLanguage(lang);
          document.documentElement.lang = lang;
          document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
          return { settings: { ...state.settings, lang } };
        }),

      setTextSize: (textSize: TextSize) =>
        set((state) => {
          document.documentElement.setAttribute('data-text-size', textSize);
          return { settings: { ...state.settings, textSize } };
        }),

      setContrast: (contrast: ContrastMode) =>
        set((state) => {
          document.documentElement.setAttribute('data-contrast', contrast);
          return { settings: { ...state.settings, contrast } };
        }),

      setTheme: (theme: ThemeMode) =>
        set((state) => {
          document.documentElement.setAttribute('data-theme', theme);
          return { settings: { ...state.settings, theme } };
        }),

      setSeniorMode: (enabled: boolean) =>
        set((state) => {
          document.documentElement.setAttribute('data-senior-mode', String(enabled));
          return { settings: { ...state.settings, seniorMode: enabled } };
        }),

      setLeftHanded: (enabled: boolean) =>
        set((state) => {
          document.documentElement.setAttribute('data-left-handed', String(enabled));
          return { settings: { ...state.settings, leftHanded: enabled } };
        }),

      setOnboarded: (onboarded: boolean) =>
        set((state) => ({
          settings: { ...state.settings, onboarded },
        })),

      recordConfidenceBefore: (missionId, level) =>
        set((state) => {
          const current = state.progress[missionId] || {
            status: 'new',
            attempts: 0,
            hintsUsed: { nudge: 0, highlight: 0, show: 0 },
            stepsNeedingSupport: [],
          };
          return {
            progress: {
              ...state.progress,
              [missionId]: {
                ...current,
                confidenceBefore: level,
                status: 'practising',
              },
            },
          };
        }),

      recordConfidenceAfter: (missionId, level) =>
        set((state) => {
          const current = state.progress[missionId] || {
            status: 'practising',
            attempts: 1,
            hintsUsed: { nudge: 0, highlight: 0, show: 0 },
            stepsNeedingSupport: [],
          };
          return {
            progress: {
              ...state.progress,
              [missionId]: {
                ...current,
                confidenceAfter: level,
                status: level >= 4 ? 'comfortable' : 'practising',
                attempts: current.attempts + 1,
                lastPracticed: new Date().toISOString().split('T')[0],
              },
            },
          };
        }),

      recordHintUsed: (missionId, hintLevel) =>
        set((state) => {
          const current = state.progress[missionId] || {
            status: 'practising',
            attempts: 1,
            hintsUsed: { nudge: 0, highlight: 0, show: 0 },
            stepsNeedingSupport: [],
          };
          const hintsUsed = { ...current.hintsUsed };
          if (hintLevel === 1) hintsUsed.nudge += 1;
          if (hintLevel === 2) hintsUsed.highlight += 1;
          if (hintLevel === 3) hintsUsed.show += 1;

          return {
            progress: {
              ...state.progress,
              [missionId]: { ...current, hintsUsed },
            },
          };
        }),

      recordStepSupport: (missionId, stepId) =>
        set((state) => {
          const current = state.progress[missionId] || {
            status: 'practising',
            attempts: 1,
            hintsUsed: { nudge: 0, highlight: 0, show: 0 },
            stepsNeedingSupport: [],
          };
          const stepsNeedingSupport = current.stepsNeedingSupport.includes(stepId)
            ? current.stepsNeedingSupport
            : [...current.stepsNeedingSupport, stepId];

          return {
            progress: {
              ...state.progress,
              [missionId]: { ...current, stepsNeedingSupport },
            },
          };
        }),

      completeMission: (missionId) =>
        set((state) => {
          const current = state.progress[missionId] || {
            status: 'new',
            attempts: 0,
            hintsUsed: { nudge: 0, highlight: 0, show: 0 },
            stepsNeedingSupport: [],
          };

          const newProgress = {
            ...state.progress,
            [missionId]: {
              ...current,
              status: 'comfortable' as const,
              attempts: current.attempts + 1,
              lastPracticed: new Date().toISOString().split('T')[0],
            },
          };

          // Evaluate comfort badges earned
          const currentBadges = new Set(state.badges || []);
          currentBadges.add('first_practice');

          if (missionId === 'chatly-join-call') currentBadges.add('video_champion');
          if (missionId === 'bank-send-money') currentBadges.add('safe_banker');
          if (missionId === 'scam-spot') currentBadges.add('scam_shield');
          if (missionId === 'mehfil-privacy-check') currentBadges.add('privacy_pro');

          const completedCount = Object.values(newProgress).filter(
            (p) => p.status === 'comfortable'
          ).length;
          if (completedCount >= 3) {
            currentBadges.add('streak_master');
          }

          return {
            progress: newProgress,
            badges: Array.from(currentBadges),
          };
        }),

      unlockBadge: (badgeId) =>
        set((state) => ({
          badges: state.badges.includes(badgeId)
            ? state.badges
            : [...state.badges, badgeId],
        })),

      resetAll: () =>
        set({
          settings: defaultSettings,
          progress: {},
          badges: [],
          player: defaultPlayer,
        }),
    }),
    {
      name: 'mashq.v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

