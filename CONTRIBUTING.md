# Contributing to KhataMatch

An example with four fictional columns is often the quickest way to improve a match rule. Use English, Hindi or Marathi for a problem description if that makes the accounting context clearer.

## Report a problem

1. Search existing issues for the same behaviour. For a possible security problem, follow [SECURITY.md](SECURITY.md).
2. Reproduce with made-up references, dates and amounts. Never attach a real statement, ledger, bank name, customer screenshot, cheque image, or exported report.
3. Include the input format, side, date gap, expected row classification and actual result. For a layout issue, give the browser and screen width.

## Work locally

Fork the project, create a branch and open `index.html` in a recent browser. Keep runtime code self-contained so the saved HTML also works offline. The three script blocks contain accounting logic, XLSX import and UI code respectively.

Use Node.js 24 and Python 3.12 to reproduce the automated checks. In a virtual environment, run

```sh
node --test test.cjs
python -m pip install playwright==1.56.0 openpyxl==3.1.5
python -m playwright install chromium
python test.py
```

On Linux the Playwright installer may need `--with-deps`. The browser checks create synthetic screenshots in `_site/`. Do not commit generated screenshots, environments or local data.

## Send a focused change

- For a bug fix, add a test that fails on the previous behaviour. Explain how the new result should be interpreted by a bookkeeper.
- Preserve integer paise arithmetic, one-to-one matching and visibility of every source entry. Ambiguity should stay visible for review.
- For UI changes, check keyboard navigation, narrow screens and the downloaded CSV. Keep references as text and avoid network dependencies.
- Run the relevant tests and report their actual results. State which checks you could not run.

Pull requests run verification only. Deployment runs for relevant changes on main after the checks pass. The maintainer should confirm the public example and screenshots before tagging a release.
