# Calculation methodology

- Increment: find the exact current pay in a strictly increasing supplied pay matrix, then return the next cell. Reject missing and final cells.
- Allowance: minimum of basic pay multiplied by the supplied percentage and the supplied ceiling.
- Budget: grant minus expenditure; utilisation is expenditure divided by grant times 100 (undefined when grant is zero).
- Weighted bid: sum of each price times its percentage weight divided by 100; weights must sum to 100.

Illustrative inputs are not statutory defaults. Monetary outputs are displayed to two decimal places; verify official rounding conventions and applicable rules separately. See https://doe.gov.in/ and https://dopt.gov.in/ for official source material. These are arithmetic utilities, not verified implementations of particular orders.

## Pay fixation on promotion
Basis: Rule 13 of the CCS (RP) Rules, 2016, FR 22(I)(a)(1), and DoPT OM No. 13/02/2017-Estt.(Pay-I) dated 27.07.2017.

- From date of promotion: add one increment in the lower level, then take the equal cell in the higher level, or the next higher cell if none is equal.
- From date of next increment: until that date, take the next higher cell above current pay. On that date, add two increments in the lower level, then place as above.
- Open question: if the higher level has a cell equal to current pay, the interim step takes the cell above it and flags the case for checking.
- Not covered: eligibility, time limits, date of next increment, stepping up and special cases.

## Presumptive 8th CPC pay
Estimate only: no 8th CPC fitment factor or pay matrix had been announced as of December 2026.

- 7th CPC cells are generated from each level's entry pay by adding 3% and rounding to the nearest 100. Tests compare the top cell of all 19 levels.
- Presumptive entry pay is present entry pay times the factor, rounded up to the next 100. Later cells follow the same 3% rule.
- Present basic times the factor, rounded to the nearest rupee, is placed at the equal or next higher cell.
- "Same real rise as 7th CPC" is (100 + DA) x 2.57 / 225, rounded to two decimals.
- DA is assumed to restart at zero. Allowances, deductions and arrears are excluded.
