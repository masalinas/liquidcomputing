import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatLightboxCounter,
  resolveLightboxCaption,
  wrapLightboxIndex,
} from '../src/lib/lightbox-core.ts';

test('wrapLightboxIndex navigates forward and backward with wrap-around', () => {
  assert.equal(wrapLightboxIndex(0, 1, 5), 1);
  assert.equal(wrapLightboxIndex(4, 1, 5), 0);
  assert.equal(wrapLightboxIndex(0, -1, 5), 4);
  assert.equal(wrapLightboxIndex(2, -1, 5), 1);
  assert.equal(wrapLightboxIndex(0, 1, 1), 0);
  assert.equal(wrapLightboxIndex(0, -1, 1), 0);
  assert.equal(wrapLightboxIndex(0, 1, 0), -1);
});

test('formatLightboxCounter returns 1-based counter only when total > 1', () => {
  assert.equal(formatLightboxCounter(0, 0), '');
  assert.equal(formatLightboxCounter(0, 1), '');
  assert.equal(formatLightboxCounter(0, 8), '1 / 8');
  assert.equal(formatLightboxCounter(2, 8), '3 / 8');
  assert.equal(formatLightboxCounter(7, 8), '8 / 8');
  assert.equal(formatLightboxCounter(-1, 8), '');
  assert.equal(formatLightboxCounter(8, 8), '');
});

test('resolveLightboxCaption trims text and falls back cleanly for mermaid diagrams', () => {
  assert.equal(resolveLightboxCaption('image', '  Store Portal UI  '), 'Store Portal UI');
  assert.equal(resolveLightboxCaption('image', '   '), '');
  assert.equal(resolveLightboxCaption('image', null), '');
  assert.equal(resolveLightboxCaption('mermaid', 'Sequence flow'), 'Sequence flow');
  assert.equal(resolveLightboxCaption('mermaid', ''), 'Diagram');
  assert.equal(resolveLightboxCaption('mermaid', undefined), 'Diagram');
});
