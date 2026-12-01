/**
 * game-turn.js – Turn / phase skeleton
 * S008 · Fight for Survival
 * Pure logic, no DOM.
 */

/** @typedef {'Event'|'Production'|'Action'|'Danger'|'Maintenance'} PhaseId */

export const PHASES = Object.freeze([
  'Event',
  'Production',
  'Action',
  'Danger',
  'Maintenance'
]);

/**
 * @typedef {{
 *   phaseIndex: number,
 *   phase: PhaseId,
 *   turnNumber: number,
 *   currentPlayer: number,
 *   playerCount: number,
 *   hooks: Record<PhaseId, Function[]>
 * }} TurnState
 */

/**
 * Create a fresh turn state.
 * @param {number} [playerCount=2]
 * @param {number} [startingPlayer=0]
 * @returns {TurnState}
 */
export function createTurn(playerCount = 2, startingPlayer = 0) {
  const pc = Math.max(1, playerCount | 0);
  const sp = Math.max(0, Math.min(pc - 1, startingPlayer | 0));
  return {
    phaseIndex: 0,
    phase: PHASES[0],
    turnNumber: 1,
    currentPlayer: sp,
    playerCount: pc,
    hooks: {
      Event: [],
      Production: [],
      Action: [],
      Danger: [],
      Maintenance: []
    }
  };
}

/**
 * Register a callback for a phase. Called when that phase is entered
 * (including the initial Event on create if you call advance later).
 * @param {TurnState} state
 * @param {PhaseId} phase
 * @param {(state: TurnState) => void} fn
 */
export function onPhase(state, phase, fn) {
  if (!state || !state.hooks) return;
  if (!PHASES.includes(phase)) return;
  if (typeof fn !== 'function') return;
  state.hooks[phase].push(fn);
}

/**
 * Advance to the next phase. After Maintenance, wraps to Event,
 * increments turnNumber and rotates currentPlayer.
 * Runs all hooks registered for the new phase.
 * @param {TurnState} state
 * @returns {PhaseId} the new phase
 */
export function advancePhase(state) {
  if (!state) return PHASES[0];

  let nextIndex = state.phaseIndex + 1;
  if (nextIndex >= PHASES.length) {
    nextIndex = 0;
    state.turnNumber += 1;
    state.currentPlayer = (state.currentPlayer + 1) % state.playerCount;
  }

  state.phaseIndex = nextIndex;
  state.phase = PHASES[nextIndex];

  const list = state.hooks[state.phase] || [];
  for (const fn of list) {
    try {
      fn(state);
    } catch (e) {
      // keep advancing; caller can log
    }
  }

  return state.phase;
}

/**
 * Jump to a specific phase (does not change turnNumber / currentPlayer).
 * Runs hooks for the target phase.
 * @param {TurnState} state
 * @param {PhaseId} phase
 * @returns {boolean}
 */
export function setPhase(state, phase) {
  if (!state || !PHASES.includes(phase)) return false;
  const idx = PHASES.indexOf(phase);
  state.phaseIndex = idx;
  state.phase = phase;
  const list = state.hooks[phase] || [];
  for (const fn of list) {
    try {
      fn(state);
    } catch (e) {
      /* ignore */
    }
  }
  return true;
}

/**
 * @param {TurnState} state
 * @returns {boolean}
 */
export function isActionPhase(state) {
  return !!state && state.phase === 'Action';
}

/**
 * Full cycle helper: advances until back to Event of next turn (or same if already Event after wrap).
 * Useful for tests. Returns number of phases advanced.
 * @param {TurnState} state
 * @param {number} [max=10]
 * @returns {number}
 */
export function advanceFullTurn(state, max = 10) {
  if (!state) return 0;
  const startTurn = state.turnNumber;
  let steps = 0;
  do {
    advancePhase(state);
    steps++;
  } while (state.turnNumber === startTurn && steps < max);
  return steps;
}
