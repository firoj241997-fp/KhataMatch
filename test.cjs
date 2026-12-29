const assert=require('node:assert/strict')
const code=require('fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
const els={}, document={getElementById(id){return els[id]??={value:'',replaceChildren(){this.rows=[]},insertRow(){let cells=[];this.rows.push(cells);return {insertCell(){let c={};cells.push(c);return c}}},click(){this.onclick()}}}}
const {el}=Function('document',code+';return {el}')(document)
el('demo').click()
assert.match(el('summary').textContent,/2 suggested pairs/)
assert.match(el('difference').textContent,/−₹200.00/)
const x='01-12-2026,X,1.10,',y='04-12-2026,X,,1.1'
for(const [a,b,n] of [[x,y,1],[x+'\n'+x,y,0],[x,y+'\n'+y,0],[x,x,0],[x,y.replace('04','05'),0],[x,y.replace('X','Y'),0],[x.replace('X',''),y.replace('X',''),0],[x.replaceAll(',','\t'),y,1],[x,y+'\n05-12-2026,X,1.10,',1]]){
 el('books').value=a;el('bank').value=b;el('compare').click()
 assert.equal(el('report').hidden,false)
 assert.equal(el('rows').rows.filter(r=>r[0].textContent==='Suggested').length,n)
 assert.equal(el('rows').rows.length+n,a.split('\n').length+b.split('\n').length)
}
for(const bad of ['31-02-2026,X,,1',x+'1','bad',x.replace('1.10','1.101')]){
 el('books').value=bad;el('compare').click();assert(el('error').textContent);assert(el('report').hidden)
}
el('clear').click();assert.equal(el('bank').value+el('books').value,'')
console.log('15 scenarios passed')
