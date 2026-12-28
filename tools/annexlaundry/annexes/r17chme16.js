/* 17·chme16 How Fast Does Oxygen Get Into an Aerated Tank? (chemical engineering, rung 17). Techniques: transfer-number, refill, field,
   diffuser, fermenter, heat-from-oxygen. Numbers only from the page: 6 an hour × (9.1 − 2) g a m³ × 2000 m³ = 85 kg an hour; the
   transfer number is one over the time to cut the gap to about 0.37 (10 minutes: 6 an hour); rating = need ÷ (soap factor 0.5 × gap
   share × warmth); 0.28 kg of oxygen a cubic metre of air, about 6 in 100 dissolving for each metre of depth; k ∝ (P/V)^0.4 u^0.5;
   about 460 kJ for each mole of oxygen used. Other volumes, numbers, gaps, depths and amounts are made-up cases.
   No link: the blower's least work p ln(ratio) and the log mean gap (Δ₁ − Δ₂)/ln(Δ₁/Δ₂) are never exact; the warmth factor 1.024^(T − 20)
   is exact only at 20 °C, so the field link keeps the water at 20 °C. */
//@nl
const W_r17chme16=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const N_r17chme16=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* refill: the transfer number an hour is one over the minutes to cut the gap to about 0.37 of itself, times 60 */
nl('17·chme16.refill',{cite:'the refill technique',mk:()=>({}),
  say:(p,x,nm)=>'in a refill test the gap below full falls to about 0.37 of itself, one over e, every '+nm+' minutes; give the transfer number, an hour',
  f:x=>{ if(!qpos(x)||!(x.q>=1)||x.p>240*x.q) return null; const r=qd(Q(60),x); return N_r17chme16(r)?r:null; },
  w:x=>W_r17chme16(qd(Q(60),x),[['the number a minute is given and called an hour’s',qi(x)],['the minutes are divided by 60, not into it',qd(x,Q(60))],['the rise is divided by the time, not the log of the gap',qd(Q(30),x)]]),
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' a minute = 60 ÷ '+qs(x)+' = '+r+' an hour'});
/* fermenter: the transfer number grows as (P/V)^0.4 and u^0.5 */
nl('17·chme16.ferm',{cite:'the fermenter technique',mk:()=>pick([{k:'p',n:32,f:4},{k:'a',n:4,f:2},{k:'a',n:9,f:3},{k:'a',n:16,f:4},{k:'p',n:243,f:9}]),
  say:(p,x,nm)=>'a stirred fermenter has a transfer number of '+nm+' an hour, growing as the stirrer’s power a cubic metre to the 0.4 and the air’s rising speed to the 0.5; '+(p.k==='p'?'the stirrer’s power is made '+p.n+' times as large':'the air is made '+p.n+' times as fast, short of flooding the stirrer')+': give the new transfer number, an hour',
  f:(x,p)=>qpos(x)&&x.q>=1&&N_r17chme16(qm(x,Q(p.f)))?qm(x,Q(p.f)):null,
  w:(x,p)=>W_r17chme16(qm(x,Q(p.f)),p.k==='p'?[['the number is taken to grow in step with the power',qm(x,Q(p.n))],['the power is multiplied by 0.4, not raised to it',qm(x,qm(Q(p.n),Q(2,5)))],['the factor is added, not multiplied',qa(x,Q(p.f))]]
    :[['the number is taken to grow in step with the air',qm(x,Q(p.n))],['the air is multiplied by 0.5, not raised to it',qm(x,Q(p.n,2))],['the factor is added, not multiplied',qa(x,Q(p.f))]]),
  ln:(x,p,r)=>qs(x)+' · '+p.n+(p.k==='p'?'^0.4':'^0.5')+' = '+qs(x)+' · '+p.f+' = '+r});
