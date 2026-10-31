export type Lang = 'en' | 'ur';
export type Localised = Record<Lang, string>;

export interface TrapChoice {
  id: string;
  label: Localised;
  good: boolean;
  feedback: Localised;
}

export interface Trap {
  id: string;
  prompt: Localised; // what the caller/message says
  choices: TrapChoice[];
}

export interface ReactiveBehavior {
  when: string; // state condition e.g. "micMuted == true"
  say: Localised;
  speaker: string;
}

export type SimAction = 'tap' | 'type' | 'select' | 'flag' | 'toggle' | 'choose';

export interface Step {
  id: string;
  screen: string; // simulator screen id
  title: Localised;
  instruction: Localised; // one action, <= 15 words
  why: Localised; // one sentence
  target: string; // data-target id
  action: SimAction;
  expected?: string | string[]; // for type/select/choose
  nudge: Localised;
  onWrongTap?: Localised;
  jargon?: string[]; // glossary ids to underline
  trap?: Trap;
  reactive?: ReactiveBehavior[];
}

export interface TeachBackChoice {
  label: Localised;
  best: boolean;
  feedback: Localised;
}

export interface TeachBack {
  question: Localised;
  choices: TeachBackChoice[];
}

export interface Mission {
  id: string;
  simulator: 'chatly' | 'safebank' | 'scamlab' | 'mehfil' | 'egov';
  path: 'connect' | 'money' | 'safety' | 'social' | 'forms';
  title: Localised;
  benefit: Localised;
  minutes: number;
  skills: string[];
  worryCards: Record<'breaking' | 'money' | 'tricked' | 'foolish', Localised>;
  steps: Step[];
  recap: Localised[]; // 3 takeaways (also used for Cheat Cards)
  teachBack: TeachBack;
  variants?: Record<string, unknown>[];
}

export interface SimEvent {
  type: SimAction;
  targetId: string;
  value?: string;
}

export type EventResultType =
  | 'advance'
  | 'redirect'
  | 'ignore'
  | 'trapTriggered'
  | 'completed';

export interface EventResult {
  type: EventResultType;
  message?: Localised;
  stepIndex: number;
  hintLevel: 0 | 1 | 2 | 3;
  awaitingRepeat: boolean;
  trap?: Trap;
}

