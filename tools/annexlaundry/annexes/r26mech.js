/* 26·mech How Fast Do Swings Die Away? (mechanical engineering, rung 26). Techniques: damping-share, rubbing-brake, tap-sum,
   balance-rate, train-keeping, station-keeping.
   Numbers from the page: ζ = (f₂ − f₁)/(2f₀) = 0.076/4 = 0.019, Q = 1/(2ζ); a block on a spring of 100 N/m rubbed by 1 N has a dead band
   F/k = 10 mm, each half swing 2F/k less (95, −75, 55, −35, 15, stops at 5); a sudden load reads twice the slow stretch (20 kg to 40 kg);
   a share change in κ or I changes the period by half that share, times 86 400 s a day (0.02% gives 8.6 s); a rim of 200 mg with its
   mass at the edge; a base holds when μ(W − B) beats the sideways load; excess lift shared among the tethers (162 MN over 16).
   Spring stiffnesses, rubbing factors, tether counts and loads other than these are cases.
   No link: the log decrement δ = ln(h₀/hₙ)/n and ζ = δ/√(4π² + δ²) are logs and roots; train-keeping has no amount to carry; the heave
   periods 2π√(d/g) carry π; a load raised over a time leaves a sine over its angle. */
//@nl
const W_r26mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26mech=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* damping-share: the keeping number from the damping share, Q = 1/(2ζ) */
nl('26·mech.keep',{cite:'the damping-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a swinging structure has damping share ζ = '+nm+'; give its keeping number Q, one over twice the damping share',
  f:x=>x.p>0&&2*x.p<x.q?G_r26mech(qd(Q(1),qm(Q(2),x))):null,
  w:x=>W_r26mech(qd(Q(1),qm(Q(2),x)),[['the 2 is left off, so Q is taken as 1 over ζ',qd(Q(1),x)],['the 2 is put on top',qd(Q(2),x)],['ζ is halved, not turned over',qd(x,Q(2))]]),
  ln:(x,p,r)=>'Q = 1/(2ζ) = 1/(2 · '+qs(x)+') = '+r});
/* damping-share: from a steady shake, ζ = (f₂ − f₁)/(2f₀) */
nl('26·mech.width',{cite:'the damping-share technique',mk:()=>({f:pick([2,4,5,10,20])}),
  say:(p,x,nm)=>'a structure shaken at a slowly swept pace swings most at '+p.f+' swings a second, and the paces where the square of its swing is half its top are '+nm+' swings a second apart; give its damping share ζ',
  f:(x,p)=>x.p>0&&qf_r26mech(x)<p.f/2?G_r26mech(qd(x,Q(2*p.f))):null,
  w:(x,p)=>W_r26mech(qd(x,Q(2*p.f)),[['the 2 is left off',qd(x,Q(p.f))],['the width is halved twice',qd(x,Q(4*p.f))],['the peak pace is divided by the width',qd(Q(p.f),x)]]),
  ln:(x,p,r)=>'ζ = (f₂ − f₁)/(2f₀) = '+qs(x)+'/(2 · '+p.f+') = '+r});
function qf_r26mech(a){ return a.p/a.q; }
sd('26·mech.shares','26·mech','damping shares and widths of a peak',()=>pick([Q(1,10),Q(1,8),Q(1,6),Q(1,12),Q(1,4),Q(1,5),Q(1,2),Q(1,3),1]));
//@st
const SI_r26mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26mech=v=>!!v&&v.p>0&&v.q>=1&&SI_r26mech(v);
const NC_r26mech=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V_r26mech=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!(ok||OK_r26mech)(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26mech=v=>v.p/v.q;
const S_r26mech=(a,b)=>qa(a,qn(b));
/* rubbing-brake: steady rubbing F on a spring of k N/m gives a dead band F/k, in millimetres 1000F/k */
const WB_r26mech=(x,k)=>V_r26mech(qd(qm(x,Q(1000)),Q(k)),[[qd(x,Q(k)),'F/k is in metres and is not turned into millimetres'],[qd(qm(x,Q(2000)),Q(k)),'the dead band is taken as 2F/k, what a half swing loses'],[qd(qm(x,Q(4000)),Q(k)),'the dead band is taken as 4F/k, what a full swing loses'],[qd(Q(k),qm(x,Q(1000))),'k is divided by F, the share upside down']]);
T('26·mech.band','26·mech','newtons','millimetres','the rubbing-brake technique',
  q=>{ const v=F_r26mech(q.v); if(v<0.1||v>50) return null; const k=pk([50,100,200,250,500,1000].filter(k=>{ const r=qd(qm(q.v,Q(1000)),Q(k)); return OK_r26mech(r)&&F_r26mech(r)>=1&&F_r26mech(r)<=100&&WB_r26mech(q.v,k).length===3; })); return k?{k}:null; },
  p=>'that is the steady rubbing a bench puts on a block held by a spring of '+p.k+' newtons a metre, against the motion whatever the speed; the spring cannot overcome it anywhere within F/k of the centre: find how far that dead band reaches each side, in millimetres',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.k)),
  (p,x)=>WB_r26mech(x,p.k));
