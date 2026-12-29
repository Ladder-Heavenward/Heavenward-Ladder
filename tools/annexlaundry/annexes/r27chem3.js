/* 27·chem3 What Happens When Two Rates Pull Against Each Other? (chemistry, rung 27). Techniques: settling, sag-grid, drain,
   pair-sticking, dilution, swing. Numbers only from the page: 1/τ = k_f + k_r and k_f = K k_r (τ = 50 μs, K = 4 give 4000 and 16 000
   a second); for equal rates the worst gap comes at t = (1 − D₀/L₀)/k (2.25 days); the rest κ/(κ + F/V) of full (κ = 2, F/V = 3,
   60 gives 24 mg/L); clumps 1/N = 1/N₀ + kt, so N₀/(1 + τ), and at τ = 1 the sizes N₀/4, N₀/8, N₀/16, …; a barrier letting one meeting
   in W stick makes clearing W times slower; ring share E/(E + c), and a share s needs c ≤ E(1 − s)/s; the swing sets in past
   b = 1 + a². Other rates, levels and counts are made-up cases.
   All techniques linked. */
//@nl
const W_r27chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r27chem3=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* settling: one over the settling time is k_f + k_r, and k_f = K k_r, so k_r = (1/τ)/(1 + K) */
nl('27·chem3.settle',{cite:'the settling technique',mk:()=>({K:pick([1,2,3,4,5,9]),f:pick([0,1])}),
  say:(p,x,nm)=>'a mixture knocked off balance settles back with one over its settling time equal to '+nm+' a second, and its balance ratio is '+p.K+'; give the '+(p.f?'forward':'backward')+' rate constant, a second',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(qm(x,Q(p.f?p.K:1)),Q(1+p.K)); return OK_r27chem3(v)?v:null; },
  w:(x,p)=>W_r27chem3(qd(qm(x,Q(p.f?p.K:1)),Q(1+p.K)),[['the gap is taken to fade at one rate alone',x],[p.f?'the backward constant is given':'the forward constant is given',qd(qm(x,Q(p.f?1:p.K)),Q(1+p.K))],['the sum is divided by the ratio, not one more than it',qd(qm(x,Q(p.f?p.K:1)),Q(p.K))]]),
  ln:(x,p,r)=>'k_f + k_r = '+qs(x)+', k_f = '+p.K+' k_r: '+(p.f?'k_f = '+p.K+' × ':'k_r = ')+qs(x)+' ÷ '+(1+p.K)+' = '+r});
/* pair-sticking: after a time τ/(kN₀) the count of clumps is N₀/(1 + τ) */
nl('27·chem3.clumps',{cite:'the pair-sticking technique',mk:()=>({t:pick([1,2,3,4])}),
  say:(p,x,nm)=>'muddy water starts with '+nm+' fine grains in a drop, and every meeting of two clumps sticks with one rate constant k; give the clumps left after a time '+(p.t===1?'1/(kN₀)':p.t+'/(kN₀)'),
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,Q(1+p.t)); return OK_r27chem3(v)?v:null; },
  w:(x,p)=>W_r27chem3(qd(x,Q(1+p.t)),[['the count is taken to halve at every step of 1/(kN₀)',qd(x,Q(Math.pow(2,p.t)))],['the 1 is left out',qd(x,Q(p.t))],['the meetings are taken as pairs gone',qd(x,Q(2+p.t))],['the clumps are taken to fall in a straight line',p.t<1?qsub(x,qm(x,Q(p.t))):null]]),
  ln:(x,p,r)=>'1/N = 1/N₀ + kt: N = '+qs(x)+' ÷ (1 + '+p.t+') = '+r});
