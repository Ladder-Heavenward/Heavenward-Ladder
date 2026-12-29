/* 27·bio2 How Does a Crowd of Neurons Point the Way? (biology, rung 27). Techniques: tuning, crowd-arrow, wobble-ratio, lead-up,
   gain-field, sphere-score. Numbers only from the page: a cosine tuning r₀ + k cos(θ − φ); N cells evenly spread, three or more, add
   to N k/2 along the reach (four cells give 2k); the wobble ratio, spread squared over mean, is 1 for rare events; the lead-up average
   of steps counted +1 bright and −1 dark; sphere steps of 45°, round 0 to 7, up 0 to 4. Rates, depths, counts and spreads are made-up
   cases; angles off the favourite are kept to 0°, 60°, 90°, 120° and 180° so the cosine is exact.
   No link: the gain-field technique turns a product of tunings into a tuning to the sum of two angles, with no amount to carry. */
//@nl
const W_r27bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r27bio2=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
const CS_r27bio2={0:Q(1),60:Q(1,2),90:Q(0),120:Q(-1,2),180:Q(-1)};
/* tuning: a cell's rate r₀ + k cos(θ − φ), with the depth k in hand */
nl('27·bio2.tune',{cite:'the tuning technique',mk:()=>({r:pick([10,20,30,40]),a:pick([0,60,90,120,180])}),
  say:(p,x,nm)=>'a cell with a cosine tuning rests at '+p.r+' spikes a second and its tuning depth k is '+nm+' spikes a second; the reach is '+p.a+'° from its favourite: give its rate, in spikes a second',
  f:(x,p)=>{ if(!qpos(x)||x.p>999) return null; const v=qa(Q(p.r),qm(x,CS_r27bio2[p.a])); return qpos(v)&&OK_r27bio2(v)?v:null; },
  w:(x,p)=>W_r27bio2(qa(Q(p.r),qm(x,CS_r27bio2[p.a])),[['the rate at the favourite is given, whatever the angle',qa(Q(p.r),x)],['the resting rate is left out',qm(x,CS_r27bio2[p.a])],['the cosine’s sign is turned round',qsub(Q(p.r),qm(x,CS_r27bio2[p.a]))],['the depth alone is given',x],['the resting rate alone is given',Q(p.r)]]),
  ln:(x,p,r)=>'r₀ + k cos '+p.a+'° = '+p.r+' + '+qs(x)+' × '+qs(CS_r27bio2[p.a])+' = '+r});
/* crowd-arrow: N cells, evenly spread, add to an arrow N k/2 long along the reach */
nl('27·bio2.crowd',{cite:'the crowd-arrow technique',mk:()=>({k:pick([2,4,6,10,20])}),
  say:(p,x,nm)=>'a crowd of '+nm+' cells has favourites evenly spread round the circle, each with a cosine tuning of depth '+p.k+' spikes a second; each favourite, as an arrow of length 1, is weighted by its cell’s firing above rest and the arrows are added: give the length of the crowd arrow',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n*p.k<=1998?Q(n*p.k,2):null; },
  w:(x,p)=>W_r27bio2(Q(x.p*p.k,2),[['the half is left out',Q(x.p*p.k)],['one cell’s share is given, as if a single cell pointed the way',Q(p.k,2)],['the arrows are taken to cancel, as for any evenly spread set',Q(x.p)],['the depth is halved twice',Q(x.p*p.k,4)]]),
  ln:(x,p,r)=>'N k ÷ 2 = '+qs(x)+' × '+p.k+' ÷ 2 = '+r});
