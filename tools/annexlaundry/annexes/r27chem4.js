/* 27·chem4 How Do You Track a Chemical Through Air, Water and Soil? (chemistry, rung 27). Techniques: leak-ratio, pore-volume,
   holding-power, cold-trap, process-table, marker, stay-time, thermostat, account-book, silt-drift. Numbers only from the page: soil
   air 1000 µg a cubic metre, a leak of 0.3 m³ an hour into a house of 300 m³ swapping half its air an hour, ratio 0.002, the
   screening stand-in 0.03; each pore volume of air carrying a share of what is held, the shares left multiplying; each box's share its holding power times volume over the sum
   (86.6, 10.1, 3.2 per cent); the warm-to-cold push ratio about 280, air shares 1/(1 + S) and 1/(1 + 280S); the oxygen column
   −2r₁ + r₃ of the process table; stay time stock over outflow (600 over 90); chlorine count chlorine + 60 × bromine; a fine grain
   falls 10 m in about 32 hours and drifts on a current of 5 cm a second; a grain ten times larger sinks a hundred times faster.
   Other levels, volumes, flows, rates and stocks are made-up cases.
   No link: the marker technique needs three readings solved at once; the thermostat's 400 000 years is too large to show, and its
   stock-over-supply step is the stay-time station's. */