/* rubbing-brake: each half swing comes back 2F/k shorter */
const WS_r26mech=(x,b)=>V_r26mech(S_r26mech(x,Q(2*b)),[[S_r26mech(x,Q(b)),'only one dead band is taken off'],[S_r26mech(x,Q(4*b)),'a full swing’s loss, 4F/k, is taken off a half swing'],[qm(x,Q(1,2)),'the rubbing is taken to take a fixed share, half the swing, as a viscous brake does']]);
T('26·mech.shrink','26·mech','millimetres','millimetres','the rubbing-brake technique',
  (q,c)=>{ const v=F_r26mech(q.v); if(v<5||v>500) return null; const b=pk([1,2,5,10,20].filter(b=>v>3*b&&OK_r26mech(S_r26mech(q.v,Q(2*b)))&&WS_r26mech(q.v,b).length===3)); return b?{b}:null; },
  p=>'that is how far a block on a spring is pulled out and let go on a bench whose steady rubbing gives a dead band of F/k = '+p.b+' mm; each half swing is half a steady swing about a centre F/k on the far side: find how far out it swings on the other side, in millimetres',
  (p,x)=>S_r26mech(x,Q(2*p.b)),
  (p,x)=>WS_r26mech(x,p.b),{par:1});
/* rubbing-brake: it stops dead at the first turn inside the dead band, usually off centre */
const STOP_r26mech=(x,b,s)=>{ let a=x, prev=null, n=0; while(F_r26mech(a)>b&&n<12){ prev=a; const t=S_r26mech(a,Q(s*b)); a=t.p<0?qn(t):t; n++; } return n<12?{a,prev,n}:null; };
const WSTOP_r26mech=(x,b)=>{ const s=STOP_r26mech(x,b,2), w=STOP_r26mech(x,b,4); return s?V_r26mech(s.a,[[s.prev,'the last turn outside the dead band is taken as the stop'],[Q(b),'it is taken to stop at the edge of the dead band'],[w&&w.a,'each half swing is taken to lose 4F/k, a full swing’s loss'],[S_r26mech(x,Q(2*b)),'only the first half swing is worked']]):[]; };
T('26·mech.stop','26·mech','millimetres','millimetres','the rubbing-brake technique',
  (q,c)=>{ const v=F_r26mech(q.v); if(v<5||v>200) return null; const b=pk([2,5,10,20].filter(b=>{ const s=STOP_r26mech(q.v,b,2); return s&&s.n>=2&&s.n<=8&&s.a.p>0&&OK_r26mech(s.a)&&WSTOP_r26mech(q.v,b).length===3; })); return b?{b}:null; },
  p=>'that is how far a block on a spring is pulled out and let go on a bench whose steady rubbing gives a dead band of F/k = '+p.b+' mm; each half swing comes back 2F/k shorter, and it stops dead at the first turn within the dead band: find how far from the centre it stops, in millimetres',
  (p,x)=>STOP_r26mech(x,p.b,2).a,
  (p,x)=>WSTOP_r26mech(x,p.b));
/* tap-sum: a load put on suddenly swings to twice the slow stretch */
T('26·mech.sudden','26·mech','kilograms','kilograms','the tap-sum technique',
  q=>{ const v=F_r26mech(q.v); return v>=1&&v<=400&&OK_r26mech(qm(q.v,Q(2)))?{}:null; },
  ()=>'that is what a load reads on a platform scale when it is lowered slowly; set down just touching the platform and let go, the spring moves as F₀/k(1 − cos ωt): find the needle’s top reading in kilograms',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r26mech(qm(x,Q(2)),[[x,'a load let go is taken to read its weight at once'],[qm(x,Q(4)),'the swing about the slow stretch is doubled again'],[qm(x,Q(3,2)),'the swing is taken to go half again past the slow reading']]));
