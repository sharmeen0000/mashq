import {
  Mission,
  Step,
  SimEvent,
  EventResult,
  Trap,
  Localised,
} from '../types/mission';

export class MissionEngine {
  private mission: Mission | null = null;
  private currentStepIndex: number = 0;
  private hintLevel: 0 | 1 | 2 | 3 = 0;
  private awaitingRepeat: boolean = false;
  private activeTrap: Trap | null = null;
  private hintsRecorded: { nudge: number; highlight: number; show: number } = {
    nudge: 0,
    highlight: 0,
    show: 0,
  };
  private stepsNeedingSupport: Set<string> = new Set();

  constructor(mission?: Mission) {
    if (mission) {
      this.startMission(mission);
    }
  }

  public startMission(mission: Mission): void {
    this.mission = mission;
    this.currentStepIndex = 0;
    this.hintLevel = 0;
    this.awaitingRepeat = false;
    this.activeTrap = null;
    this.hintsRecorded = { nudge: 0, highlight: 0, show: 0 };
    this.stepsNeedingSupport = new Set();
  }

  public getCurrentStep(): Step | null {
    if (!this.mission || this.currentStepIndex >= this.mission.steps.length) {
      return null;
    }
    return this.mission.steps[this.currentStepIndex];
  }

  public getStepIndex(): number {
    return this.currentStepIndex;
  }

  public getTotalSteps(): number {
    return this.mission ? this.mission.steps.length : 0;
  }

  public getHintLevel(): 0 | 1 | 2 | 3 {
    return this.hintLevel;
  }

  public isAwaitingRepeat(): boolean {
    return this.awaitingRepeat;
  }

  public getActiveTrap(): Trap | null {
    return this.activeTrap;
  }

  public getHintsRecorded(): { nudge: number; highlight: number; show: number } {
    return { ...this.hintsRecorded };
  }

  public getStepsNeedingSupport(): string[] {
    return Array.from(this.stepsNeedingSupport);
  }

  public requestHint(): 0 | 1 | 2 | 3 {
    const step = this.getCurrentStep();
    if (!step) return this.hintLevel;

    if (this.hintLevel < 3) {
      this.hintLevel = (this.hintLevel + 1) as 0 | 1 | 2 | 3;
      if (this.hintLevel === 1) this.hintsRecorded.nudge += 1;
      if (this.hintLevel === 2) this.hintsRecorded.highlight += 1;
      if (this.hintLevel === 3) {
        this.hintsRecorded.show += 1;
        this.awaitingRepeat = true; // Level 3 triggers ghost finger and resets for user self-repeat
      }
      this.stepsNeedingSupport.add(step.id);
    }
    return this.hintLevel;
  }

  public handleEvent(evt: SimEvent): EventResult {
    const step = this.getCurrentStep();
    if (!step) {
      return {
        type: 'completed',
        stepIndex: this.currentStepIndex,
        hintLevel: 0,
        awaitingRepeat: false,
      };
    }

    // If an active trap is present, ignore simulator taps until trap is handled
    if (this.activeTrap) {
      return {
        type: 'ignore',
        stepIndex: this.currentStepIndex,
        hintLevel: this.hintLevel,
        awaitingRepeat: this.awaitingRepeat,
        trap: this.activeTrap,
      };
    }

    // Match action and target ID
    const isTargetMatch = evt.targetId === step.target;
    const isActionMatch = evt.type === step.action;

    // Optional value check if step defines expected value
    let isValueMatch = true;
    if (step.expected !== undefined && evt.value !== undefined) {
      if (Array.isArray(step.expected)) {
        isValueMatch = step.expected.includes(evt.value);
      } else {
        isValueMatch = step.expected === evt.value;
      }
    }

    if (isTargetMatch && isActionMatch && isValueMatch) {
      // If step has a trap attached and it hasn't triggered yet
      if (step.trap) {
        this.activeTrap = step.trap;
        return {
          type: 'trapTriggered',
          stepIndex: this.currentStepIndex,
          hintLevel: this.hintLevel,
          awaitingRepeat: this.awaitingRepeat,
          trap: step.trap,
        };
      }

      // If learner was in Level 3 Ghost Finger repeat mode
      if (this.awaitingRepeat) {
        this.awaitingRepeat = false;
      }

      // Advance to next step
      this.currentStepIndex += 1;
      this.hintLevel = 0; // Hint level strictly resets on step advance

      if (this.currentStepIndex >= this.mission!.steps.length) {
        return {
          type: 'completed',
          stepIndex: this.currentStepIndex,
          hintLevel: 0,
          awaitingRepeat: false,
        };
      }

      return {
        type: 'advance',
        stepIndex: this.currentStepIndex,
        hintLevel: 0,
        awaitingRepeat: false,
      };
    }

    // Incorrect event: Non-punitive redirect
    const defaultRedirect: Localised = {
      en: 'Not quite — let us look again gently.',
      ur: 'کوئی بات نہیں — آئیے دوبارہ آرام سے دیکھیں۔',
    };

    return {
      type: 'redirect',
      message: step.onWrongTap || defaultRedirect,
      stepIndex: this.currentStepIndex,
      hintLevel: this.hintLevel,
      awaitingRepeat: this.awaitingRepeat,
    };
  }

  public handleTrapChoice(
    trapId: string,
    choiceId: string
  ): { good: boolean; feedback: Localised; advance: boolean } {
    if (!this.activeTrap || this.activeTrap.id !== trapId) {
      return {
        good: false,
        feedback: { en: 'No active trap.', ur: 'کوئی چیلنج فعال نہیں ہے۔' },
        advance: false,
      };
    }

    const choice = this.activeTrap.choices.find((c) => c.id === choiceId);
    if (!choice) {
      return {
        good: false,
        feedback: { en: 'Unknown choice.', ur: 'نامعلوم انتخاب۔' },
        advance: false,
      };
    }

    if (choice.good) {
      // Good choice resolves trap and advances step
      this.activeTrap = null;
      this.currentStepIndex += 1;
      this.hintLevel = 0;
      this.awaitingRepeat = false;

      const advance = this.currentStepIndex < this.mission!.steps.length;
      return {
        good: true,
        feedback: choice.feedback,
        advance,
      };
    }

    // Unsafe choice: polite guidance, stays on trap
    return {
      good: false,
      feedback: choice.feedback,
      advance: false,
    };
  }

  public restartStep(): void {
    this.hintLevel = 0;
    this.awaitingRepeat = false;
    this.activeTrap = null;
  }

  public restartMission(): void {
    this.currentStepIndex = 0;
    this.hintLevel = 0;
    this.awaitingRepeat = false;
    this.activeTrap = null;
  }
}

