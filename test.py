"""End-to-end checks and documentation screenshots. All records are fictional."""
import csv
from datetime import date
from pathlib import Path
from tempfile import TemporaryDirectory

from openpyxl import Workbook
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "_site"


def workbook(path, formula=False):
    book = Workbook()
    sheet = book.active
    sheet.append(["Date", "Reference", "Debit", "Credit"])
    sheet.append([date(2026, 12, 2), "CH,07", None, "=2+3" if formula else 5000.25])
    book.save(path)


def check(page, tmp):
    errors, network = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda req: network.append(req.url) if req.url.startswith("http") else None)
    page.on("dialog", lambda dialog: dialog.accept())
    page.goto((ROOT / "index.html").as_uri())
    loc = page.locator
    loc("#demo").click()
    expect(loc("#summary")).to_have_text("2 suggested pairs")
    expect(loc("#difference")).to_have_text("−₹200.00")
    expect(loc("#pending")).to_have_text("7")
    expect(loc("#rows tr")).to_have_count(9)
    expect(loc(".badge.duplicate")).to_have_count(2)
    expect(loc(".badge.reversal")).to_have_count(2)
    expect(loc(".badge.unmatched")).to_have_count(3)
    OUT.mkdir(exist_ok=True)
    page.mouse.move(1, 1)
    page.screenshot(path=OUT / "desktop.png", full_page=True)
    loc('[data-key="reversal"]').click()
    expect(loc("#rows tr")).to_have_count(2)
    for width in [320, 375, 390, 768, 1024]:
        page.set_viewport_size({"width": width, "height": 840})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
        if width == 390:
            loc("#report").screenshot(path=OUT / "mobile.png")
    loc("#search").fill("ch117")
    with page.expect_download() as event:
        loc("#export").click()
    with open(event.value.path(), encoding="utf-8-sig", newline="") as f:
        report = list(csv.reader(f))
    assert len(report) == 3 and {r[5] for r in report[1:]} == {"In", "Out"}
    assert all(r[2] == "CH117" and r[6] == "3200.00" for r in report[1:])
    loc("#gap").select_option("0")
    expect(loc("#report")).to_be_hidden()
    loc("#clear").click()
    expect(loc("#books")).to_have_value("")
    expect(loc("#bank")).to_have_value("")
    loc("#compare").click()
    expect(loc("#error")).to_contain_text("Add entries")
    statement = tmp / "statement.xlsx"
    workbook(statement)
    ledger = tmp / "ledger.csv"
    ledger.write_text('Date,Reference,Debit,Credit\r\n01-12-2026,"CH,07","5,000.25",\r\n',
                      encoding="utf-8-sig")
    loc("#booksFile").set_input_files(ledger)
    expect(loc("#booksInfo")).to_contain_text("imported")
    loc("#bankFile").set_input_files(statement)
    expect(loc("#bankInfo")).to_contain_text("imported")
    loc("#compare").click()
    expect(loc("#summary")).to_have_text("1 suggested pair")
    expect(loc("#difference")).to_have_text("₹0.00")
    expect(loc("#rows")).to_contain_text("CH,07")
    original = loc("#bank").input_value()
    workbook(statement, formula=True)
    loc("#bankFile").set_input_files(statement)
    expect(loc("#error")).to_contain_text("formulas")
    expect(loc("#bank")).to_have_value(original)
    expect(loc("#report")).to_be_hidden()
    loc("#clear").click()
    loc("#books").fill("\n".join(f"1/2/2026,R{i},10," for i in range(51)))
    loc("#compare").click()
    expect(loc("#rows tr")).to_have_count(50)
    loc("#next").click()
    expect(loc("#rows tr")).to_have_count(1)
    loc("#search").fill("R20")
    expect(loc("#rows")).to_contain_text("R20")
    loc("#books").fill("31-02-2026,X,50,")
    expect(loc("#report")).to_be_hidden()
    loc("#compare").click()
    expect(loc("#error")).to_contain_text("Invalid calendar date")
    assert not errors, errors
    assert not network, "Unexpected network access"


if __name__ == "__main__":
    with sync_playwright() as playwright, TemporaryDirectory() as temp:
        browser = playwright.chromium.launch()
        try:
            check(browser.new_page(viewport={"width": 1250, "height": 980}), Path(temp))
        finally:
            browser.close()
    print("Fictional ledger, XLSX, export, responsive layout and privacy checks passed.")
