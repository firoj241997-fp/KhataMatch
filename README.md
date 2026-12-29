# Khata Match
Offline INR bank reconciliation assistant. Open index.html in a modern browser and choose Load example. The example pairs two transactions and leaves an ₹800 outgoing cheque and ₹600 bank fee for review. The net movement difference is −₹200.

Paste tab-separated columns from Excel or simple unquoted comma-separated rows without headers. Use one account, one currency and one period. Required order is DD-MM-YYYY, reference, debit, credit. No thousands separators. Use a common reference on both sides. References are case-sensitive and trimmed.

Each suggested pair has a unique reference and signed amount combination on each side, within the selected calendar-day gap. Duplicate keys and missing references require review. Opposite-sign reversals stay separate. Verify against originals before posting. No balance verification, split matching, direct Tally import or accounting entries.

## Development
Run node test.cjs for the logic tests with a simulated document. For optional browser tests install Python Playwright and Chromium via python -m playwright install chromium, then run python test.py.
Report bugs with fictional entries only. Never submit customer data, statements or screenshots containing account information. Include the expected result and a regression test with matching changes.
