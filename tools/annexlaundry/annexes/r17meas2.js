/* 17·meas2 How Do You Read a Reading on a Log Scale? (measuring instruments, rung 17). Techniques: ladder, S-curve, halfway,
   doubling-step, half-level, empty-portion, spread-value, reference, crowding. Numbers only from the page: rungs 1,000 to 1,000,000
   g/mol, interpolation in the log; S-curve x = c × ((A − b) ÷ (t − A))^(1/s) with c = 20 µg/L and s = 1.5; dust doubling each step,
   the running total counted; half level = last all-yes level − ½ + the yes shares from there (3 − ½ + 1 + 5/8 + 1/8 = 4.25);
   strength ratio ρ = 1.25 (2.0 g against 1.6 g); reference worth = slope ratio × the reference's strength (0.030 ÷ 0.040 × 1 g/L);
   crowding r = 1 + y ÷ K_B with K_B = 10 g/m³. Other rungs, ratios, steps, patterns and slopes are made-up cases.
   No link: the halfway technique's 2^0.27 and the ladder's 10^0.61 are not exact, so only the exact midpoint in the log is linked;
   the empty-portion technique's −ln of a share, and the spread-value technique's bell table, are not exact. */
//@nl
const W_r17meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r17meas2=(n,k)=>{ if(!(n>0)) return null; const s=Math.round(Math.pow(n,1/k)); return Math.pow(s,k)===n?s:null; };
const RQ_r17meas2=(v,k)=>{ const a=RT_r17meas2(v.p,k), b=RT_r17meas2(v.q,k); return a&&b?Q(a,b):null; };
/* ladder: a reading halfway between two rungs, in the log, is the rungs' middle in the log */
nl('17·meas2.mid',{cite:'the ladder technique',mk:()=>({r:pick([4,9,16,25,100])}),
  say:(p,x,nm)=>'a column’s reading is a straight line in the log of a chain’s size; an unknown’s reading falls exactly halfway between the rungs for sizes '+nm+' and '+p.r+' times that; give its size, interpolating in the log',
  f:(x,p)=>qpos(x)?qm(x,Q(Math.round(Math.sqrt(p.r)))):null,
  w:(x,p)=>W_r17meas2(qm(x,Q(Math.round(Math.sqrt(p.r)))),[['the sizes are interpolated, not their logs',qm(x,Q(1+p.r,2))],['the upper rung’s size is halved',qm(x,Q(p.r,2))],['the gap between the rungs is halved and added to the lower',qa(x,qm(x,Q(p.r-1,2)))],['the upper rung is given',qm(x,Q(p.r))]]),
  ln:(x,p,r)=>'midpoint in the log: '+qs(x)+' × √'+p.r+' = '+r});
/* S-curve: the reversed curve, x = c × R^(1/s), R = (A − b) ÷ (t − A) */
nl('17·meas2.scurve',{cite:'the S-curve technique',mk:()=>pick([{s:1,S:'1',k:1},{s:Q(3,2),S:'1.5',k:3},{s:2,S:'2',k:2}]),
  say:(p,x,nm)=>'a dye kit’s S-curve has its middle at 20 µg/L of copper and steepness '+p.S+'; for one reading (A − b) ÷ (t − A) is '+nm+': give the copper, 20 times that to the power one over the steepness, in µg/L',
  f:(x,p)=>{ if(!qpos(x)) return null; if(p.k===1) return qm(Q(20),x); const r=RQ_r17meas2(x,p.k); if(!r) return null; return qm(Q(20),p.k===3?qm(r,r):r); },
  w:(x,p)=>{ const r=p.k===1?x:RQ_r17meas2(x,p.k), right=qm(Q(20),p.k===3?qm(r,r):r); return W_r17meas2(right,[['the steepness is ignored',qm(Q(20),x)],['the ratio is divided into the middle, not multiplied',qd(Q(20),p.k===3?qm(r,r):r)],['the middle is left out',p.k===3?qm(r,r):r],['the ratio is added to the middle',qa(Q(20),p.k===3?qm(r,r):r)]]); },
  ln:(x,p,r)=>'20 × '+qs(x)+'^(1/'+p.S+') = '+r});
/* half-level: last all-yes level − ½ + one for that level + the yes shares beyond it */
nl('17·meas2.half',{cite:'the half-level technique',mk:()=>pick([{y:[5,1]},{y:[6,2]},{y:[4,1]},{y:[7,3,1]},{y:[3]},{y:[6,4,1]}]),
  say:(p,x,nm)=>'portions at tenfold steps of dilution all say yes up to the level '+nm+' (a dilution of ten to the minus that), and at the levels after it '+p.y.map(v=>v+' of 8').join(', then ')+', then none; give the half level, as the power of ten',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>8) return null; return qa(Q(2*n+1,2),Q(p.y.reduce((a,b)=>a+b,0),8)); },
  w:(x,p)=>{ const n=wh(x), s=Q(p.y.reduce((a,b)=>a+b,0),8); return W_r17meas2(qa(Q(2*n+1,2),s),[['the half step is not taken off',qa(Q(n+1),s)],['the all-yes level’s own share is left out',qa(Q(2*n-1,2),s)],['the half step is added, not taken off',qa(Q(2*n+3,2),s)],['the shares are counted as whole steps',qa(Q(2*n+1,2),Q(p.y.length))]]); },
  ln:(x,p,r)=>qs(x)+' − 1/2 + (1 + '+p.y.map(v=>v+'/8').join(' + ')+') = '+r});
