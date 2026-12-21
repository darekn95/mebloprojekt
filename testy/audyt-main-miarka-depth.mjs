import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT||'./pw.mjs');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const url=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const fixture={wersja:2, name:'Test perspektywy', active:0,rooms:[{id:'p1',name:'Pokój',plan:{v:1,pierwszy:'plan',closed:true,points:[[0,0],[4000,0],[4000,3000],[0,3000]].map(([x,y],i)=>({id:'w'+(i+1),x,y,h:2700})),mounts:[{runId:'r',wallId:'w2',at:0}],openings:[{id:'door',kind:'przejście',wallId:'w2',at:1500,w:850,h:2000,z:0}],fixtures:[{id:'s',wallId:'w2',kind:'partition',at:750,w:100,z:0,h:1200,depth:1600,angle:90}]}}],runs:[{id:'r',roomId:'p1',name:'Ciąg',wallW:3000,gap:0,mountY:0,worktop:false,offset:250}],items:[{roomId:'p1',runId:'r',cab:{name:'Szafa',version:6,W:600,H:2300,D:850,levels:[{cols:[{kind:'doors',hinge:'left',doors:1}]}]}}]};
try {
 {
 const mode=process.env.STD?'standalone':'artifact';
 const ctx=await b.newContext({viewport:{width:1500,height:1150}});
 const p=await ctx.newPage();p.setDefaultTimeout(10000);
 await p.addInitScript(projekt=>{localStorage.setItem('szafki:projekt',JSON.stringify(projekt));localStorage.setItem('mp-tryb','techniczny');window.__mpBezZwijania=true;},fixture);
 await p.goto(url);
 await p.getByRole('button',{name:'Plan pomieszczenia',exact:true}).click();
 const dlg=p.getByRole('dialog',{name:'Plan pomieszczenia'});await dlg.getByRole('button',{name:'Widok z wnętrza 3D',exact:true}).click();
 const el=k=>dlg.locator('[data-el="'+k+'"]');await el('miarka-otworz').click();await el('miarka-przyciaganie').uncheck();
 const image=el('plan-perspektywa-obraz'),svg=image.locator('svg[data-miarka-widok="3D"]');await svg.scrollIntoViewIfNeeded();
 let found;
 for(const direction of ['','ArrowDown','ArrowDown','ArrowDown','ArrowRight','ArrowRight','ArrowRight','ArrowUp','ArrowUp','ArrowLeft']){
 if(direction) for(let k=0;k<3;k++)await image.press(direction);
 const diffs=await svg.evaluate(svg=>{
  const bounds=svg.getBoundingClientRect();const meshes=[...svg.querySelectorAll('polygon')];
  const det=(x,y)=>x[0]*y[1]-x[1]*y[0];
  const wylicz=(x,y,el)=>{
   const pts=Array.from(el.points),mat=el.getScreenCTM(), world=el.getAttribute('data-miarka-3d').split(' ').map(Number), dep=el.getAttribute('data-miarka-glebia').split(' ').map(Number);
   const screen=pts.map(q=>new DOMPoint(q.x,q.y).matrixTransform(mat));
   for(let j=1;j<screen.length-1;j++){
    const [a,c,d]=[screen[0],screen[j],screen[j+1]],u=[c.x-a.x,c.y-a.y],v=[d.x-a.x,d.y-a.y],w=[x-a.x,y-a.y],den=det(u,v);
    if(Math.abs(den)<1e-8)continue;
    const j1=det(w,v)/den,j2=det(u,w)/den,j0=1-j1-j2;
    if(Math.min(j0,j1,j2)<-1e-4)continue;
    const sc=[j0/dep[0],j1/dep[j],j2/dep[j+1]], su=sc.reduce((a,b)=>a+b,0);
    return {tag:el.dataset.miarkaKrawedz,depth:1/su,pt:[0,1,2].map(n=>(sc[0]*world[n]+sc[1]*world[j*3+n]+sc[2]*world[(j+1)*3+n])/su)};
   }
  };
  const out=[];
  for(let i=1;i<30;i++)for(let j=1;j<20;j++){
   const x=Math.round(bounds.x+bounds.width*i/30),y=Math.round(bounds.y+bounds.height*j/20);
   const hits=document.elementsFromPoint(x,y).filter(e=>e.hasAttribute('data-miarka-3d')&&e.closest('svg')===svg);
   if(hits.length<2)continue;
   const projected=hits.map(e=>wylicz(x,y,e));const first=projected[0];if(!first)continue;
   const real=projected.filter(Boolean).sort((a,b)=>a.depth-b.depth)[0];
   if(real.depth+75<first.depth&&real.tag!=='okno'&&first.tag!==real.tag)out.push({x,y,first,real});
  }
  return out.sort((a,b)=>(b.first.depth-b.real.depth)-(a.first.depth-a.real.depth)).slice(0,20);
 });
 if(diffs.length>1){found=diffs;break;}
 }
 assert(found,'W scenie testowej musi wystąpić różnica między kolejnością DOM i głębokością pikseli');
 const [a]=found;let best;
 for(const c of found.slice(1)){
  const dd=(p,q)=>Math.hypot(...p.map((v,i)=>v-q[i]));
  const actual=dd(a.first.pt,c.first.pt), expected=dd(a.real.pt,c.real.pt);
  if(!best||Math.abs(actual-expected)>Math.abs(best.actual-best.expected))best={a,c,actual,expected};
 }
 await p.mouse.click(best.a.x,best.a.y);await p.mouse.click(best.c.x,best.c.y);
 const v=await el('miarka-wynik').getAttribute('data-mm');
 assert.ok(Math.abs(Number(v)-best.expected)<1,JSON.stringify({...best,display:Number(v)}));
 console.log('  OK   Miarka 3D mierzy widoczną ściankę, nie zasłoniętą szafę.');
 await ctx.close();
 }
}finally{await b.close()}
