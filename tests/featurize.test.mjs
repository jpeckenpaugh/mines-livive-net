import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATURES, encode } from '../src/featurize.js';

test('FEATURES dimensions are 8x8x8', () => {
  assert.deepEqual(FEATURES, { H: 8, W: 8, C: 8 });
});

test('encode produces Float32Array of length C*H*W (512)', () => {
  const hidden = new Uint8Array(64).fill(1);
  const revealed = new Uint8Array(64);
  const flagged = new Uint8Array(64);
  const counts = new Int8Array(64);

  hidden[0] = 0;
  revealed[0] = 1;
  counts[0] = 2;

  hidden[1] = 0;
  flagged[1] = 1;

  const out = encode({ hidden, revealed, flagged, counts });
  assert.ok(out instanceof Float32Array);
  assert.equal(out.length, 8 * 8 * 8);
  // Channel 0 (hidden): cell 0 is revealed (0), cell 1 is flagged (0), cell 2 is hidden (1)
  assert.equal(out[0], 0);
  assert.equal(out[1], 0);
  assert.equal(out[2], 1);
});
