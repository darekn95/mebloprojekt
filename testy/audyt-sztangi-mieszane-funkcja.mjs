import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../szafki.jsx', import.meta.url), 'utf8');
const body = src.slice(src.indexOf('const RZAZ_UCHWYTU ='),src.indexOf('const scalOkucia ='));
const F = new Function('fmt',body+';return grupujProfileUchwytow')(String);
const lengths=[760,760,680,580,580,560,520,520];
const pack=(lengths,stock=2500)=>F(lengths.map(L=>({name:'Profil',model:'profilDocinany',profilSztanga:stock,profilCiecia:[L],specSzt:stock+' mm',qty:1})))[0];
const [a,b]=[pack(lengths),pack([...lengths].reverse())];
const h=a;
assert.equal(a.qty,b.qty);assert.equal(a.spec,b.spec);
const bars=h.spec.split('Cięcie: ')[1].replace(/ mm$/,'').split('; ').map(s=>s.split(' + ').map(Number));
assert.deepEqual(bars.flat().sort((x,y)=>x-y),[...lengths].sort((x,y)=>x-y));
assert.ok(bars.every(bar=>bar.reduce((sum,L)=>sum+L,0)+(bar.length-1)*3<=2500));
assert.equal(pack([1249,1249]).qty,2);
assert.equal(pack([1248,1249]).qty,1);
assert.equal(pack([2500]).qty,1);

assert.equal(h.qty,2,JSON.stringify(h));
console.log('  OK   Dwie sztangi wystarczają na osiem odcinków z rzazem 3 mm.');