/* balance-rate: a share change in κ or I changes the period by half that share; times 86 400 s it is the seconds a day */
const WG2_r26mech=x=>V_r26mech(qm(x,Q(432)),[[qm(x,Q(864)),'the half is forgotten, so the period is taken to change by the whole share'],[qm(x,Q(216)),'the half is taken twice'],[qm(x,Q(18)),'an hour of 3,600 seconds is used, not a day']]);
T('26·mech.gain','26·mech','percent','seconds','the balance-rate technique',
  q=>{ const v=F_r26mech(q.v); return v>0&&v<=2&&OK_r26mech(qm(q.v,Q(432)))&&WG2_r26mech(q.v).length===3?{}:null; },
  ()=>'that is the share by which a watch’s hairspring is made stiffer, or its balance’s spin sum smaller; the period 2π√(I/κ) shortens by half that share, and a day is 86,400 seconds: find the seconds the watch gains a day',
  (p,x)=>qm(x,Q(432)),
  (p,x)=>WG2_r26mech(x));
/* balance-rate: milligrams taken off a rim whose mass sits at its edge give the same share off I */
const WR_r26mech=(x,M)=>V_r26mech(qd(qm(x,Q(100)),Q(M)),[[x,'the milligrams filed off are read as the percent'],[qd(qm(x,Q(50)),Q(M)),'the half for the period is taken here already'],[qd(qm(x,Q(200)),Q(M)),'the share is doubled, as if I went as the mass squared']],NC_r26mech);
T('26·mech.rim','26·mech','milligrams','percent','the balance-rate technique',
  q=>{ const v=F_r26mech(q.v); if(v<=0||v>10) return null; const M=pk([100,200,250,400,500].filter(M=>NC_r26mech(qd(qm(q.v,Q(100)),Q(M)))&&WR_r26mech(q.v,M).length===3)); return M?{M}:null; },
  p=>'that is the mass filed off the timing screws at the edge of a balance rim of '+p.M+' mg, with all its mass at the edge, so its spin sum I falls by the same share as its mass: find that share in percent',
  (p,x)=>qd(qm(x,Q(100)),Q(p.M)),
  (p,x)=>WR_r26mech(x,p.M));
/* station-keeping: a base on the seabed holds against a sideways load up to μ(W − B) */
const WG_r26mech=(x,m)=>V_r26mech(qm(x,m),[[qd(x,m),'the weight is divided by the rubbing factor'],[x,'the rubbing factor is left out'],[qm(x,qa(Q(1),qn(m))),'the rubbing factor is taken from 1']]);
T('26·mech.grip','26·mech','kilonewtons','kilonewtons','the station-keeping technique',
  q=>{ const v=F_r26mech(q.v); if(v<10||v>500000) return null; const m=pk([Q(1,2),Q(3,5),Q(2,5),Q(3,4)].filter(m=>OK_r26mech(qm(q.v,m))&&WG_r26mech(q.v,m).length===3)); return m?{m}:null; },
  p=>'that is the weight less the lift of a concrete base standing on the seabed, and the seabed rubs with a factor μ = '+qs(p.m)+': find the largest sideways storm load it holds against, in kilonewtons',
  (p,x)=>qm(x,p.m),
  (p,x)=>WG_r26mech(x,p.m));
/* station-keeping: the excess lift of a tethered hull is shared among its tethers */
const WT_r26mech=(x,n)=>V_r26mech(qd(x,Q(n)),[[x,'each tether is taken to carry the whole excess lift'],[qd(x,Q(2*n)),'the tethers are taken to pull from both ends, halving it again'],[qd(x,Q(n/2)),'the tethers are counted in pairs']]);
T('26·mech.tether','26·mech','kilonewtons','kilonewtons','the station-keeping technique',
  q=>{ const v=F_r26mech(q.v); if(v<100||v>900000) return null; const n=pk([4,6,8,12,16].filter(n=>OK_r26mech(qd(q.v,Q(n)))&&WT_r26mech(q.v,n).length===3)); return n?{n}:null; },
  p=>'that is the excess lift of a hull made lighter than the water it displaces, ρgV less its weight, and it is pulled down by '+p.n+' taut tethers sharing it evenly: find the pull in each tether, in kilonewtons',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>WT_r26mech(x,p.n));
//@src
S('26·mech.s_rub','26·mech','newtons','a block rubbing on a bench',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' pulls a block along a bench with a spring balance at '+AT()+': it rubs with a steady '+n+' newtons.'}; });
S('26·mech.s_pull','26·mech','millimetres','a block pulled out on a spring',()=>{ const n=pk([45,55,65,75,85,95]), w=pk(WHO); return {v:Q(n),story:w+' pulls a block on a spring out from its centre on a bench at '+AT()+': '+n+' mm.'}; });
S('26·mech.s_file','26·mech','milligrams','a balance rim lightened',()=>{ const n=pk([Q(1,2),Q(1),Q(2),Q(1,4)]), w=pk(WHO); return {v:n,story:w+' files the timing screws of a watch balance at '+AT()+', taking off '+String(n.p/n.q)+' mg.'}; });
