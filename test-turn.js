/**
 * test-turn.js – unit tests for game-turn.js (S008)
 */

import {
  PHASES,
  createTurn,
  onPhase,
  advancePhase,
  setPhase,
  isActionPhase,
  advanceFullTurn
} from './game-turn.js';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error('FAIL:', msg);
  }
}

function run() {
  // PHASES order
  assert(PHASES.length === 5, '5 phases');
  assert(PHASES[0] === 'Event', 'first Event');
  assert(PHASES[1] === 'Production', 'Production');
  assert(PHASES[2] === 'Action', 'Action');
  assert(PHASES[3] === 'Danger', 'Danger');
  assert(PHASES[4] === 'Maintenance', 'Maintenance');

  // createTurn defaults
  const t0 = createTurn();
  assert(t0.phase === 'Event', 'starts Event');
  assert(t0.phaseIndex === 0, 'phaseIndex 0');
  assert(t0.turnNumber === 1, 'turn 1');
  assert(t0.currentPlayer === 0, 'player 0');
  assert(t0.playerCount === 2, '2 players');

  // custom players
  const t1 = createTurn(3, 2);
  assert(t1.playerCount === 3, '3 players');
  assert(t1.currentPlayer === 2, 'start player 2');

  // advance sequence
  const t = createTurn(2, 0);
  assert(advancePhase(t) === 'Production', '→ Production');
  assert(t.phase === 'Production' && t.phaseIndex === 1, 'index 1');
  assert(advancePhase(t) === 'Action', '→ Action');
  assert(isActionPhase(t) === true, 'isActionPhase');
  assert(advancePhase(t) === 'Danger', '→ Danger');
  assert(isActionPhase(t) === false, 'not Action');
  assert(advancePhase(t) === 'Maintenance', '→ Maintenance');
  assert(t.turnNumber === 1, 'still turn 1');
  assert(t.currentPlayer === 0, 'still player 0');

  // wrap
  assert(advancePhase(t) === 'Event', 'wrap → Event');
  assert(t.turnNumber === 2, 'turn 2');
  assert(t.currentPlayer === 1, 'player rotated to 1');

  // next wrap
  for (let i = 0; i < 5; i++) advancePhase(t);
  assert(t.turnNumber === 3, 'turn 3');
  assert(t.currentPlayer === 0, 'player back to 0');
  assert(t.phase === 'Event', 'Event again');

  // hooks
  const th = createTurn();
  const calls = [];
  onPhase(th, 'Production', (s) => calls.push('P' + s.turnNumber));
  onPhase(th, 'Action', (s) => calls.push('A' + s.turnNumber));
  onPhase(th, 'Event', (s) => calls.push('E' + s.turnNumber));

  advancePhase(th); // → Production
  advancePhase(th); // → Action
  advancePhase(th); // → Danger (no hook)
  advancePhase(th); // → Maintenance
  advancePhase(th); // → Event turn 2
  assert(calls.join(',') === 'P1,A1,E2', 'hooks order + turn');

  // setPhase
  const ts = createTurn();
  assert(setPhase(ts, 'Danger') === true, 'setPhase ok');
  assert(ts.phase === 'Danger' && ts.phaseIndex === 3, 'Danger set');
  assert(setPhase(ts, 'Nope') === false, 'invalid phase rejected');
  assert(ts.phase === 'Danger', 'unchanged on invalid');

  // advanceFullTurn
  const tf = createTurn();
  const steps = advanceFullTurn(tf);
  assert(steps === 5, 'full turn 5 steps');
  assert(tf.turnNumber === 2, 'now turn 2');
  assert(tf.phase === 'Event', 'back to Event');
  assert(tf.currentPlayer === 1, 'player rotated');

  // multiple hooks same phase
  const tm = createTurn();
  let n = 0;
  onPhase(tm, 'Event', () => { n += 1; });
  onPhase(tm, 'Event', () => { n += 10; });
  setPhase(tm, 'Event'); // already Event, but setPhase runs hooks
  assert(n === 11, 'multiple hooks fire');

  console.log(`test-turn: ${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

run();