sd('17·chme16.nums','17·chme16','minutes and transfer numbers',()=>pick([5,6,10,12,15,20,4,8]));
//@st
const SI_r17chme16=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const KG_r17chme16=v=>nice(v)&&SI_r17chme16(v,3,-6,3), KJ_r17chme16=v=>nice(v)&&SI_r17chme16(v,3,-9,9);
const V_r17chme16=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ok(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17chme16=(a,b)=>qa(a,qn(b));
/* transfer-number: a tank's volume to the oxygen it takes up an hour, volume × number × gap */
T('17·chme16.take','17·chme16','cubic metres','kilograms','the transfer-number technique',
  (q,c)=>{ if(!(qf(q.v)<=20000)) return null; const m=pk([4,5,6,8,10].flatMap(k=>[[Q(91,10),Q(2),'9.1','2'],[Q(91,10),Q(31,10),'9.1','3.1'],[Q(9),Q(2),'9','2'],[Q(8),Q(2),'8','2']].map(g=>[k,...g])).filter(([k,f,h])=>KG_r17chme16(qd(qm(q.v,qm(Q(k),sub_r17chme16(f,h))),Q(1000))))); return m?{k:m[0],f:m[1],h:m[2],ft:m[3],ht:m[4]}:null; },
  p=>'that is the volume of water in an aerated tank whose transfer number is '+p.k+' an hour; the water there is full at '+p.ft+' g of oxygen a cubic metre and the process holds it at '+p.ht+': find the oxygen the tank takes up each hour, in kilograms',
  (p,x)=>qd(qm(x,qm(Q(p.k),sub_r17chme16(p.f,p.h))),Q(1000)),
  (p,x)=>V_r17chme16(qd(qm(x,qm(Q(p.k),sub_r17chme16(p.f,p.h))),Q(1000)),[[qd(qm(x,qm(Q(p.k),p.f)),Q(1000)),'the full level is used, not the gap below it'],[qd(qm(x,qm(Q(p.k),p.h)),Q(1000)),'the level held is used as the gap'],[qd(qm(x,sub_r17chme16(p.f,p.h)),Q(1000)),'the transfer number is left out'],[qd(qm(x,qm(Q(p.k),sub_r17chme16(p.f,p.h))),Q(60000)),'the number an hour is taken as a minute’s']],KG_r17chme16));
/* field: the oxygen a working tank needs to the clean-water rating to buy, at 20 °C */
T('17·chme16.field','17·chme16','kilograms','kilograms','the field technique',
  (q,c)=>{ if(!(qf(q.v)<=500)) return null; const m=pk([Q(1,2),Q(3,5),Q(2,3)].flatMap(a=>[Q(16,25),Q(2,3),Q(3,4),Q(4,5)].map(g=>[a,g])).filter(([a,g])=>KG_r17chme16(qd(q.v,qm(a,g))))); return m?{a:m[0],g:m[1]}:null; },
  p=>'that is the oxygen a working aeration tank needs each hour, its water at 20 °C so no warmth factor; soaps on the bubbles slow it to '+qs(p.a)+' of the clean-water number, and its working gap is '+qs(p.g)+' of the clean test’s full level: find the clean-water rating to buy, in kilograms an hour',
  (p,x)=>qd(x,qm(p.a,p.g)),
  (p,x)=>V_r17chme16(qd(x,qm(p.a,p.g)),[[qm(x,qm(p.a,p.g)),'the factors multiply the need instead of dividing it'],[qd(x,p.a),'the gap is left out'],[qd(x,p.g),'the soap factor is left out'],[x,'diffusers are bought rated for the tank’s need']],KG_r17chme16));
/* diffuser: air blown to the oxygen it carries, about 0.28 kg a cubic metre at 20 °C and the open air's pressure */
T('17·chme16.carry','17·chme16','cubic metres','kilograms','the diffuser technique',
  (q,c)=>qf(q.v)<=3000&&KG_r17chme16(qm(q.v,Q(7,25)))?{}:null,
  ()=>'that is air at 20 °C and the open air’s pressure that a blower sends into an aeration tank; a cubic metre of it is about 41.6 moles, 21 in 100 of them oxygen, about 0.28 kg of oxygen: find the oxygen it carries, in kilograms',
  (p,x)=>qm(x,Q(7,25)),
  (p,x)=>V_r17chme16(qm(x,Q(7,25)),[[qm(x,Q(21,100)),'the oxygen’s 21 in 100 is taken as kilograms a cubic metre'],[qd(x,Q(7,25)),'the air is divided by the oxygen a cubic metre'],[qm(x,Q(7,250)),'the oxygen a cubic metre is read ten times too small']],KG_r17chme16));
/* diffuser: the oxygen blown through fine-bubble discs to the oxygen dissolved, 6 in 100 for each metre of depth */
T('17·chme16.dissolve','17·chme16','kilograms','kilograms','the diffuser technique',
  (q,c)=>{ if(!(qf(q.v)<=5000)) return null; const d=pk([4,5,6].filter(d=>KG_r17chme16(qm(q.v,Q(3*d,50))))); return d?{d}:null; },
  p=>'that is the oxygen in the air a blower sends through fine-bubble discs on the floor of a tank '+p.d+' m deep, and in clean water about 6 parts in 100 of it dissolve for each metre the bubbles rise: find the oxygen dissolved, in kilograms',
  (p,x)=>qm(x,Q(3*p.d,50)),
  (p,x)=>V_r17chme16(qm(x,Q(3*p.d,50)),[[x,'all the oxygen blown is taken to dissolve'],[qm(x,Q(3,50)),'one metre’s share is used whatever the depth'],[qm(x,Q(p.d,50)),'the coarse-bubble third is used for fine discs'],[qm(x,Q(3*p.d,5)),'the parts in 100 are read as parts in 10']],KG_r17chme16));
/* heat-from-oxygen: the oxygen a breathing culture uses to the heat it makes, 460 kJ a mole */
T('17·chme16.heat','17·chme16','moles','kilojoules','the heat-from-oxygen technique',
  (q,c)=>qf(q.v)<=20000&&KJ_r17chme16(qm(q.v,Q(460)))?{}:null,
  ()=>'that is the oxygen a culture of breathing yeast uses, and about 460 kJ of heat comes with each mole of oxygen used, whatever the sugar: find the heat made, in kilojoules',
  (p,x)=>qm(x,Q(460)),
  (p,x)=>V_r17chme16(qm(x,Q(460)),[[qm(x,Q(230)),'the heat is counted for each oxygen atom, not each molecule'],[qm(x,Q(460*32)),'the moles are first turned into grams'],[qd(x,Q(460)),'the moles are divided by the heat per mole']],KJ_r17chme16));
//@src
S('17·chme16.s_tank','17·chme16','cubic metres','an air tank at a sewage works',()=>{ const n=pk([500,1000,1500,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' checks an air tank of water and living sludge at the sewage works near '+AT()+': it holds '+n.toLocaleString('en-US')+' cubic metres.'}; });
S('17·chme16.s_need','17·chme16','kilograms','oxygen a tank needs',()=>{ const n=pk([40,50,60,85,90,120]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that the sludge in an air tank uses '+n+' kilograms of oxygen an hour.'}; });
S('17·chme16.s_yeast','17·chme16','moles','oxygen yeast breathes',()=>{ const n=pk([10,20,25,50,100]), w=pk(WHO); return {v:Q(n),story:w+' reads from the gas meters of a yeast fermenter at '+AT()+' that the culture used '+n+' moles of oxygen in a minute.'}; });
