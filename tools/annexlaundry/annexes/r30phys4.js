/* 30·phys4 How Do You Count Clicks You Can Trust? (nuclear and particles, rung 30). Techniques: agree-window, bounce-edge, ladder,
   call-line, divided-tail, places, balance. Numbers only from the page: chance pairs 2τR₁R₂ (200 and 150 a second, τ = 10⁻⁷ s), taken
   off by a delayed count; mc² = 511 keV, bump E/(1 + 2E/mc²), edge 2E²/(mc² + 2E) (662 keV: 184 and 478); 1173 + 1332 = 2505 keV;
   L_C = k√(2B), L_D = 2L_C + k²; activity = net ÷ (catch share × rays a decay × time), carried back by e^(λΔ) = 2 to the halvings
   (30 h at a half-life of 15 h: 4); places factor about the number of windows (200); missing = start + received − shipped − end
   (1000.0 + 500.0 − 480.0 − 1018.0 = 2.0), its squared spread the sum of the four squared spreads (2.0, 1.0, 1.5, 2.0: 11.25).
   Other rates, windows, energies and stocks are made-up cases; k = 2 or 3 in the call line is a case, the page's 1.645 being inexact.
   Electronvolt amounts stay in number links, the bounce energies counted in units of mc². No link: the divided-tail ratio e^(−s) and its tail sums are not exact. */
//@nl
const W3_r30phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* agree-window: chance pairs an hour, 2τR₁R₂ × 3600 */
nl('30·phys4.chance',{cite:'the agree-window technique',mk:()=>pick([{t:10,r:250},{t:5,r:250},{t:10,r:125},{t:1,r:500},{t:5,r:500},{t:2,r:250}]),
  say:(p,x,nm)=>'two counters click on their own '+nm+' and '+p.r+' times a second, and a box passes a pulse when both fire within '+p.t+' microseconds of each other; give the chance pairs it counts in an hour',
  f:(x,p)=>x&&x.p>0?qm(x,Q(2*p.t*p.r*3600,1000000)):null,
  w:(x,p)=>W3_r30phys4(qm(x,Q(2*p.t*p.r*3600,1000000)),[['the window is counted on one side only, τ not 2τ',qm(x,Q(p.t*p.r*3600,1000000))],['the window is counted twice on each side',qm(x,Q(4*p.t*p.r*3600,1000000))],['the two rates are added, not multiplied',qm(qa(x,Q(p.r)),Q(2*p.t*3600,1000000))],['the hour is taken as a minute',qm(x,Q(2*p.t*p.r*60,1000000))]]),
  ln:(x,p,r)=>'2τR₁R₂ × 3600 = 2 × '+p.t+' × 10⁻⁶ × '+qs(x)+' × '+p.r+' × 3600 = '+r});
/* agree-window: the true pairs are the count less the count with one counter delayed */
nl('30·phys4.net',{cite:'the agree-window technique',mk:()=>({d:pick([2,3,5,10,20])}),
  say:(p,x,nm)=>'a box counts '+nm+' agreeing pairs in a run, and the same run with one counter’s pulses delayed far past the window gives '+p.d+'; give the true pairs',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d?Q(n-p.d):null; },
  w:(x,p)=>W3_r30phys4(Q(x.p-p.d),[['the chance pairs are added, not taken off',Q(x.p+p.d)],['every agreeing pair is taken as true',x],['the delayed count is taken as the true pairs',Q(p.d)],['the chance pairs are taken off twice',Q(x.p-2*p.d)]]),
  ln:(x,p,r)=>'true = '+qs(x)+' − '+p.d+' = '+r});
/* bounce-edge: the bump from a ray turned straight back, E ÷ (1 + 2E/mc²), with E counted in units of mc² */
nl('30·phys4.bump',{cite:'the bounce-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'a ray carries '+nm+' times an electron’s rest energy mc² (511 keV) and is turned straight back off the bench before it enters the detector; give where its bump sits, in units of mc²',
  f:x=>x&&x.p>0?qd(x,qa(Q(1),qm(x,Q(2)))):null,
  w:x=>{ const r=qd(x,qa(Q(1),qm(x,Q(2)))); return W3_r30phys4(r,[['the shelf’s edge, what the electron takes, is given',qa(x,qn(r))],['the 2 is left off, as for a turn of a right angle',qd(x,qa(Q(1),x))],['the ray is taken to come back with half its energy',qd(x,Q(2))],['the whole peak is read',x]]); },
  ln:(x,p,r)=>'E′ = E ÷ (1 + 2E/mc²) = '+qs(x)+' ÷ (1 + 2 × '+qs(x)+') = '+r});
