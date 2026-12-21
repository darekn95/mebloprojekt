import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT||'./pw.mjs');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
try {
 {
 const mode=process.env.STD?'standalone':'artifact';
 const ctx=await b.newContext({viewport:{width:1600,height:1100}});
 const p=await ctx.newPage();p.setDefaultTimeout(10000);
 await p.addInitScript(()=>{localStorage.setItem('mp-tryb','techniczny');window.__mpBezZwijania=true;if(localStorage.getItem('szafki:projekt'))return;localStorage.setItem('szafki:projekt',JSON.stringify({name:'Pusty Plan',active:0,rooms:[{id:'p1',name:'Pokój'}],runs:[],items:[{roomId:'p1',cab:{name:'Szafka',W:600,H:720,D:550}}]}));});
 await p.goto(url);
 await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const dlg=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 const image=dlg.locator('[data-el="plan-podklad-obraz"]'), svg=dlg.locator('[data-el="plan-2d"]');
 const base64=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=640;c.height=380;const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,640,380);g.strokeStyle='black';g.lineWidth=4;g.strokeRect(64,76,512,228);return c.toDataURL('image/png').split(',')[1]});
 await dlg.locator('[data-el=plan-podklad-plik]').setInputFiles({mimeType:'image/png',name:'salon.png',buffer:Buffer.from(base64,'base64')});await image.waitFor();
 const points=()=>image.evaluate(img=>{const m=img.getScreenCTM(),im=img.transform.baseVal.consolidate().matrix,w=+img.getAttribute('width'),h=+img.getAttribute('height');return [[.1,.2],[.9,.2]].map(([x,y])=>{const pt=new DOMPoint(w*x,h*y);return {svgX:pt.matrixTransform(im).x,svgY:pt.matrixTransform(im).y,X:pt.matrixTransform(m).x,Y:pt.matrixTransform(m).y}})});
 await dlg.getByRole('button',{name:'Ustaw skalę',exact:true}).click();
 await svg.scrollIntoViewIfNeeded();
 const pre=await points();
 for(const pt of pre)await p.mouse.click(pt.X,pt.Y);
 await dlg.getByLabel('Odległość między punktami zdjęcia (mm)').fill('6200');
 await dlg.getByRole('button',{name:'Zastosuj skalę',exact:true}).click();
 await svg.scrollIntoViewIfNeeded();
 const post=await points(); const bbox=await svg.boundingBox();const viewBox=await svg.getAttribute('viewBox');
 const draw=await dlg.locator('[data-plan-punkt]').count();
 await p.mouse.click(post[0].X,post[0].Y);
 const one=await dlg.locator('[data-plan-punkt]').count();
 await p.mouse.click(post[1].X,post[1].Y);
 const two=await dlg.locator('[data-plan-punkt]').count();
 assert.equal(one,draw+1,JSON.stringify({pre,post,bbox,viewBox,one}));
 assert.equal(two,one+1,JSON.stringify({pre,post,bbox,viewBox,two}));
 assert(Math.abs(post[1].svgX-post[0].svgX-6200)<15);
 console.log('  OK   Oba narożniki szkicu 6200 mm są w kadrze po nadaniu skali.');
 await ctx.close();
 }
}finally{await b.close()}
