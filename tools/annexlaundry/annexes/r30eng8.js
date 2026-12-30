/* 30·eng8 How Does a Material’s Spread Set a Circuit’s Limit? (engineering, rung 30). Techniques: rating-band, two-gap, tracking,
   coordination. Numbers only from the page: shear pins average 4.0 kN, width 0.2 kN; below 3.6 kN, 2 widths, about one in 44; past
   4.6 kN, 3 widths, about one in 740 (the bell is even, so 3 widths below is one in 740 too); load 2.8 width 0.3, gearbox 6.0 width 0.4;
   Var(G − W) = Var G + Var W − 2 Cov(G, W), 0.5 − 2 × 0.16 = 0.18; two independent paths each missing 0.01 miss together 0.0001;
   a 10 A branch fuse and a main fuse, gap over the root of the sum of squared widths. The widths 0.9 and 1.2 A, 0.6 and 0.8 kN and the
   other averages are made-up cases chosen so the root comes out exact.
   No link: the shares Φ(−β) themselves are read from a table of the bell, not computed, and most β here are irrational roots. */
//@nl
const W3_r30eng8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* coordination: two independent trip paths, one missing once in n and the other once in m, miss together once in n × m */
nl('30·eng8.both',{cite:'the coordination technique',mk:()=>({m:pick([10,20,50,100])}),
  say:(p,x,nm)=>'a trip has two independent paths, either enough alone; one misses once in '+nm+' faults and the other once in '+p.m+'; give the trip is missed once in how many faults',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.m<=999?Q(n*p.m):null; },
  w:(x,p)=>{ const n=x.p, m=p.m; return W3_r30eng8(Q(n*m),[['the two counts are added, not multiplied',Q(n+m)],['only the better path is counted',Q(Math.max(n,m))],['the chances of missing are added, as if either miss lost the trip',Q(n*m,n+m)],['only the weaker path is counted',Q(Math.min(n,m))]]); },
  ln:(x,p,r)=>'both miss: 1/'+qs(x)+' × 1/'+p.m+' = 1/'+r+', once in '+r});
/* two-gap: the safety index is the gap between two averages over the root of the sum of their squared widths */
nl('30·eng8.beta',{cite:'the two-gap technique',mk:()=>pick([{a:'0.3',b:'0.4',c:Q(1,2),s:Q(7,10),q:Q(1,4)},{a:'0.6',b:'0.8',c:Q(1),s:Q(7,5),q:Q(1)},{a:'0.9',b:'1.2',c:Q(3,2),s:Q(21,10),q:Q(9,4)}]),
  say:(p,x,nm)=>'the averages of a working load and a weak link are '+nm+' kN apart, and their bands have widths '+p.a+' kN and '+p.b+' kN; give the safety index, the gap over the root of the sum of the squared widths',
  f:(x,p)=>qpos(x)?qd(x,p.c):null,
  w:(x,p)=>W3_r30eng8(qd(x,p.c),[['the widths are added straight',qd(x,p.s)],['the squared widths are added and the root is not taken',qd(x,p.q)],['the widths are left out and the gap read as the index',x],['the gap is multiplied by the root, not divided',qm(x,p.c)]]),
  ln:(x,p,r)=>'β = '+qs(x)+' ÷ √('+p.a+'² + '+p.b+'²) = '+qs(x)+' ÷ '+qs(p.c)+' = '+r});