//@nl
const W_r27chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r27chem4=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* pore-volume: each pore volume of air carries a share a of what is held, so (1 − a)^N is left after N */
nl('27·chem4.pore',{cite:'the pore-volume technique',mk:()=>({a:pick([Q(1,2),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'air is drawn through a soil and each pore volume, leaving at balance, carries off '+qs(p.a)+' of the solvent still held; give the share left after '+nm+' pore volumes',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>6) return null; const v=qpow(qsub(Q(1),p.a),n); return OK_r27chem4(v)?v:null; },
  w:(x,p)=>{ const n=x.p, l=qsub(Q(1),p.a); return W_r27chem4(qpow(l,n),[['the share carried is taken off once for each pore volume, as if from the start',qpos(qsub(Q(1),qm(p.a,Q(n))))?qsub(Q(1),qm(p.a,Q(n))):null],['the share carried is given, not the share left',qsub(Q(1),qpow(l,n))],['only one pore volume is counted',l],['the share carried is raised to the power',qpow(p.a,n)]]); },
  ln:(x,p,r)=>'(1 − '+qs(p.a)+')^'+qs(x)+' = '+r});
/* holding-power: the lake's share, its holding power times volume over the sum of the boxes' */
nl('27·chem4.share',{cite:'the holding-power technique',mk:()=>({s:pick([Q(1,2),Q(1),Q(2),Q(3)])}),
  say:(p,x,nm)=>'in a model world at balance each box holds its holding power times its volume times the shared acting pressure; that product is '+nm+' times the air’s for the lake and '+qs(p.s)+' times the air’s for the soil: give the share of the chemical the lake holds',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,qa(Q(1),qa(x,p.s))); return OK_r27chem4(v)?v:null; },
  w:(x,p)=>W_r27chem4(qd(x,qa(Q(1),qa(x,p.s))),[['the soil is left out',qd(x,qa(Q(1),x))],['the air’s share is given',qd(Q(1),qa(Q(1),qa(x,p.s)))],['the air is left out',qd(x,qa(x,p.s))],['the lake is put over the air alone',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+qs(x)+' + '+qs(p.s)+') = '+r});
/* cold-trap: the air's share in the cold, where the ground holds 280 times as much against the air, 1/(1 + 280S) */
nl('27·chem4.cold',{cite:'the cold-trap technique',mk:()=>({c:pick([0,1])}),
  say:(p,x,nm)=>'in the warm the ground holds '+nm+' times as much of a chemical as the air above it, and in the cold its holding power against the air rises 280-fold; give the air’s share '+(p.c?'in the cold':'in the warm'),
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(Q(1),qa(Q(1),qm(x,Q(p.c?280:1)))); return OK_r27chem4(v)?v:null; },
  w:(x,p)=>W_r27chem4(qd(Q(1),qa(Q(1),qm(x,Q(p.c?280:1)))),[[p.c?'the warm share is given':'the cold share is given',qd(Q(1),qa(Q(1),qm(x,Q(p.c?1:280))))],['the ground’s share is given',qd(qm(x,Q(p.c?280:1)),qa(Q(1),qm(x,Q(p.c?280:1))))],['the 1 below is left out',qd(Q(1),qm(x,Q(p.c?280:1)))]]),
  ln:(x,p,r)=>'1 ÷ (1 + '+(p.c?'280 × ':'')+qs(x)+') = '+r});
/* process-table: oxygen's column times the rates, −2r₁ + r₃ */
nl('27·chem4.oxygen',{cite:'the process-table technique',mk:()=>({r:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'in a works tank, turning ammonium to nitrate uses 2 of oxygen for each unit it runs and runs at '+p.r+', and the blowers add 1 for each unit they run and run at '+nm+'; give the oxygen’s rate of change, its column times the rates',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qsub(x,Q(2*p.r)); return qpos(v)&&OK_r27chem4(v)?v:null; },
  w:(x,p)=>W_r27chem4(qsub(x,Q(2*p.r)),[['the oxygen used is added',qa(x,Q(2*p.r))],['the 2 is left out',qsub(x,Q(p.r))],['the blowers alone are counted',x]]),
  ln:(x,p,r)=>'−2 × '+p.r+' + 1 × '+qs(x)+' = '+r});
/* account-book: the chlorine count, chlorine plus sixty times bromine */
nl('27·chem4.chlorine',{cite:'the account-book technique',mk:()=>({b:pick([Q(1,100),Q(1,50),Q(1,60),Q(1,30),Q(1,120)])}),
  say:(p,x,nm)=>'the low air some years ago carried '+nm+' of chlorine and '+qs(p.b)+' of bromine, in the same units, and a bromine atom destroys about sixty times as much ozone; give the chlorine count',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qa(x,qm(p.b,Q(60))); return OK_r27chem4(v)?v:null; },
  w:(x,p)=>W_r27chem4(qa(x,qm(p.b,Q(60))),[['the bromine is added unweighted',qa(x,p.b)],['the bromine is left out',x],['the whole sum is multiplied by sixty',qm(qa(x,p.b),Q(60))]]),
  ln:(x,p,r)=>qs(x)+' + 60 × '+qs(p.b)+' = '+r});
/* silt-drift: a grain k times larger sinks k² times faster, so it falls the same height in 1/k² of the time */
nl('27·chem4.grain',{cite:'the silt-drift technique',mk:()=>({k:pick([2,3,10])}),
  say:(p,x,nm)=>'a fine grain of silt takes '+nm+' hours to fall to the sea floor; give the hours for a grain '+p.k+' times as large, of the same stuff, to fall the same height',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,Q(p.k*p.k)); return OK_r27chem4(v)?v:null; },
  w:(x,p)=>W_r27chem4(qd(x,Q(p.k*p.k)),[['the speed is taken to grow as the size, not its square',qd(x,Q(p.k))],['the larger grain is taken to fall more slowly',qm(x,Q(p.k*p.k))],['the size is cubed',qd(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+'² = '+r});
sd('27·chem4.counts','27·chem4','pore volumes, ratios, rates and hours',()=>pick([pick([1,2,3]),pick([1,2,3,4,5,6]),pick([Q(1,40),Q(1,140),Q(1,280),1]),pick([10,12,16,20,30]),pick([Q(5,2),Q(2),Q(13,5)])]));
//@st
const SI_r27chem4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r27chem4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27chem4(v)&&qf(v)<=99999;
const V_r27chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r27chem4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['micrograms a cubic metre']='microgram a cubic metre';
/* leak-ratio: the soil air's level to the indoor level, times the leak over the house's own air flow */
T('27·chem4.leak','27·chem4','micrograms a cubic metre','micrograms a cubic metre','the leak-ratio technique',
  q=>{ const c=pk([[Q(3,10),300,Q(1,2)],[Q(3,5),300,Q(1,2)],[Q(1,2),250,Q(1)],[Q(1),200,Q(1,2)],[Q(3,10),200,Q(1,2)],[Q(1,2),100,Q(1,2)]].filter(([l,V,a])=>OKS_r27chem4(qd(qm(q.v,l),qm(Q(V),a))))); return c?{l:c[0],V:c[1],a:c[2]}:null; },
  p=>'that is the level of a solvent’s vapour in the soil air under a house’s floor; '+qs(p.l)+(qe(p.l,Q(1))?' cubic metre':' cubic metres')+' an hour of soil air leak through the slab, and the house, '+p.V+' cubic metres, swaps '+(qe(p.a,Q(1))?'its whole volume':qs(p.a)+' of its volume')+' with the outdoors each hour: find the steady indoor level in micrograms a cubic metre',
  (p,x)=>qd(qm(x,p.l),qm(Q(p.V),p.a)),
  (p,x)=>V_r27chem4(qd(qm(x,p.l),qm(Q(p.V),p.a)),[[x,'the indoor level is taken to equal the soil air’s'],[qd(qm(x,p.l),Q(p.V)),'the house’s volume is used for its air flow'],[qm(x,Q(3,100)),'the cautious stand-in ratio is used in place of the measured one'],[qd(qm(x,qm(Q(p.V),p.a)),p.l),'the ratio is turned upside down']]));
/* leak-ratio: an indoor level to the milligrams of vapour in the whole house */
T('27·chem4.house','27·chem4','micrograms a cubic metre','milligrams','the leak-ratio technique',
  q=>{ const V=pk([200,250,300,400,500].filter(V=>OKS_r27chem4(qd(qm(q.v,Q(V)),Q(1000))))); return V?{V}:null; },
  p=>'that is the level of a solvent’s vapour spread evenly through the air of a house of '+p.V+' cubic metres, a thousand micrograms to the milligram: find the vapour in the whole house, in milligrams',
  (p,x)=>qd(qm(x,Q(p.V)),Q(1000)),
  (p,x)=>V_r27chem4(qd(qm(x,Q(p.V)),Q(1000)),[[qm(x,Q(p.V)),'the micrograms are not turned into milligrams'],[qd(x,Q(p.V)),'the level is divided by the volume'],[qd(qm(x,Q(p.V)),Q(1000000)),'a thousand thousand micrograms are taken to the milligram']]));
/* stay-time: a box's stock in tonnes to its stay time in years, stock over outflow */
T('27·chem4.stay','27·chem4','tonnes','years','the stay-time technique',
  q=>{ const ok=[2,4,5,10,20,30,50,60,90,100,200].filter(F=>OKS_r27chem4(qd(q.v,Q(F)))), wh1=ok.filter(F=>qd(q.v,Q(F)).q===1), F=pk(wh1.length?wh1:ok); return F?{F}:null; },
  p=>'that is the stock of a substance held in one box of nature, which loses '+p.F+' tonnes of it a year to the next box: find its stay time, stock over outflow, in years',
  (p,x)=>qd(x,Q(p.F)),
  (p,x)=>V_r27chem4(qd(x,Q(p.F)),[[qm(x,Q(p.F)),'the stock is multiplied by the outflow'],[qd(Q(p.F),x),'the outflow is put over the stock'],[qd(x,Q(2*p.F)),'the flow back is counted as an outflow too']]));
/* silt-drift: the height a fine grain falls to the hours it takes, at a sinking speed in metres an hour */
T('27·chem4.sink','27·chem4','metres','hours','the silt-drift technique',
  q=>{ const v=pk([Q(1,3),Q(1,2),Q(1,4),Q(1)].filter(v=>qf(q.v)<=200&&OKS_r27chem4(qd(q.v,v)))); return v?{v}:null; },
  p=>'that is how far a fine grain of silt stirred up by a dredger must fall to the sea floor; in still water it sinks at '+(qe(p.v,Q(1))?'1 metre':qs(p.v)+' of a metre')+' an hour, where its weight in water meets the drag: find the hours it takes to fall',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r27chem4(qd(x,p.v),[[qm(x,p.v),'the height is multiplied by the speed'],[qd(qd(x,p.v),Q(60)),'the speed is read as a minute’s, not an hour’s'],[qd(x,qm(p.v,p.v)),'the speed is squared again, as if the size were']]));
/* silt-drift: hours of falling to the kilometres the grain drifts on a current */
T('27·chem4.drift','27·chem4','hours','kilometres','the silt-drift technique',
  q=>{ const c=pk([5,10,25,50].filter(c=>qf(q.v)<=200&&OKS_r27chem4(qm(q.v,Q(36*c,1000))))); return c?{c}:null; },
  p=>'that is how long a fine grain of silt takes to fall to the sea floor while a current of '+p.c+' centimetres a second carries it along: find how far it drifts, in kilometres',
  (p,x)=>qm(x,Q(36*p.c,1000)),
  (p,x)=>V_r27chem4(qm(x,Q(36*p.c,1000)),[[qm(x,Q(p.c,100)),'the hours are not turned into seconds'],[qm(x,Q(36*p.c,100)),'the metres are taken as hundreds, not thousands, to the kilometre'],[qm(x,Q(6*p.c,1000)),'an hour is taken as 600 seconds']]));
//@src
S('27·chem4.s_soil','27·chem4','micrograms a cubic metre','soil air under a slab',()=>{ const n=pk([500,1000,2000,5000]), w=pk(WHO); return {v:Q(n),story:w+' samples the soil air just under the floor slab of a house built on an old spill, at '+AT()+': '+n.toLocaleString('en-US')+' micrograms of solvent vapour in each cubic metre.'}; });
S('27·chem4.s_dredge','27·chem4','metres','water under a dredger',()=>{ const n=pk([5,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' watches a dredger return muddy water at '+AT()+', where the sea is '+n+' metres deep.'}; });