/* bounce-edge: the shelf's edge, 2E² ÷ (mc² + 2E), with E counted in units of mc² */
nl('30·phys4.edge',{cite:'the bounce-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'a ray carries '+nm+' times an electron’s rest energy mc² (511 keV), bounces once off an electron in the crystal and escapes; give the bounce edge, where the shelf ends, in units of mc²',
  f:x=>x&&x.p>0?qd(qm(Q(2),qm(x,x)),qa(Q(1),qm(x,Q(2)))):null,
  w:x=>{ const r=qd(qm(Q(2),qm(x,x)),qa(Q(1),qm(x,Q(2)))), b=qd(x,qa(Q(1),qm(x,Q(2)))); return W3_r30phys4(r,[['the bump, the ray turned back, is given',b],['a turn of a right angle is used, not straight back',qa(x,qn(qd(x,qa(Q(1),x))))],['the whole peak is read as the edge',x],['the 2 on top is left off',qd(qm(x,x),qa(Q(1),qm(x,Q(2))))]]); },
  ln:(x,p,r)=>'edge = 2E² ÷ (mc² + 2E) = 2 × '+qs(x)+'² ÷ (1 + 2 × '+qs(x)+') = '+r});
/* ladder: two rays that agree in time come from one fall down two levels, so the top level is their sum */
nl('30·phys4.ladder',{cite:'the ladder technique',mk:()=>({e:pick([100,122,136,150,200,250,300])}),
  say:(p,x,nm)=>'a whole peak at '+nm+' keV agrees in time far more often than chance with one at '+p.e+' keV; give the energy of the top level above the floor, in keV',
  f:(x,p)=>x&&x.p>0&&!qe(x,Q(p.e))?qa(x,Q(p.e)):null,
  w:(x,p)=>W3_r30phys4(qa(x,Q(p.e)),[['the energies are taken apart, not added',qe(x,Q(p.e))?null:(x.p>p.e*x.q?qa(x,Q(-p.e)):qa(Q(p.e),qn(x)))],['the ray kept in the sorter is taken as the top level',x],['the agreeing ray is taken as the top level',Q(p.e)],['the sum is halved',qd(qa(x,Q(p.e)),Q(2))]]),
  ln:(x,p,r)=>'top level = '+qs(x)+' + '+p.e+' = '+r});
/* call-line: the least sure amount from the call line, L_D = 2L_C + k² */
nl('30·phys4.least',{cite:'the call-line technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a screening fixes its call line at '+nm+' net counts with a factor k = '+p.k+' for its chance of error; give the least sure amount, in counts',
  f:(x,p)=>x&&x.p>0?qa(qm(x,Q(2)),Q(p.k*p.k)):null,
  w:(x,p)=>W3_r30phys4(qa(qm(x,Q(2)),Q(p.k*p.k)),[['the k² is left off',qm(x,Q(2))],['the call line is not doubled',qa(x,Q(p.k*p.k))],['k is added, not k²',qa(qm(x,Q(2)),Q(p.k))],['the call line itself is reported',x]]),
  ln:(x,p,r)=>'L_D = 2 × '+qs(x)+' + '+p.k+'² = '+r});
/* call-line: the call line k√(2B) for a blank of B counts */
nl('30·phys4.call',{cite:'the call-line technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a blank counted the same way as each sample gives '+nm+' counts, and the factor for the chance of error is k = '+p.k+'; give the call line, in net counts',
  f:(x,p)=>{ const n=wh(x), s=n?Math.round(Math.sqrt(2*n)):0; return n&&s*s===2*n?Q(p.k*s):null; },
  w:(x,p)=>{ const s=Math.round(Math.sqrt(2*x.p)); return W3_r30phys4(Q(p.k*s),[['the factor k is left out',Q(s)],['the blank is not doubled, as if it had no spread of its own',s%2===0?Q(p.k*s/2):null],['the root is forgotten',Q(2*p.k*x.p)],['the least sure amount is given',Q(2*p.k*s+p.k*p.k)]]); },
  ln:(x,p,r)=>'L_C = '+p.k+' × √(2 × '+qs(x)+') = '+r});