/* wobble-ratio: the spread squared of the counts over their mean */
nl('27·bio2.wobble',{cite:'the wobble-ratio technique',mk:()=>({s:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a cell shown the same thing many times gives spike counts whose mean is '+nm+' and whose spread is '+p.s+'; give the wobble ratio, the spread squared over the mean',
  f:(x,p)=>qpos(x)&&x.p<=999?qd(Q(p.s*p.s),x):null,
  w:(x,p)=>W_r27bio2(qd(Q(p.s*p.s),x),[['the spread is not squared',qd(Q(p.s),x)],['the ratio is turned upside down',qd(x,Q(p.s*p.s))],['the ratio is taken as 1, as for any count',Q(1)],['the mean is squared instead',qd(Q(p.s),qm(x,x))]]),
  ln:(x,p,r)=>p.s+'² ÷ '+qs(x)+' = '+r});
/* lead-up: steps counted +1 bright and −1 dark; d of the n steps just before the spikes were dark */
nl('27·bio2.leadup',{cite:'the lead-up technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'a light flickers at random between bright, counted +1, and dark, counted −1; the step just before each of '+nm+' spikes is noted, and '+p.d+' of them '+(p.d===1?'is':'are')+' dark: give the lead-up average of that step',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.d&&n<=200?Q(n-2*p.d,n):null; },
  w:(x,p)=>{ const n=x.p; return W_r27bio2(Q(n-2*p.d,n),[['the share of bright steps is given, not the average of +1 and −1',Q(n-p.d,n)],['the sum is not divided by the spikes',Q(n-2*p.d)],['the dark steps are left out of the sum',Q(1)],['the dark steps are counted as 0',Q(n-p.d,n)],['the steps are divided by the dark count',Q(n-2*p.d,p.d)]]); },
  ln:(x,p,r)=>'(('+qs(x)+' − '+p.d+') − '+p.d+') ÷ '+qs(x)+' = '+r});
/* sphere-score: a part held level (up 2) moves round by n steps of 45°; the angle moved is the short way round */
nl('27·bio2.sphere',{cite:'the sphere-score technique',mk:()=>({}),
  say:(p,x,nm)=>'a limb part held level, up 2, keeps its up angle while its round angle moves by '+nm+' steps of 45°; give the angle it moved between the two beats, in degrees, from the dot product of the two directions',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=7?Q(45*Math.min(n,8-n)):null; },
  w:x=>{ const n=x.p; return W_r27bio2(Q(45*Math.min(n,8-n)),[['the long way round is taken',Q(45*Math.max(n,8-n))],['the steps are read as 90° each',Q(90*Math.min(n,8-n))],['the steps are given, not the angle',Q(n)],['the angle is taken as 45° whatever the steps',Q(45)]]); },
  ln:(x,p,r)=>'cos of the angle = cos('+qs(x)+' × 45°); the short way round is '+r+'°'});
sd('27·bio2.counts','27·bio2','depths, cell counts, mean counts and steps',()=>pick([pick([2,4,5,8,10,12]),pick([3,4,6,8,10,12]),pick([1,2,3,4,5,6,7])]));
//@st
const SI_r27bio2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r27bio2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27bio2(v)&&qf(v)<=99999;
const V_r27bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r27bio2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const CT_r27bio2=[[0,1,1],[60,1,2],[120,-1,2],[180,-1,1]];
/* tuning: a cell's resting rate in hertz to its rate for a reach θ off its favourite, r₀ + k cos θ */
T('27·bio2.rate','27·bio2','hertz','hertz','the tuning technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<2||qf(q.v)>200) return null; const o=[]; [5,10,20].forEach(k=>CT_r27bio2.forEach(([a,s,d])=>{ const v=qa(q.v,Q(s*k,d)); if(OKS_r27bio2(v)&&qf(v)>0) o.push({k,a,s,d}); })); return o.length?pk(o):null; },
  p=>'that is the resting rate of a nerve cell with a cosine tuning, in spikes a second; its tuning depth is '+p.k+' hertz and an arm reaches '+p.a+'° from the cell’s favourite direction, so the rate is r₀ + k cos '+p.a+'°: find the rate in hertz',
  (p,x)=>qa(x,Q(p.s*p.k,p.d)),
  (p,x)=>V_r27bio2(qa(x,Q(p.s*p.k,p.d)),[[qa(x,Q(p.k)),'the rate at the favourite is given, whatever the angle'],[qa(x,Q(-p.s*p.k,p.d)),'the cosine’s sign is turned round'],[Q(p.k),'the depth alone is given'],[qa(x,Q(p.k,2)),'the cosine of the angle is taken as a half']]),{par:1});
//@src
S('27·bio2.s_rest','27·bio2','hertz','a nerve cell at rest',()=>{ const n=pk([10,15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' records a nerve cell at '+AT()+' while nothing moves: it fires '+n+' times a second.'}; });