/* tracking: Var(G − W) = Var G + Var W − 2 Cov(G, W) */
nl('30·eng8.var',{cite:'the tracking technique',mk:()=>pick([{v:9,c:4},{v:16,c:9},{v:9,c:16},{v:25,c:9},{v:16,c:16}]),
  say:(p,x,nm)=>'a guarded part’s strength has variance '+nm+' and the weak link that guards it variance '+p.v+', in hundredths of a square kilonewton, and since the same heat moves both their covariance is '+p.c+'; give the variance of the margin between them, in the same hundredths',
  f:(x,p)=>{ const r=qsub(qa(x,Q(p.v)),Q(2*p.c)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r30eng8(qsub(qa(x,Q(p.v)),Q(2*p.c)),[['the drift they share is left out',qa(x,Q(p.v))],['the covariance is added, as if they drifted apart',qa(qa(x,Q(p.v)),Q(2*p.c))],['the 2 is dropped from the covariance',qsub(qa(x,Q(p.v)),Q(p.c))],['the variances are taken apart, as the averages are',qsub(x,Q(p.v))]]),
  ln:(x,p,r)=>'Var(G − W) = '+qs(x)+' + '+p.v+' − 2 × '+p.c+' = '+r});
sd('30·eng8.counts','30·eng8','faults, gaps and variances',()=>pick([2,3,4,5,6,9,10,16,20,25,36,50]));
//@st
const EQ_r30eng8=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30eng8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30eng8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30eng8(v)||EQ_r30eng8(v,r)||o.some(z=>EQ_r30eng8(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r30eng8=(a,b)=>qa(a,qn(b));
/* rating-band: the average force of a batch of weak links to the force k widths below it */
const W_r30eng8_edge=(p,x)=>V3_r30eng8(sub_r30eng8(x,qm(Q(p.k),p.s)),[[qa(x,qm(Q(p.k),p.s)),'the edge above the average is given, past which as many hold'],[sub_r30eng8(x,p.s),'one width is taken off, whatever the count of widths'],[sub_r30eng8(x,qm(Q(2*p.k),p.s)),'the band is taken as twice as wide'],[x,'the rating is taken as the average alone']]);
T('30·eng8.edge','30·eng8','kilonewtons','kilonewtons','the rating-band technique',
  q=>{ const c=pk([[2,Q(1,10)],[2,Q(1,5)],[3,Q(1,10)],[3,Q(1,5)],[2,Q(1,2)],[3,Q(1,2)],[2,Q(1)],[3,Q(1)],[2,Q(2)],[3,Q(2)]].filter(([k,s])=>{ const r=sub_r30eng8(q.v,qm(Q(k),s)); return qf(q.v)<=900&&qf(r)>=0.5&&nice(r)&&OK_r30eng8(r)&&W_r30eng8_edge({k,s},q.v).length===3; })); return c?{k:c[0],s:c[1]}:null; },
  p=>'that is the average force at which a batch of shear pins gives way, the pins scattering as a bell of spread width '+String(p.s.p/p.s.q)+' kN; about one pin in '+(p.k===2?'44':'740')+' shears below the force '+p.k+' widths under the average: find that force in kilonewtons',
  (p,x)=>sub_r30eng8(x,qm(Q(p.k),p.s)),W_r30eng8_edge,{par:1});
/* coordination: a branch fuse's average blowing current to the average the main fuse upstream needs, widths 0.9 A and 1.2 A, root 1.5 A */
const W_r30eng8_main=(p,x)=>V3_r30eng8(qa(x,Q(3*p.b,2)),[[qa(x,Q(21*p.b,10)),'the two widths are added straight, 2.1 A'],[qa(x,Q(p.b)),'the widths are left out, and the index read as amps'],[qa(x,Q(9*p.b,4)),'the squared widths are added and the root is not taken'],[sub_r30eng8(x,Q(3*p.b,2)),'the main is set below the branch fuse']]);
T('30·eng8.main','30·eng8','amps','amps','the coordination technique',
  q=>{ const b=pk([2,3,4,6].filter(b=>{ const r=qa(q.v,Q(3*b,2)); return qf(q.v)>=1&&qf(q.v)<=400&&nice(r)&&OK_r30eng8(r)&&W_r30eng8_main({b},q.v).length===3; })); return b?{b}:null; },
  p=>'that is the average current at which a branch fuse blows, its band of width 0.9 A, and the main fuse upstream has a band of width 1.2 A; for the main to go first almost never, its average sits '+p.b+' times the root of the sum of the squared widths above the branch fuse’s: find the main fuse’s average in amps',
  (p,x)=>qa(x,Q(3*p.b,2)),W_r30eng8_main,{par:1});
//@src
S('30·eng8.s_pins','30·eng8','kilonewtons','a batch of shear pins',()=>{ const n=pk([3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' tests a batch of shear pins at '+AT()+': on average a pin shears at '+n+' kilonewtons.'}; });
S('30·eng8.s_fuse','30·eng8','amps','a branch fuse',()=>{ const n=pk([6,10,16,20,32]), w=pk(WHO); return {v:Q(n),story:w+' reads the tests of a batch of branch fuses at '+AT()+': on average they blow at '+n+' amps.'}; });
