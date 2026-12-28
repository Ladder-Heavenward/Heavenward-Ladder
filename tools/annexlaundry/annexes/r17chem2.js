/* 17·chem2 How Much Can Water Hold Dissolved? (chemistry, rung 17). Techniques: depth-ceiling, gas-well, dissolving-product, mud-level.
   Numbers only from the page: one atm of air and one more each 10 m of water; carbon dioxide held at about 0.034 mol/L for each atm
   (34 mmol/L); 0.3 mol/L held at 200 m, 21 atm; a well refilling 2,100 L at 0.5 L a second, 4200 s; lead at 15 μg/L at pH 7 and
   tenfold less each pH unit up, less again with more bicarbonate; a safe level in water times the carbon share ratio times the mud's
   share of organic carbon (19 μg/L, 2%). Other depths, seeps, carbon share ratios and carbon shares are made-up cases.
   Every technique linked. No number links: each technique works on amounts with units. */
//@st
const SI_r17chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chem2=v=>nice(v)&&SI_r17chem2(v);
const V_r17chem2=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!(ok||OK_r17chem2)(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qlt_r17chem2=(a,b)=>a.p*b.q<b.p*a.q;
SING['atmospheres']=SING['atmospheres']||'atmosphere';
SING['millimoles a litre']=SING['millimoles a litre']||'millimole a litre';
SING['micrograms a litre']=SING['micrograms a litre']||'microgram a litre';
SING['milligrams a kilogram']=SING['milligrams a kilogram']||'milligram a kilogram';
/* depth-ceiling: a depth of water to the pressure there, one atm of air and one more each 10 m */
T('17·chem2.press','17·chem2','metres','atmospheres','the depth-ceiling technique',
  (q,c)=>{ const d=qf(q.v); if(!(d>0&&d<=1000)) return null; return nice(qa(Q(1),qd(q.v,Q(10))))?{}:null; },
  ()=>'that is a depth in a still lake of fresh water; every 10 m of water adds about one atmosphere to the one of air above: find the pressure there, in atmospheres',
  (p,x)=>qa(Q(1),qd(x,Q(10))),
  (p,x)=>V_r17chem2(qa(Q(1),qd(x,Q(10))),[[qd(x,Q(10)),'the air above is left out'],[qa(Q(1),x),'every metre is taken to add an atmosphere'],[qa(Q(2),qd(x,Q(10))),'the air is counted twice'],[qa(Q(1),qd(x,Q(100))),'every 100 m is taken to add an atmosphere']],nice));
/* depth-ceiling: a pressure to the most carbon dioxide water can hold there, 34 mmol/L for each atm */
T('17·chem2.ceiling','17·chem2','atmospheres','millimoles a litre','the depth-ceiling technique',
  (q,c)=>{ const a=qf(q.v); if(!(a>0&&a<=200)) return null; return OK_r17chem2(qm(q.v,Q(34)))?{}:null; },
  ()=>'that is the pressure on a parcel of water deep in a lake, and water holds about 34 millimoles of carbon dioxide a litre for each atmosphere: find the most it can hold there, in millimoles a litre',
  (p,x)=>qm(x,Q(34)),
  (p,x)=>V_r17chem2(qm(x,Q(34)),[[qd(x,Q(34)),'the pressure is divided by the constant'],[qm(qa(x,Q(-1)),Q(34)),'the atmosphere of air is taken off first'],[qm(x,Q(34,10)),'the constant is read ten times too small'],[Q(34),'the surface value is used at every depth']]));
/* gas-well: the pressure at which bubbles can start to the depth where it lies, 10 m for every atm past the air's one */
T('17·chem2.bubble','17·chem2','atmospheres','metres','the gas-well technique',
  (q,c)=>{ const a=qf(q.v); if(!(a>1&&a<=100)) return null; return nice(qm(qa(q.v,Q(-1)),Q(10)))?{}:null; },
  ()=>'that is the pressure at which the gas held in a column of water starts to come out, the gas held over its dissolving constant; one atmosphere is the air, and each 10 m of water adds one more: find how far down bubbles start, in metres',
  (p,x)=>qm(qa(x,Q(-1)),Q(10)),
  (p,x)=>V_r17chem2(qm(qa(x,Q(-1)),Q(10)),[[qm(x,Q(10)),'the air above is not taken off'],[qd(qa(x,Q(-1)),Q(10)),'the atmospheres are divided by 10, not multiplied'],[qm(qa(x,Q(1)),Q(10)),'the air is added, not taken off'],[x,'the atmospheres are read as metres']],nice));
/* gas-well: the water a well holds to the time it takes to refill at a seep in litres a second */
T('17·chem2.refill','17·chem2','litres','seconds','the gas-well technique',
  (q,c)=>{ if(!(qf(q.v)<=20000)) return null; const r=pk([Q(1,2),Q(1),Q(2),Q(1,4),Q(3,2),Q(5)].filter(r=>OK_r17chem2(qd(q.v,r)))); return r?{r}:null; },
  p=>'that is the water a narrow well holds when full, and charged ground water seeps into its bottom at '+qs(p.r)+' litre'+(qe(p.r,Q(1))||qlt_r17chem2(p.r,Q(1))?'':'s')+' a second; it must refill before it erupts again: find the time between eruptions, in seconds',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r17chem2(qd(x,p.r),[[qm(x,p.r),'the volume is multiplied by the seep'],[qd(x,qm(p.r,Q(60))),'the time is turned into minutes and still called seconds'],[qd(qd(x,p.r),Q(2)),'only half the well is taken to need refilling']]));
/* dissolving-product: the lead a water carries to what it carries after the pH is raised, or the bicarbonate multiplied */
T('17·chem2.lead','17·chem2','micrograms a litre','micrograms a litre','the dissolving-product technique',
  (q,c)=>{ if(!(qf(q.v)<=1000)) return null; const m=pk([['ph',1,10],['ph',2,100],['hc',2,2],['hc',4,4],['hc',5,5]].filter(m=>OK_r17chem2(qd(q.v,Q(m[2]))))); return m?{k:m[0],n:m[1],d:m[2]}:null; },
  p=>'that is the lead a water can carry from a lead carbonate coat, its carbonate set by its bicarbonate through the buffer equation; '+(p.k==='ph'?'the works raises its pH by '+p.n+' unit'+(p.n===1?'':'s'):'the works makes its bicarbonate '+p.n+' times as strong at the same pH')+': find the lead it can carry then, in micrograms a litre',
  (p,x)=>qd(x,Q(p.d)),
  (p,x)=>V_r17chem2(qd(x,Q(p.d)),p.k==='ph'?[[qm(x,Q(p.d)),'raising the pH is taken to raise the lead'],[x,'the lead is taken to be set by the pipe, not the water'],[qd(x,Q(2*p.n)),'each unit of pH is taken to change the lead only a little, halving it'],[qd(x,Q(10*p.n)),'the tenfold is applied once and the units are multiplied in']]
    :[[qm(x,Q(p.d)),'more bicarbonate is taken to carry more lead'],[x,'the lead is taken to be set by the pipe, not the water'],[qd(x,Q(p.d*p.d)),'the bicarbonate is counted twice'],[qd(x,Q(10)),'the change is taken as one unit of pH']]));
/* mud-level: a safe level in water to a safe level in mud, times the carbon share ratio and the mud's share of organic carbon */
T('17·chem2.mud','17·chem2','micrograms a litre','milligrams a kilogram','the mud-level technique',
  (q,c)=>{ if(!(qf(q.v)<=500)) return null; const m=pk([[1000,Q(1,50)],[10000,Q(1,50)],[10000,Q(1,100)],[1000,Q(1,20)],[100000,Q(1,100)],[10000,Q(1,10)],[1000,Q(1,10)]].filter(([K,f])=>OK_r17chem2(qd(qm(q.v,qm(Q(K),f)),Q(1000))))); return m?{K:m[0],f:m[1]}:null; },
  p=>'that is the safe level of an oily chemical in water, and its carbon share ratio is '+p.K.toLocaleString('en-US')+' litres a kilogram of organic carbon, in mud that is '+qs(qm(p.f,Q(100)))+' percent organic carbon: find the safe level in the mud, in milligrams a kilogram',
  (p,x)=>qd(qm(x,qm(Q(p.K),p.f)),Q(1000)),
  (p,x)=>V_r17chem2(qd(qm(x,qm(Q(p.K),p.f)),Q(1000)),[[qd(qm(x,Q(p.K)),Q(1000)),'the level a kilogram of organic carbon is given, not a kilogram of mud'],[qd(qm(x,qm(Q(p.K),qm(p.f,Q(100)))),Q(1000)),'the percent is used as a whole number'],[qm(x,qm(Q(p.K),p.f)),'the micrograms are not turned into milligrams'],[qd(x,Q(1000)),'the mud level is taken to equal the water level']]));
/* mud-level: a level in mud or rock to what a weighed sample of it holds */
T('17·chem2.hold','17·chem2','milligrams a kilogram','milligrams','the mud-level technique',
  (q,c)=>{ if(!(qf(q.v)<=5000)) return null; const k=pk([2,5,10,20,Q(1,2),Q(1,4)].map(v=>typeof v==='number'?Q(v):v).filter(k=>OK_r17chem2(qm(q.v,k)))); return k?{k}:null; },
  p=>'that is the level of a chemical in mud or rock, and a sample of '+qs(p.k)+' kilogram'+(p.k.p>p.k.q?'s':'')+' of it is weighed out: find what the sample holds, in milligrams',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chem2(qm(x,p.k),[[qd(x,p.k),'the level is divided by the mass'],[qm(x,qm(p.k,Q(1000))),'the kilograms are turned into grams as well'],[x,'the level is taken as the amount']]));
//@src
S('17·chem2.s_lake','17·chem2','metres','a deep crater lake',()=>{ const n=pk([200,100,150,50,120,80]), w=pk(WHO); return {v:Q(n),story:w+' lowers a sampler into a deep crater lake near '+AT()+' to '+n+' metres.'}; });
S('17·chem2.s_well','17·chem2','litres','a well that erupts',()=>{ const n=pk([2100,1800,3000,1200,2400]), w=pk(WHO); return {v:Q(n),story:w+' measures a narrow cold-water well that throws up a fountain at '+AT()+': full, it holds '+n.toLocaleString('en-US')+' litres.'}; });
S('17·chem2.s_lead','17·chem2','micrograms a litre','lead in tap water',()=>{ const n=pk([15,20,30,40,12]), w=pk(WHO); return {v:Q(n),story:w+' tests water that has stood overnight in old lead pipes at '+AT()+': it holds '+n+' micrograms of lead a litre.'}; });
S('17·chem2.s_safe','17·chem2','micrograms a litre','a safe level in water',()=>{ const n=pk([19,10,20,5,50]), w=pk(WHO); return {v:Q(n),story:w+' looks up, at '+AT()+', the tested safe level in water of a tar chemical found in harbour mud: '+n+' micrograms a litre.'}; });
