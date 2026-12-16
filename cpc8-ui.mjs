import { cells7, levelNames, factorLike7thCPC, estimate8 } from './cpc8.mjs';
const $ = id => document.getElementById(id);
const inr = n => (n < 0 ? '-' : '') + '₹' + new Intl.NumberFormat('en-IN').format(Math.abs(n));

function row(table, values, tag = 'td') {
  const tr = document.createElement('tr');
  for (const v of values) { const c = document.createElement(tag); c.textContent = v; if (tag === 'th') c.scope = 'col'; tr.append(c); }
  table.append(tr);
}
function fillBasic() { $('basic').replaceChildren(...cells7($('level').value).map(c => new Option(inr(c), c))); }
function show() {
  const out = $('result');
  out.replaceChildren();
  try {
    const da = $('da').value;
    const list = [['Same real rise as 7th CPC', factorLike7thCPC(da)], ['Brokerage estimate', 1.83], ['Staff side demand', 3.833]];
    if ($('own').value.trim()) list.unshift(['Your own factor', $('own').value]);
    const results = list.map(([name, factor]) => [name, estimate8({ level: $('level').value, basic: $('basic').value, daPercent: da, factor })]);
    const p = document.createElement('p');
    p.textContent = `Present basic plus DA: ${inr(results[0][1].presentTotal)} a month`;
    const table = document.createElement('table');
    row(table, ['Assumption', 'Factor', 'Presumptive basic', 'Change'], 'th');
    for (const [name, r] of results) row(table, [name, r.factor, inr(r.presumptiveBasic), `${inr(r.monthlyIncrease)} (${r.increasePercent}%)`]);
    out.append(p, table);
  } catch (err) { out.textContent = err.message; }
}
$('level').replaceChildren(...levelNames.map(l => new Option('Level ' + l, l)));
$('level').value = '6';
fillBasic(); show();
$('level').addEventListener('change', () => { fillBasic(); show(); });
for (const id of ['basic', 'da', 'own']) $(id).addEventListener('input', show);
$('form').addEventListener('submit', e => e.preventDefault());
