/* 29·elec How Do You Steer a System to Rest? (electrical engineering, rung 29). Techniques: push-and-brake, shadow-price, reach,
   see-and-strip, rate-placing, estimating-twin, clear-in-n, sliding, cancel-and-step, index.
   Numbers from the page: from rest at x₀ with |u| ≤ 1 the fastest time is 2√x₀ (4 units away, 4 units of time); tanks draining at
   1 and 2 with one pump feeding both give the reach grid entries 1/2, 1/3, 1/4, that is 1/(a + b); both own rates at −2 give
   k₁ = 4, k₂ = 4, (λ + 2)²; the twin twice as quick, (λ + 4)², gives l₁ = 8, l₂ = 16; the sliding push reaches the line within
   |s₀|/(M − D). Pushes in metres a second each second, margins and distances are made-up cases.
   No link: the shadow-price technique gives a sign, not an amount; see-and-strip counts what survives in an answer, read off
   a grid, not worked from a number; clear-in-n is shown only at one reading a second (K = (1, 3/2)) and needs the whole grid;
   cancel-and-step cancels a curve in sin θ; the index is read off the constraints, not worked from a number. */
//@nl
const W_r29elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29elec=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const RT_r29elec=x=>{ if(!(x.p>0)) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* push-and-brake: from rest at x₀, push full half way and brake full half way, time 2√x₀ (push limit 1) */
nl('29·elec.brake',{cite:'the push-and-brake technique',mk:()=>({}),
  say:(p,x,nm)=>'a trolley obeys x′ = v, v′ = u with the push |u| ≤ 1 and no top speed; it starts at rest '+nm+' units from the mark: give the least time to bring it to rest at the mark',
  f:x=>{ const s=RT_r29elec(x); return s?G_r29elec(qm(Q(2),s)):null; },
  w:x=>{ const s=RT_r29elec(x); return W_r29elec(qm(Q(2),s),[['only the push half is timed, not the brake half',s],['the square root is left off',qm(Q(2),x)],['the time is taken as the distance, as at unit speed',x],['the push is taken to run the whole way and the brake the whole way back',qm(Q(4),s)]]); },
  ln:(x,p,r)=>'2√'+qs(x)+' = '+r});
/* reach: two tanks draining at rates a and b, one pump feeding both equally: reach grid entry ∫ e^(−(a+b)t) dt = 1/(a + b) */
nl('29·elec.grid',{cite:'the reach technique',mk:()=>({k:pick([1,2,3,Q(1,2)])}),
  say:(p,x,nm)=>'two tanks drain at rates '+nm+' and '+qs(Q(p.k))+', and one pump feeds both equally; give the reach grid’s entry that pairs the two tanks, the total over all time of e to the −(a + b)t',
  f:(x,p)=>x.p>0?G_r29elec(qd(Q(1),qa(x,Q(p.k)))):null,
  w:(x,p)=>W_r29elec(qd(Q(1),qa(x,Q(p.k))),[['the two rates are multiplied, not added',qd(Q(1),qm(x,Q(p.k)))],['the first tank’s own entry, 1 over twice its rate, is given',qd(Q(1),qm(Q(2),x))],['the sum is not turned over',qa(x,Q(p.k))],['the total is taken as one over the difference of the rates',qlt(Q(p.k),x)?qd(Q(1),qsub(x,Q(p.k))):null]]),
  ln:(x,p,r)=>'1 ÷ ('+qs(x)+' + '+qs(Q(p.k))+') = '+r});
/* rate-placing: both own rates of the trolley loop at −a: λ² + k₂λ + k₁ = (λ + a)², so k₁ = a², k₂ = 2a */
nl('29·elec.place',{cite:'the rate-placing technique',mk:()=>({g:pick([1,2])}),
  say:(p,x,nm)=>'a trolley x′ = v, v′ = u is pushed by u = −k₁x − k₂v, and both own rates of the loop are wanted at −r, where r is '+nm+'; match λ² + k₂λ + k₁ to the chosen polynomial and give '+(p.g===1?'k₁':'k₂'),
  f:(x,p)=>x.p>0?G_r29elec(p.g===1?qm(x,x):qm(Q(2),x)):null,
  w:(x,p)=>p.g===1?W_r29elec(qm(x,x),[['k₂ is given, twice the rate',qm(Q(2),x)],['the rate is not squared',x],['the rate is doubled before squaring',qm(Q(4),qm(x,x))],['the square is halved',qm(Q(1,2),qm(x,x))]])
    :W_r29elec(qm(Q(2),x),[['k₁ is given, the rate squared',qm(x,x)],['the 2 of the middle term is left out',x],['the gain is taken from the twin’s polynomial, twice as quick',qm(Q(4),x)],['the rate is halved',qm(Q(1,2),x)]]),
  ln:(x,p,r)=>'(λ + '+qs(x)+')² = λ² + 2·'+qs(x)+'λ + '+qs(x)+'²: '+(p.g===1?'k₁':'k₂')+' = '+r});
/* estimating-twin: twin rates at −2a, twice as quick as a loop at −a: (λ + 2a)², so l₁ = 4a, l₂ = 4a² */
nl('29·elec.twin',{cite:'the estimating-twin technique',mk:()=>({g:pick([1,2])}),
  say:(p,x,nm)=>'a trolley’s loop has both own rates at −r, where r is '+nm+', and its estimating twin, with error grid A − LC and characteristic polynomial λ² + l₁λ + l₂, is set twice as quick; give '+(p.g===1?'l₁':'l₂'),
  f:(x,p)=>x.p>0?G_r29elec(p.g===1?qm(Q(4),x):qm(Q(4),qm(x,x))):null,
  w:(x,p)=>p.g===1?W_r29elec(qm(Q(4),x),[['the twin is set at the loop’s rate, not twice it',qm(Q(2),x)],['l₂ is given',qm(Q(4),qm(x,x))],['the rate is doubled twice over',qm(Q(8),x)],['the twin is set 2 quicker, not twice as quick',qm(Q(2),qa(x,Q(2)))]])
    :W_r29elec(qm(Q(4),qm(x,x)),[['the twin is set at the loop’s rate, not twice it',qm(x,x)],['twice the square is taken, not the square of twice',qm(Q(2),qm(x,x))],['l₁ is given',qm(Q(4),x)],['the twin is set 2 quicker, not twice as quick',qm(qa(x,Q(2)),qa(x,Q(2)))]]),
  ln:(x,p,r)=>'(λ + 2·'+qs(x)+')²: '+(p.g===1?'l₁ = 4·'+qs(x):'l₂ = 4·'+qs(x)+'²')+' = '+r});
sd('29·elec.figures','29·elec','distances, rates and gains',()=>pick([Q(4),Q(9),Q(16),Q(1,4),Q(9,4),Q(1),Q(2),Q(3),Q(1,2),Q(3,2),Q(25),Q(36)]));
//@st
const SI_r29elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r29elec=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r29elec(v);
const V_r29elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29elec(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RS_r29elec=x=>{ if(!x||!(x.p>0)) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* push-and-brake: metres from the mark to seconds, 2√(x₀/a) for a push of at most a metres a second each second */
const WB_r29elec=(x,a)=>{ const s=RS_r29elec(qd(x,a)); return s?V_r29elec(qm(Q(2),s),[[s,'only the push half is timed, not the brake half'],[qm(Q(2),qd(x,a)),'the square root is left off'],[RS_r29elec(qm(x,a))?qm(Q(2),RS_r29elec(qm(x,a))):null,'the push is multiplied in, not divided'],[qm(Q(4),s),'the push is taken to run the whole way and the brake the whole way back']]):[]; };
T('29·elec.trolley','29·elec','metres','seconds','the push-and-brake technique',
  (q,c)=>{ const a=pk([Q(1),Q(4),Q(1,4),Q(9,4),Q(1,9)].filter(a=>{ const s=RS_r29elec(qd(q.v,a)); return s&&OK_r29elec(qm(Q(2),s))&&WB_r29elec(q.v,a).length===3; })); return a?{a}:null; },
  p=>'that is how far a trolley at rest stands from its mark on a straight rail; its motor pushes it at most '+qs(p.a)+' metres a second each second either way, with no top speed, and the fastest way to rest at the mark is full push half way and full brake half way, 2√(x₀ ÷ a) in all: find that time in seconds',
  (p,x)=>qm(Q(2),RS_r29elec(qd(x,p.a))),
  (p,x)=>WB_r29elec(x,p.a));
/* sliding: distance from the sliding line, s = v + cx, in metres a second, to the most seconds it takes to reach it, |s₀|/(M − D) */
const WL_r29elec=(x,M,D)=>V_r29elec(qd(x,Q(M-D)),[[qd(x,Q(M)),'the unknown push is left out of the margin'],[qd(x,Q(M+D)),'the unknown push is taken to help'],[qm(x,Q(M-D)),'the distance is multiplied by the margin']]);
T('29·elec.slide','29·elec','metres a second','seconds','the sliding technique',
  q=>{ const c=pk([[3,1],[5,1],[4,2],[6,2],[5,3],[3,2],[7,3],[9,5]].filter(([M,D])=>OK_r29elec(qd(q.v,Q(M-D)))&&WL_r29elec(q.v,M,D).length===3)); return c?{M:c[0],D:c[1]}:null; },
  p=>'that is how far a sliding trolley starts from its sliding line, s = v + cx, measured in metres a second; the push switches hard by the sign of s with size '+p.M+' metres a second each second, and the unknown friction is at most '+p.D+', so |s| falls at least at the margin between them: find the most seconds it takes to reach the line',
  (p,x)=>qd(x,Q(p.M-p.D)),
  (p,x)=>WL_r29elec(x,p.M,p.D));
//@src
S('29·elec.s_rail','29·elec','metres','a camera trolley on a rail',()=>{ const n=pk([1,4,9,16,25,36]), w=pk(WHO); return {v:Q(n),story:w+' sets a camera trolley at rest on a straight rail at '+AT()+': it stands '+n+(n===1?' metre':' metres')+' from its mark.'}; });
