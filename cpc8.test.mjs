import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cells7, levelNames, factorLike7thCPC, estimate8 } from './cpc8.mjs';

const last = { 1: 56900, 2: 63200, 3: 69100, 4: 81100, 5: 92300, 6: 112400, 7: 142400, 8: 151100, 9: 167800, 10: 177500, 11: 208700, 12: 209200, 13: 215900, '13A': 216600, 14: 218200, 15: 224100, 16: 224400, 17: 225000, 18: 250000 };
for (const l of levelNames) test('7th CPC top cell, level ' + l, () => assert.equal(cells7(l).at(-1), last[l]));
test('level 6 opening cells', () => assert.deepEqual(cells7(6).slice(0, 8), [35400, 36500, 37600, 38700, 39900, 41100, 42300, 43600]));
test('7th CPC factor recovered at 125% DA', () => assert.equal(factorLike7thCPC(125), 2.57));
test('same real rise at 63% DA', () => assert.equal(factorLike7thCPC(63), 1.86));
test('worked estimate, level 6 entry', () => assert.deepEqual(estimate8({ level: 6, basic: 35400, daPercent: 63, factor: 1.86 }),
  { factor: 1.86, multiplied: 65844, presumptiveEntry: 65900, presumptiveBasic: 65900, presentTotal: 57702, monthlyIncrease: 8198, increasePercent: 14.2 }));
test('basic is a cell at or just above the multiplied figure', () => {
  for (const level of levelNames) for (const basic of cells7(level)) for (const factor of [1, 1.83, 1.86, 2.57, 3.833]) {
    const r = estimate8({ level, basic, daPercent: 63, factor });
    assert.ok(r.presumptiveBasic >= r.multiplied && r.presumptiveBasic <= r.multiplied * 1.04 + 100, `${level} ${basic} ${factor}`);
  }
});
test('pay outside level rejected', () => assert.throws(() => estimate8({ level: 6, basic: 35000, daPercent: 63, factor: 2 }), /not a cell/));
test('unknown level rejected', () => assert.throws(() => cells7(19), /Unknown/));
for (const bad of ['', 0.5, 6, 'x', null, true]) test('invalid factor rejected: ' + JSON.stringify(bad), () => assert.throws(() => estimate8({ level: 6, basic: 35400, daPercent: 63, factor: bad }), /Fitment/));
