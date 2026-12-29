// Run the exact parser and reconciliation code shipped in index.html.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const test = require('node:test');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const blocks = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g), m => m[1]);
const {parse, reconcile, sum, money, reportCSV, excelDate, delimited, paise} =
  Function(blocks.slice(0, 2).join('\n') +
    '\nreturn {parse, reconcile, sum, money, reportCSV, excelDate, delimited, paise}')();

const a = '01-12-2026,X,1.10,', b = '04-12-2026,X,,1.1';
function compare(x, y, gap = 3) {
  const left = parse(x, 'Books'), right = parse(y, 'Bank');
  const rows = reconcile(left, right, gap);
  for (const [side, list] of [['books', left], ['bank', right]]) {
    const returned = rows.map(r => r[side]).filter(Boolean);
    assert.equal(returned.length, list.length);
    assert.deepEqual(new Set(returned), new Set(list));
  }
  return rows;
}
const pairs = [
  ['inclusive date gap', a, b, 1],
  ['duplicate books', a+'\n'+a, b, 0],
  ['duplicate statement', a, b+'\n'+b, 0],
  ['opposite movements across sources', a, a, 0],
  ['outside date gap', a, b.replace('04','05'), 0],
  ['different reference', a, b.replace('X','Y'), 0],
  ['case sensitive', a, b.replace('X','x'), 0],
  ['missing references', a.replace('X',''), b.replace('X',''), 0],
  ['TSV paste', a.replaceAll(',','\t'), b, 1],
  ['bank reversal blocks auto-pair', a, b+'\n05-12-2026,X,1.10,', 0],
  ['ledger reversal blocks auto-pair', a+'\n'+b, b, 0],
  ['one-sided bank', '', b, 0],
  ['zero date gap', a, b, 0, 0],
  ['same day', a, b.replace('04','01'), 1, 0]
];
for (const [name, x, y, n, gap] of pairs) {
  test(name, () => assert.equal(compare(x, y, gap).filter(r => r.status==='matched').length, n));
}
test('repeated amounts stay visible and ambiguous counterparts stay unmatched', () => {
  const rows = compare(a+'\n'+a, b);
  assert.deepEqual(rows.map(r=>r.status), ['duplicate','duplicate','unmatched']);
});
test('return candidates account for both movements', () => {
  const rows = compare(a, b+'\n05-12-2026,X,1.10,');
  assert.deepEqual(rows.map(r=>r.status), ['unmatched','reversal','reversal']);
});
test('quoted values, reordered headings, escaped quotes, rupees and BOM', () => {
  const [r]=parse('\uFEFFReference,Date,Credit,Debit\r\n"X,""A""",2024-02-29,,"₹1,23,456.70"\r\n','Books');
  assert.equal(r.ref,'X,"A"');assert.equal(r.amount,12345670n);
  assert.equal(r.date,'29-02-2024');assert.equal(r.line,2);
});
test('exact paise and signed net', () => {
  assert.equal(paise('0.1')+paise('0.20'),30n);
  assert.equal(money(sum(parse('1/1/2026,T,,123456.7','Books'))),'−₹1,23,456.70');
  assert.equal(paise('999999999999999.99'),99999999999999999n);
});
test('CSV quotes and spreadsheet formula neutralisation', () => {
  for (const prefix of ['=','+','-','@']) {
    const csv=reportCSV(compare(a.replace('X',prefix+'X'),''));
    assert.equal(delimited(csv.split('\r\n')[1].split(',').slice(0,3).join(','))[0][2],"'"+prefix+'X');
  }
  const csv=reportCSV(compare(a.replace('X','"A,B"'), ''));
  assert.match(csv,/"A,B"/);
});
test('Excel calendar systems and invalid phantom leap day', () => {
  assert.equal(excelDate(25569,false),'1970-01-01');
  assert.equal(excelDate(24107,true),'1970-01-01');
  assert.throws(()=>excelDate(60,false));
});
for (const [i, input] of ['31-02-2026,X,,1',a+'1','bad',a.replace('1.10','1.101'),
  a.replace('1.10','-1'),a.replace('1.10','0'),a.replace('X','"X'),a+',',
  a.replace('1.10','"1,23"'),'29-02-2025,A,1,'].entries()) {
  test('reject malformed entry '+(i+1),()=>assert.throws(()=>parse(input,'Books'),/Books/));
}
test('enforce entry limit',()=>assert.throws(()=>parse((a+'\n').repeat(5001),'Books')));