/* reference: a sample's slope over the reference's, times the reference's strength */
nl('17·meas2.worth',{cite:'the reference technique',mk:()=>({g:pick([1,2])}),
  say:(p,x,nm)=>'a rinse bleaches a test liquid by '+nm+' thousandths for each mL, in a straight line through the blank, and a reference bleach of '+p.g+' g/L by 40 thousandths for each mL; give the rinse’s reference worth, in g/L of reference',
  f:(x,p)=>qpos(x)?qm(qd(x,Q(40)),Q(p.g)):null,
  w:(x,p)=>W_r17meas2(qm(qd(x,Q(40)),Q(p.g)),[['the slopes are divided the wrong way up',qm(qd(Q(40),x),Q(p.g))],['the reference’s strength is divided, not multiplied',qd(qd(x,Q(40)),Q(p.g))],['the slopes are taken off each other, not divided',qsub(Q(40),x)],['the reference’s strength is left out',p.g===1?null:qd(x,Q(40))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 40 × '+p.g+' = '+r});
/* crowding: the crowding ratio is one plus the second gas over its own fixed amount */
nl('17·meas2.crowd',{cite:'the crowding technique',mk:()=>({K:pick([10,10,5,20])}),
  say:(p,x,nm)=>'a hydrogen sensor’s sites are shared with water vapour, whose own fixed amount is '+p.K+' g/m³; the air holds '+nm+' g/m³ of vapour: give the crowding ratio, the hydrogen needed for a reading with vapour over that needed without',
  f:(x,p)=>qpos(x)?qa(Q(1),qd(x,Q(p.K))):null,
  w:(x,p)=>W_r17meas2(qa(Q(1),qd(x,Q(p.K))),[['the one for the hydrogen’s own share is left out',qd(x,Q(p.K))],['the fixed amount is put over the vapour',qa(Q(1),qd(Q(p.K),x))],['the vapour is taken as the ratio',x],['the vapour is multiplied by the fixed amount',qa(Q(1),qm(x,Q(p.K)))]]),
  ln:(x,p,r)=>'1 + '+qs(x)+' ÷ '+p.K+' = '+r});
sd('17·meas2.readings','17·meas2','rungs, ratios, levels and slopes',()=>pick([pick([10,100,1000,4,9]),pick([1,8,Q(1,8),27,4,Q(1,4),2,3]),pick([1,2,3,4]),pick([20,30,40,60,80]),pick([5,10,20,40])]));
//@st
const SI_r17meas2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17meas2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17meas2(v);
const V_r17meas2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const T0_r17meas2=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17meas2(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* doubling-step: a running total that doubles each step, k steps on */
T('17·meas2.double','17·meas2','grams','grams','the doubling-step technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=500)) return null; const k=pk([1,2,3,4].filter(k=>OK_r17meas2(qm(q.v,Q(Math.pow(2,k)))))); return k?{k}:null; },
  p=>'that is the running total of dust in a filter under test, and each step blows in as much again as is already there, so the total doubles each step: find the running total '+(p.k===1?'one step':p.k+' steps')+' later, in grams',
  (p,x)=>qm(x,Q(Math.pow(2,p.k))),
  (p,x)=>V_r17meas2(qm(x,Q(Math.pow(2,p.k))),[[qm(x,Q(Math.pow(2,p.k-1))),'the last step added is taken as the total'],[qm(x,Q(p.k+1)),'the first amount is added once a step'],[qm(x,Q(2*p.k)),'the doublings are added up, not multiplied'],[qm(x,Q(Math.pow(2,p.k+1))),'one doubling too many is counted']]));
/* reference: grams of a batch ρ times as strong to the grams of reference it acts like */
T('17·meas2.dye','17·meas2','grams','grams','the reference technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=1000)) return null; const r=pk([[5,4,'1.25'],[4,5,'0.8'],[3,2,'1.5'],[2,1,'2']].filter(([a,b])=>OK_r17meas2(qm(q.v,Q(a,b))))); return r?{r:Q(r[0],r[1]),s:r[2]}:null; },
  p=>'that is the dye taken from a new batch whose line against the log of the amount runs parallel to the reference’s, slid along to a strength ratio of '+p.s+': find how many grams of the reference it acts like',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r17meas2(qm(x,p.r),[[qd(x,p.r),'the ratio is divided, not multiplied'],[qa(x,p.r),'the ratio is added to the grams'],[qm(x,qa(p.r,Q(-1))),'only the extra strength is counted'],[x,'the batches are taken as alike']]));
}
//@src
S('17·meas2.s_dust','17·meas2','grams','dust in a filter',()=>{ const n=pk([1,2,4,8,5,10]), w=pk(WHO); return {v:Q(n),story:w+' weighs the dust taken up by an air filter under test at '+AT()+': '+n+(n===1?' gram.':' grams.')}; });
S('17·meas2.s_dye','17·meas2','grams','a new batch of dye',()=>{ const n=pk([[8,5,'1.6'],[2,1,'2'],[4,1,'4'],[8,1,'8'],[20,1,'20']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' weighs out dye from a new batch at '+AT()+': '+n[2]+' grams.'}; });
