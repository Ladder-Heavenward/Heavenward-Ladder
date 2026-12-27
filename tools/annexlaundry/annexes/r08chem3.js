/* 8·chem3 What Does a Voltmeter on a Cell Really Read? (electrochemistry). Techniques: loaded-cell, loop, scale, three-plate.
   Numbers only from the page: lemon push 0.90 V, 0.45 V on 1000 Ω, 0.45 mA, hidden resistance 1000 Ω; a diode at 1.8 V and
   0.0002 A, lemons in a row 0.7 V each under that current; steady halves above hydrogen: silver chloride 0.20 V, calomel 0.24 V,
   copper in copper sulfate 0.32 V; 0.002 A through a 25 Ω layer, 0.650 V read, 0.600 V left. Readings are worked in millivolts and
   milliamps. Other loads and layers are said as cases.
   No link: the loop technique says which voltages can be read at all; the joint steps it sums are never given as numbers. */
//@nl
const HT_r08chem3=(n,h,u)=>n==='hydrogen'?'the hydrogen half is the agreed zero':'a '+n+' half stands '+h+' '+u+' above the hydrogen half';
const W3_r08chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* loaded-cell: lemons in a row, each 900 mV push and 1000 Ω, lose 200 mV each at 0.2 mA; the least whole number for a load */
nl('8·chem3.lemons',{cite:'the loaded-cell technique',mk:()=>({}),
  say:(p,x,nm)=>'a light needs '+nm+' millivolts across it while drawing 0.2 mA, and lemon cells in a row each give a push of 900 mV and have 1000 Ω inside, losing 200 mV at that current; give the least whole number of lemons',
  f:x=>{ const n=wh(x); return n&&n>=100&&n<=9000?Q(Math.ceil(n/700)):null; },
  w:x=>{ const n=wh(x), r=Math.ceil(n/700); return W3_r08chem3(Q(r),[['the drop inside each lemon is forgotten',Math.ceil(n/900)],['the answer is cut down to a whole number, not up',Math.floor(n/700)],['the drop is taken off once for the row, not once for each lemon',Math.ceil((n+200)/900)],['one lemon more than needed is taken',r+1]]); },
  ln:(x,p,r)=>'700n ≥ '+qs(x)+', so n = '+r});
