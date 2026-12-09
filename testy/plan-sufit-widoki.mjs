import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('./vendorpkg/package.json',import.meta.url))('playwright');
const app=process.env.PLAN_URL||(process.env.STD?'http://127.0.0.1:5199/standalone-local.html':'http://127.0.0.1:5205/mebloprojekt-app.html');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'});
const ok=(name,got,details)=>{assert.ok(got,name+(details?': '+JSON.stringify(details):''));console.log('  OK   '+name)};
function project(rev){
 const pts=[[0,0],[3500,0],[3500,3000],[0,3000]];
 const order=rev?[3,2,1,0]:[0,1,2,3],ids=rev?['c','b','a','d']:['a','b','c','d'];
 const points=order.map((i,j)=>({x:pts[i][0],y:pts[i][1],h:2600,id:ids[j],name:'Ściana '+(ids[j].charCodeAt(0)-96)}));
 const zone=(id,wall,at,w,d,z)=>({id,wallId:wall,kind:'soffit',at,w,depth:d,z,h:2600-z,shape:'rect',angle:90});
 const fixtures=[zone('S','b',rev?0:2500,500,700,2350),zone('R','b',rev?1500:0,1500,500,2450),zone('C','c',rev?1900:1000,600,400,2400),zone('Cmin','c',rev?2200:1100,200,300,2300)];
 const plan={v:1,closed:true,points,fixtures,openings:[],mounts:[{runId:'C',wallId:'c',at:0,reverse:false}]};
 return {name:'Test widoków sufitu',active:0,rooms:[{id:'p1',name:'Kuchnia',plan}],runs:[{id:'C',roomId:'p1',name:'Ściana 3',wallW:3500,ceiling:2600,worktop:false}],items:[{roomId:'p1',runId:'C',cab:{name:'Szafka 1',W:600,H:720,D:550,levels:[{h:null,cols:[{kind:'doors',doors:1,w:null}]}]}}]};
}
for(const rev of [false,true]){
 const ctx=await b.newContext({viewport:{width:1360,height:950}}),p=await ctx.newPage(),error=[];
 p.on('pageerror',e=>error.push(e.message));p.setDefaultTimeout(7500);
 await p.addInitScript(proj=>{if(!localStorage.getItem('szafki:projekt'))localStorage.setItem('szafki:projekt',JSON.stringify(proj));localStorage.setItem('mp-tryb','szczegolowa');},project(rev));
 await p.goto(app);const btn=n=>p.getByRole('button',{name:n,exact:true});
 const d=p.getByRole('dialog',{name:'Plan pomieszczenia'});
 await btn('Plan pomieszczenia').click();
 const el='[data-el="plan-elewacja-odcinek-sufitu"]';
 const odcinki=()=>d.locator(el).evaluateAll(v=>v.map(x=>[+x.dataset.od,+x.getAttribute('data-do'),+x.dataset.wysokosc]));
 await d.getByRole('button',{name:/^Ściana 3 ·/}).click();
 const want=[[0,700,2350],[700,1000,2600],[1000,1100,2400],[1100,1300,2300],[1300,1600,2400],[1600,3500,2600]];
 ok('ściana 3: fragment obniżenia z sąsiedniej i najniższe z nakładania ('+rev+')',JSON.stringify(await odcinki())===JSON.stringify(want),await odcinki());
 ok('tylko rzeczywiście obniżone fragmenty dostają wypełnienie ('+rev+')',await d.locator('[data-el="plan-elewacja-obnizenie"] rect').count()===4);
 const wys=d.getByLabel('Wysokość ściany (mm)',{exact:true});
 await wys.fill('2700');await btn('Ustaw wysokość').click();
 ok('inna wysokość w ciągu to tekst, a nie kreska na całą ścianę ('+rev+')',await d.locator('[data-el="plan-sufit-roznica"]').isVisible()&&!(await d.locator('[data-el="plan-elewacja-sufit-programu"]').count())&&(await odcinki()).find(a=>a[0]===700)[2]===2700);
 await d.getByRole('button',{name:/^Ściana 4 ·/}).click();
 ok('odległa ściana 4 nadal bez obniżenia ('+rev+')',JSON.stringify(await odcinki())===JSON.stringify([[0,3000,2600]]));
 await btn('▦ Całe pomieszczenie · rzut 2D').click();
 const footprint=d.locator('[data-el="plan-2d-element"] polygon[fill="#a8a29e"]');
 const before=await footprint.evaluateAll(z=>z.map(x=>x.getAttribute('points')));
 await btn('↶ Obróć w lewo o 90°').click();
 ok('rzut 2D i obrót nie zmieniają rzeczywistego obrysu pasów ('+rev+')',before.length===4&&JSON.stringify(await footprint.evaluateAll(z=>z.map(x=>x.getAttribute('points'))))===JSON.stringify(before));
 await btn('◇ Podgląd 3D').click();
 ok('3D ma tylko cztery zapisane bryły, bez dodatkowego fałszywego pasa ('+rev+')',await d.locator('[data-el="plan-3d-soffit"]').count()===4);
 await btn('Zamknij bez zapisu').click();
 const front=p.locator('[data-el="rysunek-profil-sufitu"][data-plan-sciana="c"]:visible');
 const miara=()=>front.locator(':scope > [data-wysokosc]').evaluateAll(nodes=>nodes.map(g=>{
   const l=g.querySelector('[data-el="rysunek-sufit"] line');
   return [+l.getAttribute('x1'),+l.getAttribute('x2'),+g.dataset.wysokosc];
 }));
 ok('Makieta szczegółowa — ten sam profil w rysunku głównym ('+rev+')',JSON.stringify(await miara())===JSON.stringify(want),await miara());
 await p.locator('button[data-tryb="prosta"]').click();
 ok('Makieta prosta — ten sam profil ('+rev+')',JSON.stringify(await miara())===JSON.stringify(want),await miara());
 await p.locator('button[data-tryb="techniczny"]').click();
 await btn('Ciąg').click();
 ok('Techniczny, zakres Ciąg — ten sam profil ('+rev+')',JSON.stringify(await miara())===JSON.stringify(want),await miara());
 ok('brak błędów JS ('+rev+')',!error.length);
 await ctx.close();
}
await b.close();