/* pair-sticking: at τ = 1 the j-clumps number N₀/2^(j+1) */
nl('27·chem3.sizes',{cite:'the pair-sticking technique',mk:()=>({j:pick([1,2,3])}),
  say:(p,x,nm)=>'muddy water starts with '+nm+' fine grains in a drop, every meeting sticking with one rate constant k; after a time 1/(kN₀), so τ = 1, give the clumps of '+(p.j===1?'single grains':p.j===2?'two grains':'three grains')+', from the geometric row N₀τ^(j−1)/(1 + τ)^(j+1)',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,Q(Math.pow(2,p.j+1))); return OK_r27chem3(v)?v:null; },
  w:(x,p)=>W_r27chem3(qd(x,Q(Math.pow(2,p.j+1))),[['the power is j, not j + 1',qd(x,Q(Math.pow(2,p.j)))],['the count of all clumps is given',qd(x,Q(2))],['the power is j + 2',qd(x,Q(Math.pow(2,p.j+2)))]]),
  ln:(x,p,r)=>qs(x)+' × 1 ÷ 2^'+(p.j+1)+' = '+r});
/* dilution: at a level r times the own-end strength the ring share is 1/(1 + r) */
nl('27·chem3.ring',{cite:'the dilution technique',mk:()=>({}),
  say:(p,x,nm)=>'a long molecule with a reactive group at each end can bite its own tail or grab another, and its level is '+nm+' times its own-end strength E; give the share that closes into rings',
  f:x=>{ if(!qpos(x)) return null; const v=qd(Q(1),qa(Q(1),x)); return OK_r27chem3(v)?v:null; },
  w:x=>W_r27chem3(qd(Q(1),qa(Q(1),x)),[['the chain share is given',qd(x,qa(Q(1),x))],['the 1 below is left out',qd(Q(1),x)],['a higher level is taken to help the ring',qd(x,qa(Q(1),x))],['the two ways are taken to split evenly',Q(1,2)]]),
  ln:(x,p,r)=>'E ÷ (E + '+qs(x)+'E) = 1 ÷ (1 + '+qs(x)+') = '+r});
/* dilution: a wanted ring share s needs a level at most E(1 − s)/s */
nl('27·chem3.dilute',{cite:'the dilution technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring is wanted from a long molecule that can bite its own tail or grab another, with a ring share of '+nm+'; give the highest level, as a multiple of the own-end strength E, that gives it',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const v=qd(qsub(Q(1),x),x); return OK_r27chem3(v)?v:null; },
  w:x=>W_r27chem3(qd(qsub(Q(1),x),x),[['the ratio is turned upside down',qd(x,qsub(Q(1),x))],['the share is taken as the level',x],['the chain share is given',qsub(Q(1),x)]]),
  ln:(x,p,r)=>'c ≤ E(1 − '+qs(x)+')/'+qs(x)+' = '+r+'E'});
/* swing: the rest of the fed scheme gives way to a swing once b passes 1 + a² */
nl('27·chem3.swing',{cite:'the swing technique',mk:()=>({}),
  say:(p,x,nm)=>'a fed reaction x′ = a − (b + 1)x + x²y, y′ = bx − x²y has its store held at a = '+nm+'; the tangent grid’s middle sum is b − 1 − a²: give the value of b past which the rest gives way to a swing',
  f:x=>{ if(!qpos(x)) return null; const v=qa(Q(1),qm(x,x)); return OK_r27chem3(v)?v:null; },
  w:x=>W_r27chem3(qa(Q(1),qm(x,x)),[['a is not squared',qa(Q(1),x)],['the 1 is left out',qm(x,x)],['the determinant is taken as the test',qm(x,x)],['the 1 is taken off, not added',qpos(qsub(qm(x,x),Q(1)))?qsub(qm(x,x),Q(1)):null]]),
  ln:(x,p,r)=>'b − 1 − '+qs(x)+'² = 0: b = 1 + '+qs(qm(x,x))+' = '+r});
