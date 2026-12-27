/* 9·chem6 How Does a Mass Spectrometer Weigh a Molecule? (chemistry). Techniques: charging, flight-time, mirror, charge-ladder,
   leftover, twin, drift. Numbers only from the page: grips on a hydrogen ion, acetone 812, methane 544, isobutene 802, ammonia 854
   kJ a mole (water 691 and methanol 754 are textbook grips); 96,500 coulombs a mole of charges, a voltage as joules a coulomb; flight time a constant times the root of m/z, four
   times as heavy taking twice as long (16 to 32 microseconds); peaks at m/z (M + n)/n, n = (p₂ − 1)/(p₁ − p₂); CH₂ weighing exactly
   14 on the family scale; twin heights 600 to 300, a spill of 5% (95 and 55 read); drift 10 and 14 ms.
   Other pushes, gases, peaks, spills and drift times are said as cases.
   No link: the mirror technique sets a field so that L/v + 2v/k stops changing with v, and the page gives no speeds or field to
   work; the leftover technique's rescale by 14/14.01565 is no small fraction (its whole-number side is linked as .ch2). */
//@nl
const W3_r09chem6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r09chem6=v=>v&&v.p>0&&v.p<=999&&v.q<=12;
const SQ_r09chem6=v=>{ if(!v||v.p<=0) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* flight-time: m/z is the calibrating ion's m/z times the time ratio squared */
nl('9·chem6.flight',{cite:'the flight-time technique',mk:()=>pick([{t:10,m:100},{t:20,m:100},{t:10,m:50},{t:12,m:72},{t:16,m:64}]),
  say:(p,x,nm)=>'in a flight tube an ion of m/z '+p.m+' arrives '+p.t+' microseconds after the push, and another ion, given the same push per charge, arrives after '+nm+' microseconds; give its m/z',
  f:(x,p)=>{ if(!qpos(x)) return null; const k=qd(x,Q(p.t)), r=qm(Q(p.m),qm(k,k)); return OK_r09chem6(r)&&!qe(k,Q(1))?r:null; },
  w:(x,p)=>{ const k=qd(x,Q(p.t)); return W3_r09chem6(qm(Q(p.m),qm(k,k)),[['the time ratio is not squared',qm(Q(p.m),k)],['the m/z is taken to go as the root of the time',SQ_r09chem6(k)?qm(Q(p.m),SQ_r09chem6(k)):null],['the time ratio is turned upside down',qd(Q(p.m),qm(k,k))],['the time ratio is doubled, not squared',qm(Q(p.m),qm(k,Q(2)))]]); },
  ln:(x,p,r)=>p.m+' × ('+qs(x)+' ÷ '+p.t+')² = '+r});
/* charge-ladder: a peak carrying n extra hydrogen ions sits at m/z (M + n)/n, so the mass is n times (the peak less one) */
nl('9·chem6.ladder',{cite:'the charge-ladder technique',mk:()=>({p1:pick([101,121,151,201,251])}),
  say:(p,x,nm)=>'a peak of a ladder of charges, found to carry '+nm+' extra hydrogen ions, sits at m/z '+p.p1+'; give the molecule’s mass in daltons',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=Q(n*(p.p1-1)); return OK_r09chem6(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); return W3_r09chem6(Q(n*(p.p1-1)),[['the hydrogen ions’ daltons are left in',n*p.p1],['the m/z is read as the mass',p.p1],['one dalton is taken off after multiplying, not before',n*p.p1-1],['the m/z is divided by the charge',Q(p.p1,n)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+p.p1+' − 1) = '+r});
/* charge-ladder: soft charging puts one hydrogen ion on a small molecule, so its peak is its mass plus one */
nl('9·chem6.whole',{cite:'the charge-ladder technique',mk:()=>({}),
  say:(p,x,nm)=>'a small molecule, softly charged with one spare hydrogen ion, gives its whole-molecule peak at m/z '+nm+'; give the molecule’s own mass in daltons',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r09chem6(Q(n-1),[['the peak is read as the molecule’s own mass',n],['the hydrogen ion is added again',n+1],['an electron knocked out is taken to cost a dalton the other way, and two are taken off',n-2]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* leftover: on the family scale CH₂ weighs exactly 14, so k more CH₂ units add exactly 14k to the family mass */
nl('9·chem6.ch2',{cite:'the leftover technique',mk:()=>({}),
  say:(p,x,nm)=>'one molecule of a family, sorted by its leftover, holds '+nm+' more CH₂ units than another; give how much higher its family mass is',
  f:x=>{ const n=wh(x); return n&&n<=70?Q(14*n):null; },
  w:x=>{ const n=wh(x); return W3_r09chem6(Q(14*n),[['each CH₂ is taken as 12, the carbon alone',12*n],['each CH₂ is taken as 16, as CH₄',16*n],['the fine mass of CH₂, rounded up to 15, is used on the family scale',15*n]]); },
  ln:(x,p,r)=>qs(x)+' × 14 = '+r});
/* charging: a hydrogen ion hops from a gas ion to a sample with a stronger grip, and the difference in grip stays in the new ion */
nl('9·chem6.hop',{cite:'the charging technique',mk:()=>pick([{g:'methane',k:544},{g:'water',k:691},{g:'isobutene',k:802}]),
  say:(p,x,nm)=>'a spare hydrogen ion hops from ions of '+p.g+' gas, whose grip on it is '+p.k+' kJ a mole, onto a sample molecule and leaves '+nm+' kJ a mole in the new ion; give the sample’s grip, in kJ a mole',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(Q(p.k),x); return OK_r09chem6(r)?r:null; },
  w:(x,p)=>W3_r09chem6(qa(Q(p.k),x),[['the energy left is taken off the gas’s grip, as if the hop went to the weaker grip',qsub(Q(p.k),x)],['the energy left is taken as the grip',x],['the gas’s grip is taken as the sample’s',Q(p.k)]]),
  ln:(x,p,r)=>p.k+' + '+qs(x)+' = '+r});
/* twin: a twin that spills a share s of its true height into its neighbour reads (1 − s) of it */
nl('9·chem6.twin',{cite:'the twin technique',mk:()=>pick([{s:Q(1,20),t:'5%'},{s:Q(1,10),t:'10%'},{s:Q(1,5),t:'20%'},{s:Q(1,4),t:'25%'}]),
  say:(p,x,nm)=>'the heavy twin’s peak reads '+nm+', and its label is so impure that '+p.t+' of its true height spills into the light twin’s channel; give its true height',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,qsub(Q(1),p.s)); return OK_r09chem6(r)?r:null; },
  w:(x,p)=>W3_r09chem6(qd(x,qsub(Q(1),p.s)),[['the spill is taken off, not put back',qm(x,qsub(Q(1),p.s))],['the spill is added on as a share of the reading',qm(x,qa(Q(1),p.s))],['the reading is taken as true',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.s)+') = '+r});
/* drift: same charge, same gas: the drift times compare as the targets */
nl('9·chem6.drift',{cite:'the drift technique',mk:()=>({t:pick([5,8,10,12])}),
  say:(p,x,nm)=>'a tightly folded ion of a protein drifts through still gas in a steady field in '+p.t+' ms, and the opened-out form of the same mass and charge takes '+nm+' ms; give how many times as big a target the opened form offers the gas',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.t),x)) return null; const r=qd(x,Q(p.t)); return OK_r09chem6(r)?r:null; },
  w:(x,p)=>W3_r09chem6(qd(x,Q(p.t)),[['the ratio is turned upside down',qd(Q(p.t),x)],['the difference in time is given',qsub(x,Q(p.t))],['the target is taken to go as the root of the time',SQ_r09chem6(qd(x,Q(p.t)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' = '+r});
sd('9·chem6.counts','9·chem6','peaks, times and heights',()=>pick([pick([10,42,100,268]),pick([20,30,40,2,3,5,9]),pick([95,60,55,14,15])]));
//@st
SING['microseconds']=SING['microseconds']||'microsecond'; SING['kilojoules a mole']=SING['kilojoules a mole']||'kilojoule a mole';
const V3_r09chem6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flight-time: a push in volts gives a mole of ions of z charges z × 96,500 joules a volt */
T('9·chem6.push','9·chem6','volts','kilojoules a mole','the flight-time technique',
  q=>{ const z=pk([1,2,3].filter(z=>{ const v=qm(q.v,Q(193*z,2)); return nice(v)&&qf(v)<=60000; })); return z?{z}:null; },
  p=>'that is the voltage that pushes ions carrying '+(p.z===1?'one charge':p.z===2?'two charges':'three charges')+' each down a flight tube; a volt is a joule a coulomb and a mole of single charges is 96,500 coulombs: find the energy a mole of the ions picks up, in kilojoules a mole',
  (p,x)=>qm(x,Q(193*p.z,2)),
  (p,x)=>V3_r09chem6(qm(x,Q(193*p.z,2)),[[qm(x,Q(193,2)),p.z===1?'the joules are not turned into kilojoules':'the charges are left out'],[qm(x,Q(96500*p.z)),'the joules are not turned into kilojoules'],[qd(x,Q(193*p.z,2)),'the voltage is divided by the charge'],[qm(x,Q(193*p.z*2)),'the charges are counted twice']]));
/* flight-time: an ion k times as heavy at the same charge takes the root of k times as long */
T('9·chem6.heavier','9·chem6','microseconds','microseconds','the flight-time technique',
  q=>{ const k=pk([[Q(4),Q(2),'4 times as heavy'],[Q(9),Q(3),'9 times as heavy'],[Q(16),Q(4),'16 times as heavy'],[Q(1,4),Q(1,2),'a quarter as heavy']].filter(k=>{ const v=qm(q.v,k[1]); return nice(v)&&qf(v)<=5000; })); return k?{k:k[0],r:k[1],t:k[2]}:null; },
  p=>'that is how long an ion takes down a flight tube after its push, and another ion of the same charge is '+p.t+'; the time goes as the square root of the mass over the charge: find its time in microseconds',
  (p,x)=>qm(x,p.r),
  (p,x)=>V3_r09chem6(qm(x,p.r),[[qm(x,p.k),'the time is taken to go as the mass'],[qd(x,p.r),'the root of the mass ratio is turned upside down'],[qm(x,qd(p.k,Q(2))),'the mass ratio is halved instead of rooted']]));
//@src
S('9·chem6.s_tof','9·chem6','microseconds','a flight time',()=>{ const n=pk([8,10,12,16,20,25]), w=pk(WHO); return {v:Q(n),story:w+' times an ion down a flight tube at '+AT()+': it arrives '+n+' microseconds after the push.'}; });
S('9·chem6.s_push','9·chem6','volts','a slow ion beam’s push',()=>{ const n=pk([10,20,50,70,100]), w=pk(WHO); return {v:Q(n),story:w+' sets the push on a slow beam of ions at '+AT()+': '+n+' volts.'}; });
