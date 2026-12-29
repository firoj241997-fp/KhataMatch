from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page(viewport={'width':375,'height':820})
    page.goto(Path(__file__).with_name('index.html').resolve().as_uri())
    page.click('#demo')
    assert '2 suggested pairs' in page.inner_text('#summary')
    assert '−₹200.00' in page.inner_text('#difference')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    x='01-12-2026,X,1.10,'
    y='04-12-2026,X,,1.1'
    cases=[(x,y,1),(x+'\n'+x,y,0),(x,y+'\n'+y,0),(x,x,0),
           (x,y.replace('04','05'),0),(x,y.replace('X','Y'),0),
           (x.replace('X',''),y.replace('X',''),0),(x.replace(',','\t'),y,1),
           (x,y+'\n05-12-2026,X,1.10,',1)]
    for a,b,n in cases:
        page.fill('#books',a)
        page.fill('#bank',b)
        page.click('#compare')
        assert page.is_visible('#report') and page.locator('tr.ok').count()==n
        assert page.locator('#rows tr').count()+n==2+a.count('\n')+b.count('\n')
    for bad in ['31-02-2026,X,,1',x+'1','bad',x.replace('1.10','1.101')]:
        page.fill('#books',bad)
        page.click('#compare')
        assert page.inner_text('#error') and page.is_hidden('#report')
    page.click('#clear')
    assert not page.input_value('#books') and not page.input_value('#bank')
    browser.close()
    print('All checks passed')
