// Pay fixation on promotion: arithmetic only, on user-supplied pay cells.
// Basis: Rule 13, CCS (RP) Rules 2016; FR 22(I)(a)(1);
// DoPT OM No. 13/02/2017-Estt.(Pay-I) dated 27.07.2017.

function rupees(value, name) {
  const text = typeof value === 'number' || typeof value === 'string' ? String(value).trim() : '';
  if (!/^[1-9]\d{0,8}$/.test(text)) throw Error(name + ' must be a positive whole-rupee amount');
  return Number(text);
}

function level(cells, name) {
  if (!Array.isArray(cells) || !cells.length) throw Error(name + ' needs at least one pay cell');
  const list = cells.map(v => rupees(v, name + ' cell'));
  if (list.some((v, i) => i && v <= list[i - 1])) throw Error(name + ' cells must be strictly increasing');
  return list;
}

function firstCell(cells, matches) {
  const cell = cells.find(matches);
  if (cell === undefined) throw Error('No suitable cell in the supplied higher level');
  return cell;
}

export function promotionPay({ lowerCells, higherCells, currentPay }) {
  const lower = level(lowerCells, 'Lower level');
  const higher = level(higherCells, 'Higher level');
  const pay = rupees(currentPay, 'Current pay');
  const at = lower.indexOf(pay);
  if (at < 0) throw Error('Current pay is not a cell in the supplied lower level');
  if (at + 1 >= lower.length) throw Error('No next cell in the supplied lower level');

  const oneIncrement = lower[at + 1];
  const fromPromotion = { notional: oneIncrement, pay: firstCell(higher, c => c >= oneIncrement) };

  // The second lower-level increment may be unavailable; report it, do not guess.
  const twoIncrements = lower[at + 2];
  const fromNextIncrement = twoIncrements === undefined ? null : {
    interimPay: firstCell(higher, c => c > pay),
    // The OM says "next higher cell"; an equal cell needs a human decision.
    interimEqualCellExists: higher.includes(pay),
    notional: twoIncrements,
    pay: firstCell(higher, c => c >= twoIncrements),
  };
  return { currentPay: pay, fromPromotion, fromNextIncrement };
}
