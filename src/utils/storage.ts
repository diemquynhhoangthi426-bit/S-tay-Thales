import { AppProgressState, SectionId, SECTIONS } from '../types';

const STORAGE_KEY = 'mathbook8_thales_state_v1';

export function createInitialState(): AppProgressState {
  return {
    profile: {
      name: '',
      className: '',
    },
    roster: [],
    hasStarted: false,
    lastSection: 'warmup',
    sectionStatus: {
      warmup: 'not_started',
      ratio: 'not_started',
      proportional: 'not_started',
      thales: 'not_started',
      converse: 'not_started',
      applications: 'not_started',
      quiz: 'not_started',
      summary: 'not_started',
    },
    practiceCompleted: {},
    warmupPrediction: null,
    quizAttempt: null,
    quizDraftAnswers: {},
  };
}

export function loadState(): AppProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      profile: {
        ...base.profile,
        ...(parsed.profile ?? {}),
      },
      roster: Array.isArray(parsed.roster) ? parsed.roster : [],
      sectionStatus: {
        ...base.sectionStatus,
        ...(parsed.sectionStatus ?? {}),
      },
      practiceCompleted: parsed.practiceCompleted ?? {},
      quizDraftAnswers: parsed.quizDraftAnswers ?? {},
    };
  } catch {
    return createInitialState();
  }
}

export function saveState(state: AppProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function clearState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Computes overall progress percentage (0..100).
 * Rule: Student MUST complete learning sections AND submit the final quiz
 * to be recorded as 100% completed.
 */
export function computeProgressPercent(state: AppProgressState): number {
  const requiredSections: SectionId[] = [
    'warmup',
    'ratio',
    'proportional',
    'thales',
    'converse',
    'applications',
    'quiz',
  ];
  const completedCount = requiredSections.filter(
    (id) => state.sectionStatus[id] === 'completed'
  ).length;

  // If quiz is submitted AND all 6 learning sections are done, 100%
  if (completedCount === requiredSections.length && state.quizAttempt !== null) {
    return 100;
  }

  // Otherwise cap below 100% (max 95% if quiz not yet submitted)
  const rawPct = Math.round((completedCount / requiredSections.length) * 100);
  if (state.quizAttempt === null) {
    return Math.min(rawPct, 90);
  }
  return Math.min(rawPct, 99);
}

export function getNextSectionId(current: SectionId): SectionId | null {
  const idx = SECTIONS.findIndex((s) => s.id === current);
  if (idx === -1 || idx === SECTIONS.length - 1) return null;
  return SECTIONS[idx + 1].id;
}

export function getPrevSectionId(current: SectionId): SectionId | null {
  const idx = SECTIONS.findIndex((s) => s.id === current);
  if (idx <= 0) return null;
  return SECTIONS[idx - 1].id;
}
