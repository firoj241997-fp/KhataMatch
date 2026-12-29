# Security and financial privacy

## Report privately

For a suspected security issue, use **Security → Report a vulnerability** on the KhataMatch repository if available. If it is unavailable, open a GitHub issue titled **Private contact requested** with no technical details or personal information. Wait for the maintainer to arrange a private channel before sharing details. Do not post an exploit or a statement publicly.

Include the version or commit, browser, impact and a minimal reproduction using entirely fictional records. Remove workbook metadata and screenshots that could identify a person. Never send credentials, bank exports, tax identifiers, cheque images or account numbers, even in a private report.

## Supported versions

The latest published release is the supported version. Use the [releases page](https://github.com/firoj241997-fp/KhataMatch/releases) to check for updates. A downloaded copy does not update itself.

## Data boundaries

- The app processes input in the browser. It has no sign-in, analytics, bank connection or backend. The hosted page still requires an ordinary request to GitHub Pages. For sensitive work, use the downloaded HTML offline on a trusted device.
- Browser extensions, clipboard history, device backups and shared folders can expose financial data. Clear the workspace and manage downloaded reports separately.
- Use trusted, values-only spreadsheets. The importer limits file and expanded sizes and rejects formulas and merged cells. It is a restricted reader for one worksheet.
- Reports are plain CSV. Formula-like references receive a leading apostrophe. Import the reference column as text, verify leading zeros and avoid enabling active content.
- Recheck every exception and suggested pair against source records. The app cannot post entries, certify balances or confirm a bounced cheque.
