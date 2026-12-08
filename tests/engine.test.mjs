import test from 'node:test';
import assert from 'node:assert/strict';
import {
  H,
  W,
  SIZE,
  MINES,
  STATUS,
  mulberry32,
  neighbors,
  placeMines,
  createGame,
} from '../src/engine.js';

test('board constants match 8x8 / 10-mine spec', () => {
  assert.equal(H, 8);
  assert.equal(W, 8);
  assert.equal(SIZE, 64);
  assert.equal(MINES, 10);
});

test('mulberry32 is deterministic for a given seed', () => {
  const a = mulberry32(12345);
  const b = mulberry32(12345);
  for (let i = 0; i < 20; i++) {
    assert.equal(a(), b());
  }
});

test('neighbors returns 3 for corner, 5 for edge, 8 for interior', () => {
  assert.equal(neighbors(0).length, 3);
  assert.equal(neighbors(3).length, 5);
  assert.equal(neighbors(27).length, 8);
});

test('placeMines places 10 distinct mines excluding first cell and its neighbors', () => {
  const first = 27;
  const forbidden = new Set([first, ...neighbors(first)]);
  const mines = placeMines(mulberry32(42), first);
  assert.equal(mines.size, MINES);
  for (const m of mines) {
    assert.equal(forbidden.has(m), false);
    assert.ok(m >= 0 && m < SIZE);
  }
});

test('createGame enforces first-click safety and deterministic replay', () => {
  const g1 = createGame(999);
  const g2 = createGame(999);
  assert.equal(g1.status, STATUS.READY);

  g1.reveal(0);
  g2.reveal(0);

  assert.equal(g1.counts[0], 0);
  assert.deepEqual(g1.revealed, g2.revealed);
  assert.deepEqual(g1.counts, g2.counts);
});
