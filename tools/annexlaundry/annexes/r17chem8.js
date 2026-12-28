/* 17·chem8 How Much Is Left After Each Stage of Loss? (chemistry, rung 17). Techniques: log-removal, wall, wetland, gas-share.
   Numbers only from the page: a stage's log removal is log₁₀ of the count in over the count out, and the stages' logs add (gravel
   0.5, sand 2, pot 2; 50,000 bacteria in each 100 mL); the wall: halvings needed = log₂ of start over limit, thickness = speed ×
   half-life × halvings (0.3 m a day, four hours); the wetland's floor 6 milligrams a litre, water coming in at 150; the gas share
   1 over 1 + 10 to the pKₐ − pH, pKₐ about 9.25. Other speeds, half-lives, targets and stage scores are made-up cases, kept to
   powers of two and of ten so the logs come out exact.
   The wetland's area needs ln of the ratio of excesses, which is not exact: its link stops at that ratio, the part the floor
   changes. All techniques linked. */
//@nl
const W_r17chem8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r17chem8=n=>Math.pow(10,n);
/* log-removal: a train of stages scoring a and b logs divides the count by 10 to the a + b */
nl('17·chem8.train',{cite:'the log-removal technique',mk:()=>pick([{a:1,b:1},{a:1,b:2},{a:2,b:2},{a:2,b:1},{a:1,b:3}]),
  say:(p,x,nm)=>'water carrying '+nm+' bacteria in each 100 mL runs through a filter stage of log removal '+p.a+' and then one of '+p.b+'; give the bacteria left in each 100 mL',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=99999?qd(x,Q(P_r17chem8(p.a+p.b))):null; },
  w:(x,p)=>W_r17chem8(qd(x,Q(P_r17chem8(p.a+p.b))),[['the stages’ factors are added, not multiplied',qd(x,Q(P_r17chem8(p.a)+P_r17chem8(p.b)))],['only the better stage is counted',qd(x,Q(P_r17chem8(Math.max(p.a,p.b))))],['the logs are multiplied, not added',qd(x,Q(P_r17chem8(p.a*p.b)))],['the logs are read as tenths removed',qm(x,Q(10-p.a-p.b,10))]]),
  ln:(x,p,r)=>p.a+' + '+p.b+' = '+(p.a+p.b)+' logs: '+qs(x)+' ÷ 10^'+(p.a+p.b)+' = '+r});
/* log-removal: a stage that lets one in n through scores log₁₀ n */
nl('17·chem8.score',{cite:'the log-removal technique',mk:()=>({}),
  say:(p,x,nm)=>'a filter stage lets through one bacterium in every '+nm+' that reach it; give its log removal, the base-ten log of the count in over the count out',
  f:x=>{ const n=wh(x); if(!n||n<10) return null; const k=Math.round(Math.log10(n)); return P_r17chem8(k)===n&&k<=6?Q(k):null; },
  w:x=>{ const n=wh(x), k=Math.round(Math.log10(n)); return W_r17chem8(Q(k),[['the zeros are counted with the 1',k+1],['the count is halved, as if logs were shares',n/2],['one log is taken for every factor of two',Math.round(Math.log2(n))],['the share removed is read as the score',null]]); },
  ln:(x,p,r)=>'log₁₀ '+qs(x)+' = '+r});