/* places: a bump's chance anywhere is about the places factor times its chance here */
nl('30·phys4.places',{cite:'the places technique',mk:()=>({n:pick([10,20,50,100,200])}),
  say:(p,x,nm)=>'a bump as big as one seen turns up by luck once in '+nm+' scans of one window, and it could have shown in any of '+p.n+' separate windows; give about once in how many scans it turns up somewhere',
  f:(x,p)=>x&&x.p>0&&x.p>p.n*x.q?qd(x,Q(p.n)):null,
  w:(x,p)=>W3_r30phys4(qd(x,Q(p.n)),[['the chance is judged where it was found',x],['the places are multiplied in, making it rarer',qm(x,Q(p.n))],['the places are taken off, not divided into it',qa(x,Q(-p.n))],['half the windows are counted',qd(x,Q(p.n/2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* balance: the missing amount's squared spread adds the four squared spreads */
nl('30·phys4.sq',{cite:'the balance technique',mk:()=>{ const c=pick([[2,1,Q(3,2)],[1,1,2],[2,2,1],[Q(1,2),1,1]]); return {a:Q(c[0]),b:Q(c[1]),c:Q(c[2])}; },
  say:(p,x,nm)=>'a plant’s books weigh the start with spread width '+qs(p.a)+' kg, what came in with '+qs(p.b)+' kg, what went out with '+qs(p.c)+' kg and the end with '+nm+' kg, all measured apart; give the squared spread of the missing amount, in square kilograms',
  f:(x,p)=>x&&x.p>0?qa(qa(qm(p.a,p.a),qm(p.b,p.b)),qa(qm(p.c,p.c),qm(x,x))):null,
  w:(x,p)=>W3_r30phys4(qa(qa(qm(p.a,p.a),qm(p.b,p.b)),qa(qm(p.c,p.c),qm(x,x))),[['the widths are added, not their squares',qa(qa(p.a,p.b),qa(p.c,x))],['the end is left out',qa(qa(qm(p.a,p.a),qm(p.b,p.b)),qm(p.c,p.c))],['the sum of the widths is squared',qm(qa(qa(p.a,p.b),qa(p.c,x)),qa(qa(p.a,p.b),qa(p.c,x)))],['the shipped squared spread is taken off, as its weight is',qa(qa(qm(p.a,p.a),qm(p.b,p.b)),qa(qn(qm(p.c,p.c)),qm(x,x)))]]),
  ln:(x,p,r)=>'σ² = '+qs(p.a)+'² + '+qs(p.b)+'² + '+qs(p.c)+'² + '+qs(x)+'² = '+r});
sd('30·phys4.counts','30·phys4','counts, energies and spreads',()=>pick([pick([2,8,18,32,50,72,98,128,200]),pick([1,2,3,Q(1,2),Q(3,2),5]),pick([100,200,400,600,1000,2000]),pick([20,30,47,96,145])]));
//@st
const EQ_r30phys4=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30phys4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30phys4(v)||EQ_r30phys4(v,r)||o.some(z=>EQ_r30phys4(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r30phys4=(a,b)=>qa(a,qm(b,Q(-1)));
/* call-line: a net count to decays a second, over catch share, rays a decay and the counting time */
const CS_r30phys4=[{e:Q(1,50),es:'1 in 50',y:Q(1),ys:'every',t:1000},{e:Q(1,20),es:'1 in 20',y:Q(1,2),ys:'half of',t:1000},{e:Q(1,10),es:'1 in 10',y:Q(4,5),ys:'four in five of',t:500},{e:Q(1,50),es:'1 in 50',y:Q(1,2),ys:'half of',t:2000},{e:Q(1,10),es:'1 in 10',y:Q(1),ys:'every',t:100},{e:Q(1,20),es:'1 in 20',y:Q(4,5),ys:'four in five of',t:250}];
const W_r30phys4_act=(p,x)=>{ const c=CS_r30phys4[p.i]; return V3_r30phys4(qd(x,qm(qm(c.e,c.y),Q(c.t))),[[qd(x,Q(c.t)),'the catch share and the rays a decay are left out'],[qd(x,qm(c.e,Q(c.t))),'the rays a decay are left out'],[qd(qm(x,qm(c.e,c.y)),Q(c.t)),'the count is multiplied by the shares, not divided'],[qd(x,qm(c.y,Q(c.t))),'the catch share is left out']]); };
T('30·phys4.act','30·phys4','counts','becquerels','the call-line technique',
  q=>{ const i=pk([0,1,2,3,4,5].filter(i=>{ const c=CS_r30phys4[i], r=qd(q.v,qm(qm(c.e,c.y),Q(c.t))); return nice(r)&&OK_r30phys4(r)&&W_r30phys4_act({i},q.v).length===3; })); return i==null?null:{i}; },
  p=>{ const c=CS_r30phys4[p.i]; return 'that is the net count of a ray from a soil sample counted for '+c.t.toLocaleString('en-US')+' seconds by a detector that catches '+c.es+' of the rays reaching it, the ray coming from '+c.ys+' the decays: find the decays a second, in becquerels'; },
  (p,x)=>{ const c=CS_r30phys4[p.i]; return qd(x,qm(qm(c.e,c.y),Q(c.t))); },W_r30phys4_act);
/* call-line: an activity when counted to the activity on the day the sample was dug, doubling once each half-life */
const W_r30phys4_dug=(p,x)=>V3_r30phys4(qm(x,Q(Math.pow(2,p.n))),[[qd(x,Q(Math.pow(2,p.n))),'it is carried forward, not back'],[qm(x,Q(p.n)),'it is multiplied by the number of half-lives'],[qm(x,Q(Math.pow(2,p.n+1))),'one halving too many is counted'],[qm(x,Q(2*p.n)),'each half-life is taken to add a doubling of the start']]);
T('30·phys4.dug','30·phys4','becquerels','becquerels','the call-line technique',
  q=>{ const c=pk([[30,15],[10,10],[24,8],[12,6],[6,2],[20,10]].filter(([d,h])=>{ const n=d/h, r=qm(q.v,Q(Math.pow(2,n))); return nice(r)&&OK_r30phys4(r)&&W_r30phys4_dug({n},q.v).length===3; })); return c?{d:c[0],h:c[1],n:c[0]/c[1]}:null; },
  p=>'that is the activity of a sample when it was counted, '+p.d+' hours after it was dug up, and the kind that gives the ray has a half-life of '+p.h+' hours: find the activity on the day it was dug, in becquerels',
  (p,x)=>qm(x,Q(Math.pow(2,p.n))),W_r30phys4_dug);
/* balance: kilograms on hand at the start to the missing amount of the period */
const W_r30phys4_books=(p,x)=>V3_r30phys4(Q(p.m),[[qa(Q(p.m),Q(2*p.s)),'what was shipped is added, not taken off'],[SUB_r30phys4(Q(p.m+2*p.s),Q(2*p.r)),'what came in and what went out are swapped'],[qa(Q(p.m),p.e),'the end stock is left out'],[SUB_r30phys4(Q(p.m),Q(p.r)),'what came in is left out']]);
T('30·phys4.books','30·phys4','kilograms','kilograms','the balance technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<200||q.v.p>20000) return null; const r=pk([100,200,300,500]), s=pk([80,150,250,400]), m=pk([1,2,3,4,5]); const e=Q(q.v.p+r-s-m); if(!(e.p>0)) return null; const o={r,s,m,e}; return W_r30phys4_books(o,q.v).length===3?o:null; },
  p=>'that is the uranium oxide on hand at a plant at the start of a period; '+p.r+' kg came in, '+p.s+' kg were shipped out and '+p.e.p.toLocaleString('en-US')+' kg are on hand at the end: find the missing amount, in kilograms',
  (p,x)=>SUB_r30phys4(SUB_r30phys4(qa(x,Q(p.r)),Q(p.s)),p.e),W_r30phys4_books,{par:1});
//@src
S('30·phys4.s_soil','30·phys4','counts','a soil sample’s net count',()=>{ const n=pk([100,200,400,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' counts a soil sample for a short-lived kind at '+AT()+', and after taking off the blank finds '+n.toLocaleString('en-US')+' net counts of its ray.'}; });
S('30·phys4.s_stock','30·phys4','kilograms','a plant’s opening stock',()=>{ const n=pk([500,800,1000,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' opens the books of a fuel plant at '+AT()+': '+n.toLocaleString('en-US')+' kilograms of uranium oxide on hand.'}; });