/* scale: a reading moved between steady halves, plus the first's height above hydrogen, less the second's */
nl('8·chem3.rescale',{cite:'the scale technique',mk:()=>pick([{a:'calomel',h:240,b:'silver chloride',k:200},{a:'hydrogen',h:0,b:'silver chloride',k:200},{a:'silver chloride',h:200,b:'calomel',k:240},{a:'hydrogen',h:0,b:'copper in copper sulfate',k:320},{a:'silver chloride',h:200,b:'copper in copper sulfate',k:320}]),
  say:(p,x,nm)=>'a metal reads '+nm+' millivolts above a '+p.a+' half; '+HT_r08chem3(p.a,p.h,'mV')+' and '+HT_r08chem3(p.b,p.k,'mV')+'; give its reading above the '+p.b+' half, in mV',
  f:(x,p)=>{ const n=wh(x); return n&&n+p.h-p.k>0&&n<=999?Q(n+p.h-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08chem3(Q(n+p.h-p.k),[['the first half’s height is taken off, not added',n-p.h-p.k],['the second half’s height is added, not taken off',n+p.h+p.k],['the heights are swapped',n-p.h+p.k],['only the first half’s height is moved',n+p.h]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.h+' − '+p.k+' = '+r});
sd('8·chem3.readings','8·chem3','readings in millivolts',()=>pick([pick([1800,2000,3000,1400]),pick([650,750,550,900,850]),pick([400,500,600])]));
//@st
const HS_r08chem3=(n,h,u)=>n==='hydrogen'?'the hydrogen half is the agreed zero':'a '+n+' half stands '+h+' '+u+' above the hydrogen half';
['millivolts','milliamps','ohms'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/s$/,''); });
const V3_r08chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* loaded-cell: the current times the hidden resistance is what the reading loses */
T('8·chem3.inside','8·chem3','milliamps','millivolts','the loaded-cell technique',
  q=>{ const r=pk([1000,500,200,100,50,20].filter(r=>{ const v=qm(q.v,Q(r)); return nice(v)&&qf(v)<=5000&&qf(v)>=1; })); return r?{r}:null; },
  p=>'that is the current a cell gives to a load, and the cell’s hidden resistance, which every current must cross, is '+p.r+' ohms: find how far its reading falls below its push, in millivolts',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V3_r08chem3(qm(x,Q(p.r)),[[qm(x,Q(p.r,1000)),'the milliamps are taken as amps the wrong way'],[qd(x,Q(p.r)),'the current is divided by the resistance'],[qm(x,Q(1000,p.r)),'the resistance is turned over']]));
/* loaded-cell: the fall in reading over the current is the hidden resistance */
T('8·chem3.hidden','8·chem3','millivolts','ohms','the loaded-cell technique',
  (q,c)=>{ const I=pk([Q(1,2),Q(1),Q(2),Q(5),Q(10),Q(9,20)].filter(I=>{ const v=qd(q.v,I); return nice(v)&&qf(v)<=20000&&qf(q.v)<=2000; })); return I?{I}:null; },
  p=>'that is how far a cell’s reading fell below its push when a load drew '+(p.I.q===20?'0.45':qs(p.I))+' milliamps from it: find its hidden resistance, in ohms',
  (p,x)=>qd(x,p.I),
  (p,x)=>V3_r08chem3(qd(x,p.I),[[qm(x,p.I),'the fall is multiplied by the current'],[qd(x,qm(p.I,Q(1000))),'the milliamps are taken as amps'],[qd(p.I,x),'the current is divided by the fall']]));
/* scale: a reading in millivolts above one steady half moved to another */
T('8·chem3.scale','8·chem3','millivolts','millivolts','the scale technique',
  (q,c)=>{ if(q.v.q!==1) return null; const n=q.v.p, H=[['silver chloride',200],['calomel',240],['copper in copper sulfate',320],['hydrogen',0]];
    const pr=[]; H.forEach(a=>H.forEach(b=>{ if(a!==b&&n+a[1]-b[1]>0&&n<=3000) pr.push([a,b]); })); const c0=pk(pr); return c0?{a:c0[0][0],h:c0[0][1],b:c0[1][0],k:c0[1][1]}:null; },
  p=>'that is a metal’s reading above a '+p.a+' steady half; '+HS_r08chem3(p.a,p.h,'millivolts')+' and '+HS_r08chem3(p.b,p.k,'millivolts')+': find the metal’s reading above the '+p.b+' half, in millivolts',
  (p,x)=>qa(x,Q(p.h-p.k)),
  (p,x)=>V3_r08chem3(qa(x,Q(p.h-p.k)),[[qa(x,Q(-p.h-p.k)),'the first half’s height is taken off, not added'],[qa(x,Q(p.h+p.k)),'the second half’s height is added, not taken off'],[qa(x,Q(p.k-p.h)),'the two heights are swapped'],[qa(x,Q(p.h)),'only the first half’s height is moved']]),{par:1});
/* three-plate: the reading against the steady half less the current times the liquid layer's resistance */
T('8·chem3.layer','8·chem3','millivolts','millivolts','the three-plate technique',
  (q,c)=>{ if(q.v.q!==1) return null; const n=q.v.p, cs=[[2,25],[1,25],[2,10],[4,10],[1,50],[3,20]].filter(c=>n-c[0]*c[1]>=50&&n<=3000); const c0=pk(cs); return c0?{I:c0[0],R:c0[1]}:null; },
  p=>'that is a test plate’s reading against a steady half whose tip sits close to it, while '+p.I+' '+(p.I===1?'milliamp':'milliamps')+' flow through the plate and the thin layer of liquid between tip and plate has '+p.R+' ohms: find the plate’s own step, in millivolts',
  (p,x)=>qa(x,Q(-p.I*p.R)),
  (p,x)=>V3_r08chem3(qa(x,Q(-p.I*p.R)),[[qa(x,Q(p.I*p.R)),'the drop is added, not taken off'],[Q(p.I*p.R),'the drop itself is given'],[qa(x,Q(-p.R)),'the layer’s ohms are taken off as millivolts'],[x,'the reading is taken as the step']]),{par:1});
//@src
S('8·chem3.s_lemon','8·chem3','milliamps','current from a fruit cell',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' joins a load across a fruit cell at '+AT()+': it draws '+n+' '+(n===1?'milliamp':'milliamps')+'.'}; });
S('8·chem3.s_plate','8·chem3','millivolts','a metal read against a steady half',()=>{ const n=pk([650,750,850,900,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads a copper sample in salt water against a steady half at '+AT()+': it stands '+n+' millivolts above it.'}; });
