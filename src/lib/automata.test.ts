import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GRAMMARS,
  checkMembership,
  checkNonCflLanguage,
  computeTreeLayout,
  generateDerivationSteps,
} from './grammar';
import { simulatePDA } from './pda';

test('leftmost and rightmost derivations yield same target terminal string', () => {
  for (const id of ['anbn', 'palindrome', 'balanced', 'arithmetic'] as const) {
    const left = generateDerivationSteps(id, 'leftmost');
    const right = generateDerivationSteps(id, 'rightmost');
    const target = GRAMMARS[id].targetString.replace(/\s+/g, '');

    const leftFinal = left[left.length - 1].sententialTokens.join('');
    const rightFinal = right[right.length - 1].sententialTokens.join('');

    assert.equal(leftFinal, target);
    assert.equal(rightFinal, target);
    assert.equal(left[0].sententialTokens.length, 1);
  }
});

test('balanced and arithmetic grammars produce distinct step order for leftmost vs rightmost', () => {
  const balLeft = generateDerivationSteps('balanced', 'leftmost').map((s) => s.expandedNodeId);
  const balRight = generateDerivationSteps('balanced', 'rightmost').map((s) => s.expandedNodeId);
  assert.notDeepEqual(balLeft, balRight);

  const arithLeft = generateDerivationSteps('arithmetic', 'leftmost').map((s) => s.expandedNodeId);
  const arithRight = generateDerivationSteps('arithmetic', 'rightmost').map((s) => s.expandedNodeId);
  assert.notDeepEqual(arithLeft, arithRight);
});

test('tree layout computes coordinates for every node', () => {
  const layout = computeTreeLayout(GRAMMARS.arithmetic.tree);
  assert.ok(layout.nodes.length >= 10);
  assert.equal(layout.edges.length, layout.nodes.length - 1);
});

test('membership checkers accept valid strings with Anggota CFL label and reject invalid ones', () => {
  const anbnValid = checkMembership('anbn', 'aaabbb');
  assert.equal(anbnValid.accepted, true);
  assert.equal(anbnValid.reason, 'Anggota CFL');
  assert.equal(checkMembership('anbn', '').accepted, false);
  assert.equal(checkMembership('anbn', 'aab').accepted, false);
  assert.equal(checkMembership('anbn', 'abab').accepted, false);

  assert.equal(checkMembership('palindrome', 'ababa').accepted, true);
  assert.equal(checkMembership('palindrome', 'abba').accepted, true);
  assert.equal(checkMembership('palindrome', '').accepted, true);
  assert.equal(checkMembership('palindrome', 'ab').accepted, false);

  assert.equal(checkMembership('balanced', '(()())').accepted, true);
  assert.equal(checkMembership('balanced', '()()').accepted, true);
  assert.equal(checkMembership('balanced', '(()').accepted, false);
  assert.equal(checkMembership('balanced', ')(').accepted, false);

  const arithValid = checkMembership('arithmetic', 'id + id * id');
  assert.equal(arithValid.accepted, true);
  assert.equal(arithValid.reason, 'Anggota CFL');
  assert.equal(checkMembership('arithmetic', '(id + id) * id').accepted, true);
  assert.equal(checkMembership('arithmetic', 'id + * id').accepted, false);
  assert.equal(checkMembership('arithmetic', '(id + id').accepted, false);
});

test('Non-CFL pattern checkers validate {a^n b^n c^n} and {ww}', () => {
  assert.equal(checkNonCflLanguage('anbncn', 'aabbcc').accepted, true);
  assert.equal(checkNonCflLanguage('anbncn', 'aabbc').accepted, false);
  assert.equal(checkNonCflLanguage('anbncn', '').accepted, false);

  assert.equal(checkNonCflLanguage('ww', 'abab').accepted, true);
  assert.equal(checkNonCflLanguage('ww', 'aabbaabb').accepted, true);
  assert.equal(checkNonCflLanguage('ww', 'abba').accepted, false);
});

test('PDA simulator for a^n b^n handles accept and reject presets accurately', () => {
  const aabb = simulatePDA('anbn', 'aabb');
  assert.equal(aabb[aabb.length - 1].status, 'accepted');

  const aaabbb = simulatePDA('anbn', 'aaabbb');
  assert.equal(aaabbb[aaabbb.length - 1].status, 'accepted');

  const aab = simulatePDA('anbn', 'aab');
  assert.equal(aab[aab.length - 1].status, 'rejected');

  const abb = simulatePDA('anbn', 'abb');
  assert.equal(abb[abb.length - 1].status, 'rejected');

  const empty = simulatePDA('anbn', '');
  assert.equal(empty[empty.length - 1].status, 'rejected');
});

test('PDA simulator for balanced parentheses handles accept and reject presets accurately', () => {
  const valid1 = simulatePDA('balanced', '(())()');
  assert.equal(valid1[valid1.length - 1].status, 'accepted');

  const valid2 = simulatePDA('balanced', '((()))');
  assert.equal(valid2[valid2.length - 1].status, 'accepted');

  const invalid1 = simulatePDA('balanced', '(()');
  assert.equal(invalid1[invalid1.length - 1].status, 'rejected');

  const invalid2 = simulatePDA('balanced', '())(');
  assert.equal(invalid2[invalid2.length - 1].status, 'rejected');
});
