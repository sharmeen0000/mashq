import { describe, it, expect } from 'vitest';
import { getDailyPlan, getMemoryCheckQuestion } from '../engine/dailyPlanner';
import { useStore } from '../store/useStore';

describe('Learning Intelligence & Daily Planner (Phase N6)', () => {
  it('recommends starter mission when no progress exists', () => {
    const plan = getDailyPlan({});
    expect(plan).toBeDefined();
    expect(plan.missionId).toBe('chatly-join-call');
    expect(plan.isReview).toBe(false);
    expect(plan.estimatedMinutes).toBeGreaterThan(0);
  });

  it('suggests spaced review refresher when a mission was completed with hints', () => {
    const progressMock = {
      'chatly-join-call': {
        status: 'comfortable' as const,
        attempts: 1,
        hintsUsed: { nudge: 2, highlight: 1, show: 0 },
        stepsNeedingSupport: [],
        lastPracticed: '2026-10-25',
      },
    };

    const plan = getDailyPlan(progressMock);
    expect(plan.isReview).toBe(true);
    expect(plan.missionId).toBe('chatly-join-call');
  });

  it('provides security memory check when banking mission is completed', () => {
    const progressMock = {
      'bank-send-money': {
        status: 'comfortable' as const,
        attempts: 2,
        hintsUsed: { nudge: 0, highlight: 0, show: 0 },
        stepsNeedingSupport: [],
        lastPracticed: '2026-10-31',
      },
    };

    const check = getMemoryCheckQuestion(progressMock);
    expect(check).not.toBeNull();
    expect(check?.missionId).toBe('bank-send-money');
    expect(check?.options.length).toBe(2);

    const correctOption = check?.options.find((o) => o.correct);
    expect(correctOption).toBeDefined();
    expect(correctOption?.text.en).toContain('Hang up');
  });

  it('automatically unlocks Comfort Badges upon mission completion', () => {
    const { completeMission, resetAll } = useStore.getState();
    resetAll();

    expect(useStore.getState().badges.length).toBe(0);

    completeMission('bank-send-money');

    const updatedBadges = useStore.getState().badges;
    expect(updatedBadges).toContain('first_practice');
    expect(updatedBadges).toContain('safe_banker');
  });
});
