/* 17·chem10 Why Must a New Crystal or Drop Grow Past a Size Before It Lasts? (chemistry, rung 17). Techniques: yield, over-fullness,
   hill, small-drop, cloud-drop, ripening. Numbers only from the page: sugar about 480 g per 100 g of water near boiling and 200 g at
   room temperature, 450 g dissolved hot; over-fullness S = held ÷ held at saturation; the smallest seed that grows s* = 4σ/g, halved
   when the bulk gain doubles; a drop’s vapour rise goes as one over its radius (a hundred times wider, a hundredth the rise);
   r³ rising in a straight line with time (0.30 µm to 0.40 µm in 30 days). Radii and seed sides below are made-up cases.
   No link: the over-fullness energy RT ln S is exact only at S = 1, where it is 0; cloud-drop’s peak r* = √(3B/A) and its
   0.15% are not exact rationals. */
//@nl
const W_r17chem10=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* over-fullness: grams dissolved in 100 g of water over the 200 g the water holds at room temperature */
nl('17·chem10.over',{cite:'the over-fullness technique',mk:()=>({h:pick([450,480,360])}),
  say:(p,x,nm)=>'a solution holds '+p.h+' g of a solid in 100 g of water, and at its temperature 100 g of water holds '+nm+' g at saturation; give its over-fullness',
  f:(x,p)=>{ const n=wh(x); return n&&n>=30&&n<=999?qd(Q(p.h),x):null; },
  w:(x,p)=>W_r17chem10(qd(Q(p.h),x),[['saturation is set over what is held',qd(x,Q(p.h))],['the excess over saturation is given, not the ratio',qlt(x,Q(p.h))?qsub(Q(p.h),x):null],['the excess is set over saturation, one too little',qlt(x,Q(p.h))?qd(qsub(Q(p.h),x),x):null]]),
  ln:(x,p,r)=>'S = '+p.h+' ÷ '+qs(x)+' = '+r});
/* ripening: the radius cubed rises in proportion to time, so the days to a third size scale by the rise of r³ */
nl('17·chem10.ripen',{cite:'the ripening technique',mk:()=>pick([{a:1,b:2,c:4},{a:1,b:2,c:3},{a:2,b:4,c:6},{a:3,b:6,c:9}]),
  say:(p,x,nm)=>'the average drop in a clouded drink took '+nm+' days to grow from '+p.a/10+' µm to '+p.b/10+' µm in radius, and ripening makes the radius cubed rise in proportion to time; give the days from the start until the average radius reaches '+p.c/10+' µm',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=999?qm(x,Q(p.c*p.c*p.c-p.a*p.a*p.a,p.b*p.b*p.b-p.a*p.a*p.a)):null; },
  w:(x,p)=>W_r17chem10(qm(x,Q(p.c*p.c*p.c-p.a*p.a*p.a,p.b*p.b*p.b-p.a*p.a*p.a)),[['the radius itself is taken to rise in proportion to time',qm(x,Q(p.c-p.a,p.b-p.a))],['the radius cubed is counted from 0, not from the start',qm(x,Q(p.c*p.c*p.c,p.b*p.b*p.b))],['the radius squared is used, not cubed',qm(x,Q(p.c*p.c-p.a*p.a,p.b*p.b-p.a*p.a))],['only the days after the measured stretch are given',qm(x,Q(p.c*p.c*p.c-p.b*p.b*p.b,p.b*p.b*p.b-p.a*p.a*p.a))]]),
  ln:(x,p,r)=>qs(x)+' · ('+p.c+'³ − '+p.a+'³)/('+p.b+'³ − '+p.a+'³) = '+r});
sd('17·chem10.grams','17·chem10','grams dissolved and days of ripening',()=>pick([pick([90,120,150,180,200,225,240,300]),pick([7,14,21,28,30])]));
//@st
const D4_r17chem10=v=>{ if(!v||!(v.p>0)) return false; let q=v.q; while(q%2===0) q/=2; while(q%5===0) q/=5; if(q!==1) return false; const x=v.p/v.q; return Math.abs(Number(x.toPrecision(4))-x)<=1e-9*x; };
const N4_r17chem10=v=>nice(v)&&D4_r17chem10(v);
const V_r17chem10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!D4_r17chem10(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17chem10=a=>a.p/a.q;
/* yield: sugar dissolved hot in w grams of water to the most that can crystallise on cooling, less 200 g per 100 g of water */
T('17·chem10.yield','17·chem10','grams','grams','the yield technique',
  (q,c)=>{ const v=F_r17chem10(q.v); const w=100; return v>2*w&&v<=4.8*w&&N4_r17chem10(qa(q.v,Q(-2*w)))?{w}:null; },
  p=>'that is the sugar dissolved in '+p.w+' g of near-boiling water; water at room temperature holds about 200 g of sugar per 100 g, and what it still holds stays dissolved: find the most sugar that can crystallise on cooling, in grams',
  (p,x)=>qa(x,Q(-2*p.w)),
  (p,x)=>V_r17chem10(qa(x,Q(-2*p.w)),[[x,'all that was dissolved is taken to come out'],[Q(2*p.w),'what stays dissolved is given instead'],[qd(qa(x,Q(-2*p.w)),x),'the yield’s share of the sugar is given instead of its grams'],[qa(qm(x,Q(-1)),Q(Math.round(4.8*p.w))),'what the hot water could still have taken is given']].filter(z=>z[0])),{par:1});
/* hill: the smallest seed that grows, s* = 4σ/g, falls as one over the bulk gain */
T('17·chem10.seed','17·chem10','nanometres','nanometres','the hill technique',
  q=>{ const k=pk([2,3,4].filter(k=>N4_r17chem10(qd(q.v,Q(k)))&&F_r17chem10(q.v)/k>=0.5)); return k?{k}:null; },
  p=>'that is the side of the smallest seed crystal that grows in a solution, s* = 4σ/g; the solution is made more over-full until ln S, and with it the bulk gain g, is '+p.k+' times as big: find the new smallest side, in nanometres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r17chem10(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'a bigger bulk gain is taken to need a bigger seed'],[qd(x,Q(p.k*p.k)),'the side is taken to fall as the hill’s height does, as the square'],[x,'the over-fullness is taken to leave the seed alone']]));
/* small-drop: a drop's vapour rise over a flat surface, as a percent, to the rise for a drop k times as wide */
T('17·chem10.drop','17·chem10','percent','percent','the small-drop technique',
  q=>{ const k=pk([2,4,5,10,100].filter(k=>N4_r17chem10(qd(q.v,Q(k)))&&F_r17chem10(q.v)<=20)); return k?{k}:null; },
  p=>'that is how far the vapour beside a small drop of water sits above that of a flat surface, as a percent; for small rises the rise goes as one over the radius: find the rise for a drop '+p.k+' times as wide, as a percent',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r17chem10(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'a wider drop is taken to rise more'],[qd(x,Q(p.k*p.k)),'the rise is taken to go as one over the area'],[x,'the rise is taken as the same for every drop']]));
//@src
S('17·chem10.s_candy','17·chem10','grams','sugar for rock candy',()=>{ const n=pk([250,300,400,450]), w=pk(WHO); return {v:Q(n),story:w+' dissolves '+n+' g of sugar in 100 g of near-boiling water to make rock candy at '+AT()+'.'}; });
S('17·chem10.s_seed','17·chem10','nanometres','a seed crystal',()=>{ const n=pk([4,6,8,12,24]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that in a slightly over-full syrup the smallest sugar seed that grows is '+n+' nanometres across a side.'}; });
