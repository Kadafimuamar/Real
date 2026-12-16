// Presumptive 8th CPC pay. ESTIMATE ONLY: no 8th CPC fitment factor or pay matrix
// has been notified. Method copied from the 7th CPC (CCS (RP) Rules, 2016).

// 7th CPC levels: [level, entry pay, number of cells]
const LEVELS = [
  ['1', 18000, 40], ['2', 19900, 40], ['3', 21700, 40], ['4', 25500, 40], ['5', 29200, 40],
  ['6', 35400, 40], ['7', 44900, 40], ['8', 47600, 40], ['9', 53100, 40], ['10', 56100, 40],
  ['11', 67700, 39], ['12', 78800, 34], ['13', 123100, 20], ['13A', 131100, 18], ['14', 144200, 15],
  ['15', 182200, 8], ['16', 205400, 4], ['17', 225000, 1], ['18', 250000, 1],
];
export const levelNames = LEVELS.map(l => l[0]);

// Next cell: 3% increase, rounded to the nearest 100 (integer arithmetic).
const next = cell => Math.floor((cell * 103 + 5000) / 10000) * 100;

export function cells7(level) {
  const found = LEVELS.find(l => l[0] === String(level));
  if (!found) throw Error('Unknown pay level');
  const cells = [found[1]];
  while (cells.length < found[2]) cells.push(next(cells.at(-1)));
  return cells;
}

function decimal(value, name, min, max) {
  const text = typeof value === 'number' || typeof value === 'string' ? String(value).trim() : '';
  if (!/^\d+(\.\d{1,3})?$/.test(text) || Number(text) < min || Number(text) > max)
    throw Error(`${name} must be between ${min} and ${max}, with at most three decimals`);
  return Number(text);
}

// The 7th CPC factor was 2.57 when DA was 125%, a real rise of 2.57 / 2.25.
// This applies the same real rise to a given DA rate.
export function factorLike7thCPC(daPercent) {
  const da = decimal(daPercent, 'DA rate', 0, 200);
  return Math.round((100 + da) * 257 / 225) / 100;
}

export function estimate8({ level, basic, daPercent, factor }) {
  const cells = cells7(level);
  const pay = decimal(basic, 'Basic pay', 1, 250000);
  if (!cells.includes(pay)) throw Error('Basic pay is not a cell in this level');
  const da = decimal(daPercent, 'DA rate', 0, 200);
  const milli = Math.round(decimal(factor, 'Fitment factor', 1, 5) * 1000);

  const multiplied = Math.floor((pay * milli + 500) / 1000);
  const entry = Math.ceil(cells[0] * milli / 100000) * 100;
  let cell = entry;
  while (cell < multiplied) cell = next(cell);

  const presentTotal = Math.round(pay * (100 + da) / 100);
  return {
    factor: milli / 1000, multiplied, presumptiveEntry: entry, presumptiveBasic: cell, presentTotal,
    monthlyIncrease: cell - presentTotal,
    increasePercent: Math.round((cell - presentTotal) / presentTotal * 1000) / 10,
  };
}
