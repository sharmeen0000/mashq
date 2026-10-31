import { Localised } from './mission';

export type IntentType =
  | 'explain_step'
  | 'repeat'
  | 'hint'
  | 'word_meaning'
  | 'reassure'
  | 'safety_check'
  | 'navigate'
  | 'progress'
  | 'real_world_help'
  | 'unknown';

export interface AssistantContext {
  route: string;
  lang: 'en' | 'ur';
  missionId?: string;
  stepIndex?: number;
  totalSteps?: number;
  stepTitle?: Localised;
  instruction?: Localised;
  why?: Localised;
  nudge?: Localised;
  hintLevel?: 0 | 1 | 2 | 3;
  wrongTapCount?: number;
  idleSeconds?: number;
  worry?: string;
  learnerName?: string;
  completedMissionsCount?: number;
  glossaryTermsOnScreen?: string[];
}

export interface AssistantReplyAction {
  type: 'hint' | 'navigate' | 'calm' | 'read_again';
  target?: string;
}

export interface AssistantChip {
  label: Localised;
  query: string;
}

export interface AssistantReply {
  intent: IntentType;
  text: Localised;
  actions?: AssistantReplyAction[];
  chips?: AssistantChip[];
  source: 'local_guide' | 'remote_ai';
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: Localised | string;
  timestamp: number;
  source?: 'local_guide' | 'remote_ai';
  chips?: AssistantChip[];
}

export interface AssistantProvider {
  reply(input: string, context: AssistantContext): Promise<AssistantReply>;
}