sd('27·chem3.counts','27·chem3','rates, grain counts, levels and shares',()=>pick([pick([100,200,400,600,1000,2000]),pick([16,32,48,64,96]),pick([Q(1,2),Q(1,3),Q(3,4),Q(9,10),2,3]),pick([1,2,3,Q(1,2)])]));
//@st
const SI_r27chem3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r27chem3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27chem3(v)&&qf(v)<=99999;
const V_r27chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r27chem3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r27chem3=(a,b)=>qa(a,qn(b));
/* drain: the most the water can hold to the level a drained tank rests at, κ/(κ + F/V) of it */
T('27·chem3.drain','27·chem3','milligrams a litre','milligrams a litre','the drain technique',
  q=>{ const o=[]; [1,2,3,4].forEach(k=>[1,2,3,4,6].forEach(w=>{ if(OKS_r27chem3(qm(q.v,Q(k,k+w)))) o.push({k,w}); })); return o.length?pk(o):null; },
  p=>'that is the most the water in a stirred tank of limestone chips can hold; the chips dissolve at '+p.k+' an hour times the gap below it, and the flow through drains the tank at '+p.w+' an hour, its flow over its volume: find the level where the tank rests, in milligrams a litre',
  (p,x)=>qm(x,Q(p.k,p.k+p.w)),
  (p,x)=>V_r27chem3(qm(x,Q(p.k,p.k+p.w)),[[qm(x,Q(p.w,p.k+p.w)),'the drained share is given'],[x,'the tank is taken to fill to the most it can hold'],[qm(x,Q(p.k,p.w)),'the dissolving rate is put over the draining rate alone']]));
/* pair-sticking: seconds for the clumps to halve, to the time when a charge barrier lets one meeting in W stick */
T('27·chem3.barrier','27·chem3','seconds','seconds','the pair-sticking technique',
  q=>{ const W=pk([2,5,10,20,100].filter(W=>OKS_r27chem3(qm(q.v,Q(W))))); return W?{W}:null; },
  p=>'that is how long the clumps in a muddy water take to halve when every meeting sticks; with the charge cloud left thick only one meeting in '+p.W+' sticks, which divides the rate constant by '+p.W+': find the time to halve now, in seconds',
  (p,x)=>qm(x,Q(p.W)),
  (p,x)=>V_r27chem3(qm(x,Q(p.W)),[[qd(x,Q(p.W)),'the barrier is taken to speed the clearing'],[qm(x,Q(p.W*p.W)),'the barrier is counted twice, once for each clump'],[qa(x,Q(p.W)),'the barrier is taken to add seconds, not multiply them']]));
/* sag-grid: oxygen still needed L₀ to the day of the worst gap when the two rates are equal, (1 − D₀/L₀)/k */
T('27·chem3.sag','27·chem3','milligrams a litre','days','the sag-grid technique',
  (q,c)=>{ const o=[]; [1,2,3].forEach(d=>[Q(1,5),Q(2,5),Q(1,4),Q(1,2)].forEach(k=>{ if(qf(q.v)>d){ const v=qd(SB_r27chem3(Q(1),qd(Q(d),q.v)),k); if(OKS_r27chem3(v)) o.push({d,k}); } })); return o.length?pk(o):null; },
  p=>'that is the oxygen still needed by the waste just below an outfall; the river starts '+p.d+' milligrams a litre short of full, and the waste uses oxygen and the air puts it back at the same rate, '+qs(p.k)+' a day, so the gap is (D₀ + kL₀t)e^(−kt): find the day of the worst gap, (1 − D₀/L₀)/k',
  (p,x)=>qd(SB_r27chem3(Q(1),qd(Q(p.d),x)),p.k),
  (p,x)=>V_r27chem3(qd(SB_r27chem3(Q(1),qd(Q(p.d),x)),p.k),[[qd(Q(1),p.k),'the starting gap is left out'],[qd(qa(Q(1),qd(Q(p.d),x)),p.k),'the starting gap is added, not taken off'],[qm(SB_r27chem3(Q(1),qd(Q(p.d),x)),p.k),'the rate is multiplied, not divided'],[qd(SB_r27chem3(x,Q(p.d)),p.k),'the gap is taken off without dividing by the oxygen needed']]));
//@src
S('27·chem3.s_bod','27·chem3','milligrams a litre','waste below an outfall',()=>{ const n=pk([5,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' tests the river just below a works outfall at '+AT()+': the waste will need '+n+' milligrams a litre of oxygen.'}; });
S('27·chem3.s_lime','27·chem3','milligrams a litre','the most a water can hold',()=>{ const n=pk([30,40,60,80,90]), w=pk(WHO); return {v:Q(n),story:w+' finds for a softening tank at '+AT()+' that the water can hold at most '+n+' milligrams a litre of the dissolved stone.'}; });
