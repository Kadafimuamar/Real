import { test } from 'node:test';
import assert from 'node:assert/strict';
import { promotionPay } from './pay.mjs';

const L4 = [25500, 26300, 27100, 27900, 28700, 29600, 30500, 31400];
const L5 = [29200, 30100, 31000, 31900, 32900];
const L6 = [44900, 46200, 47600, 49000];
const L7 = [44900, 46200, 47600, 49000];
const run = (lowerCells, higherCells, currentPay) => promotionPay({ lowerCells, higherCells, currentPay });

test('promotion-date option moves to next higher cell', () => assert.deepEqual(run(L4, L5, 28700).fromPromotion, { notional: 29600, pay: 30100 }));
test('next-increment option: interim and refixed pay', () => assert.deepEqual(run(L4, L5, 28700).fromNextIncrement, { interimPay: 29200, interimEqualCellExists: false, notional: 30500, pay: 31000 }));
test('equal cell is used after notional increment', () => assert.equal(run(L6, L7, 44900).fromPromotion.pay, 46200));
test('equal interim cell is flagged', () => { const r = run(L6, L7, 44900).fromNextIncrement; assert.equal(r.interimPay, 46200); assert.equal(r.interimEqualCellExists, true); assert.equal(r.pay, 47600); });
test('low pay goes to first cell of higher level', () => assert.equal(run(L4, L5, 25500).fromPromotion.pay, 29200));
test('missing second increment gives null option', () => assert.equal(run(L6, [44900, 49000, 50500], 47600).fromNextIncrement, null));
test('string input accepted', () => assert.equal(run(L4.map(String), L5.map(String), ' 28700 ').fromPromotion.pay, 30100));
test('top of lower level rejected', () => assert.throws(() => run(L6, L7, 49000), /No next cell/));
test('pay outside lower level rejected', () => assert.throws(() => run(L4, L5, 28800), /not a cell/));
test('higher level too short rejected', () => assert.throws(() => run(L4, [29200], 28700), /No suitable cell/));
test('unordered cells rejected', () => assert.throws(() => run([2, 1], L5, 2), /strictly increasing/));
test('empty level rejected', () => assert.throws(() => run([], L5, 1), /at least one/));
for (const bad of ['', '28,700', 28700.5, -1, 0, true, null]) test('invalid pay rejected: ' + JSON.stringify(bad), () => assert.throws(() => run(L4, L5, bad), /whole-rupee/));