/* wall: halvings needed, log₂ of start over limit */
nl('17·chem8.halvings',{cite:'the wall technique',mk:()=>({}),
  say:(p,x,nm)=>'a solvent seeps into a wall of iron filings at '+nm+' times its limit, and each half-life it spends in the wall halves it; give the half-lives it must spend there',
  f:x=>{ const n=wh(x); if(!n||n<2) return null; const k=Math.round(Math.log2(n)); return Math.pow(2,k)===n&&k<=12?Q(k):null; },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r17chem8(Q(k),[['the ratio is halved once, not counted in halvings',n/2],['the thickness is taken to grow with the ratio itself',n],['the start is counted as a halving',k+1],['the base-ten log is used',null]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r+' halvings'});
/* wetland: the ratio of excesses above the floor, (150 − 6) over (target − 6) */
nl('17·chem8.excess',{cite:'the wetland technique',mk:()=>({}),
  say:(p,x,nm)=>'sewage comes into a planted bed at 150 milligrams of waste a litre and must leave at '+nm+', and the bed never gets below 6; give the incoming excess over the outgoing excess, whose natural log sets the area',
  f:x=>qpos(x)&&qlt(Q(6),x)&&qlt(x,Q(150))?qd(Q(144),qsub(x,Q(6))):null,
  w:x=>W_r17chem8(qd(Q(144),qsub(x,Q(6))),[['the floor is left out',qd(Q(150),x)],['the floor is taken off the incoming level only',qd(Q(144),x)],['the ratio is turned over',qd(qsub(x,Q(6)),Q(144))],['the levels are taken apart, not divided',qsub(Q(150),x)]]),
  ln:(x,p,r)=>'(150 − 6) ÷ ('+qs(x)+' − 6) = 144 ÷ '+qs(qsub(x,Q(6)))+' = '+r});
sd('17·chem8.levels','17·chem8','counts, ratios and targets',()=>pick([pick([1000,5000,10000,50000,2000,20000]),pick([10,100,1000,10000]),pick([8,16,32,64,128,256]),pick([7,8,10,14,15,18,22,24,42,54])]));
//@st
const SI_r17chem8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const qsub_r17chem8=(a,b)=>qa(a,qn(b));
const OK_r17chem8=v=>nice(v)&&SI_r17chem8(v);
const V_r17chem8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chem8(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wall: hours of half-life to metres of wall, speed × half-life × halvings */
T('17·chem8.wall','17·chem8','hours','metres','the wall technique',
  q=>{ if(!(qf(q.v)<=48)) return null; const m=pk([[Q(3,10),5],[Q(3,10),6],[Q(6,25),5],[Q(12,25),4],[Q(3,5),3],[Q(3,10),8],[Q(6,25),8]].filter(([v,n])=>OK_r17chem8(qm(q.v,qd(qm(v,Q(n)),Q(24)))))); return m?{v:m[0],n:m[1]}:null; },
  p=>'that is the half-life of a solvent breaking down in a wall of iron filings in the ground; the groundwater seeps at '+qs(p.v)+' m a day and brings the solvent at '+Math.pow(2,p.n)+' times its limit, so it must stay '+p.n+' half-lives, the base-two log of '+Math.pow(2,p.n)+': find how thick the wall must be, in metres',
  (p,x)=>qm(x,qd(qm(p.v,Q(p.n)),Q(24))),
  (p,x)=>V_r17chem8(qm(x,qd(qm(p.v,Q(p.n)),Q(24))),[[qm(x,qm(p.v,Q(p.n))),'the hours are taken as days'],[qm(x,qd(qm(p.v,Q(Math.pow(2,p.n))),Q(24))),'the ratio itself is used, not the halvings'],[qm(x,qd(p.v,Q(24))),'one half-life is taken as enough'],[qm(x,qd(qm(p.v,Q(p.n+1)),Q(24))),'the start is counted as a halving']]));
/* gas-share: kilograms of nitrogen held as ammonium and ammonia to kilograms as ammonia, 1/(1 + 10 to the pKₐ − pH) */
T('17·chem8.gas','17·chem8','kilograms','kilograms','the gas-share technique',
  q=>{ const d=pk([0,1,-1].filter(d=>OK_r17chem8(qm(q.v,d===0?Q(1,2):d===1?Q(1,11):Q(10,11))))); return d===undefined||d===null?null:{d}; },
  p=>'that is the nitrogen held as ammonium and ammonia in the soil beside urea granules, at pH '+(p.d===0?'9.25':p.d===1?'8.25':'10.25')+', and ammonium’s pKₐ is 9.25; the share present as ammonia gas is 1 over 1 plus 10 to the pKₐ less the pH: find the nitrogen held as ammonia, in kilograms',
  (p,x)=>qm(x,p.d===0?Q(1,2):p.d===1?Q(1,11):Q(10,11)),
  (p,x)=>{ const s=p.d===0?Q(1,2):p.d===1?Q(1,11):Q(10,11); return V_r17chem8(qm(x,s),[[p.d===1?qd(x,Q(10)):p.d===-1?qm(x,Q(10)):x,'the ratio of ammonia to ammonium is taken as the share'],[qm(x,qsub_r17chem8(Q(1),s)),'the ammonium’s share is given'],[qm(x,Q(1,2)),'the share is taken as a half at any pH'],[qm(x,Q(1,11)),'the pH is read on the wrong side of the pKₐ']]); });
//@src
S('17·chem8.s_urea','17·chem8','kilograms','nitrogen spread as urea',()=>{ const n=pk([11,22,33,44,55,110]), w=pk(WHO); return {v:Q(n),story:w+' spreads urea on a wheat field at '+AT()+': it holds '+n+' kilograms of nitrogen.'}; });
S('17·chem8.s_half','17·chem8','hours','a solvent in iron filings',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' times a solvent breaking down in a jar of iron filings and groundwater at '+AT()+': its half-life is '+n+' hours.'}; });
