# KhataMatch

**Compare an INR bank ledger with its statement in a browser.** KhataMatch suggests one-to-one matches and keeps ambiguous entries visible. You can review a returned cheque, find repeated references and download just the exceptions without sending the records to a server.

[Open the live demo](https://firoj241997-fp.github.io/KhataMatch/) · [Download a release](https://github.com/firoj241997-fp/KhataMatch/releases) · [Automated checks](https://github.com/firoj241997-fp/KhataMatch/actions/workflows/checks.yml) · [MIT license](LICENSE)

## Try it with fictional records

Select **Load example**. At the default three-day gap, two pairs are suggested and seven entries need review. Net movement in the books is ₹3,449.50 and at the bank is ₹3,649.50. The difference of −₹200.00 comes from an ₹800 outgoing cheque in the books and a ₹600 bank fee on the statement. Other exceptions net to zero and still need investigation.

Select **Possible reversal** to see both ₹3,200 movements for CH117. Their amounts cancel, but both records stay visible. Select **Download CSV** to export those two rows.

<a href="https://firoj241997-fp.github.io/KhataMatch/desktop.png"><img src="https://firoj241997-fp.github.io/KhataMatch/desktop.png" width="68%" alt="Desktop view of the fictional ledger and statement with the comparison report"></a>
<a href="https://firoj241997-fp.github.io/KhataMatch/mobile.png"><img src="https://firoj241997-fp.github.io/KhataMatch/mobile.png" width="27%" alt="Mobile report filtered to the two possible reversal movements"></a>

These screenshots come from the Chromium test run. Click either image for its full size.

## Install and run offline

1. Download **Source code (zip)** from a [release](https://github.com/firoj241997-fp/KhataMatch/releases). Extract it into a private folder.
2. Open `index.html` in a recent Chrome, Edge, Firefox or Safari browser. All app code is inside the file. You can disconnect before opening it.
3. Try the example, then choose **Clear**. Keep original bank exports separate. A downloaded copy stays at its original version until you replace it.

The app requires no account, package installation, bank login or server. The hosted demo fetches the page from GitHub Pages. Use an offline copy on a trusted device for sensitive records.

## Prepare your data

Use one bank account, currency and period. Export a copy of your **bank ledger** and the corresponding **bank statement** separately. Remove totals, opening balances, trailing notes and extra columns. Use reference numbers you can identify on both sides.

| Source | Debit | Credit |
| --- | --- | --- |
| Bank ledger in your books | Money in | Money out |
| Bank statement | Money out | Money in |

For a receipt, the ledger might have

```csv
Date,Reference,Debit,Credit
01-12-2026,CH101,5000,
```

The statement might show the same receipt two days later

```csv
Date,Reference,Debit,Credit
03-12-2026,CH101,,5000
```

- Paste four columns from a spreadsheet, or import UTF-8 CSV, TSV or a single-sheet Excel `.xlsx`. Use plain values in A–D. Legacy `.xls`, encrypted workbooks, formulas, merged cells and multi-sheet files are unsupported. Convert to a values-only sheet or CSV first.
- Use the four headings above to reorder columns. Without headings, keep the exact order shown. Format references as text before export to retain leading zeros. Use DD-MM-YYYY or YYYY-MM-DD dates, or whole Excel date serials in a workbook.
- Enter one positive amount per row, up to two decimal places. Quote comma-containing fields in CSV, for example `"1,25,000.00"`. Store references on a single line with at most 150 characters.
- Limits per side are 5,000 entries and 4 MiB per file. Expanded workbook contents must stay within 12 MiB. Split larger files by the same period on both sides and check boundary dates manually.

## Review results

Choose **Import ledger** and **Import statement**, set the maximum date gap, then **Compare entries**. Editing either input or the gap clears stale results. Use the status buttons and reference search to narrow the report.

| Status | Meaning | What to check |
| --- | --- | --- |
| Suggested | One entry on each side has the same trimmed, case-sensitive reference, direction and amount within the inclusive date window. | Verify both dates and the original transaction. |
| Unmatched | A reference is missing, a counterpart is absent or ambiguous, or the date gap is too large. | Check fees, timing, spelling and one-to-many settlements. |
| Duplicate | One source repeats a non-empty reference and signed amount within the imported period. | Confirm whether separate transactions legitimately share a key. |
| Possible reversal | One source has both an inflow and an outflow of the same amount with the same reference. | Check bank return advice. A refund can also produce this pattern. |

Repeated keys take precedence over reversals. A note flags overlaps. Neither case is paired automatically. The date gap limits pairing, while duplicate and reversal checks use the entire period. Arithmetic uses integer paise. The totals cover every input transaction, even when a filter is active.

**Download CSV** exports all filtered rows across pages, including reasons and source record numbers. Clear search and select **All** for a complete report. Keep downloads private and import reference columns as text. A zero movement difference alone cannot establish agreement. KhataMatch does not verify opening or closing balances, post accounting entries, connect to Tally or perform split matching.

## Development

Run `node --test test.cjs` for accounting rules. [CONTRIBUTING.md](CONTRIBUTING.md) explains browser tests, fixtures and how to propose changes. The [workflow](.github/workflows/checks.yml) checks pull requests and publishes verified application changes from main.

Read the [security policy](SECURITY.md) before reporting a problem. Use only invented examples in issues and pull requests. See [CHANGELOG.md](CHANGELOG.md) for release history.
