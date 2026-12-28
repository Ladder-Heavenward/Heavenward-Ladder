/* 17·cvl2 How Does Water Move Through the Ground? (civil engineering, rung 17). Techniques: well-log, leak-count, open-ground well,
   gallery, fresh-on-salt, quick-ground. Numbers only from the page: every tenfold step out from a well gains the same height (0.73 m);
   a 5 m sealed length, pressures 3, 6 and 10 bar, a leak count per metre scaled to 10 bar (7.5 L a minute at 3 bar is 5.0); table heights
   15 and 13 m, 225 − 169 = 56; a flowing share of 0.25; sea water 1,025 and fresh 1,000 kg a cubic metre, so 40 times; a clay’s squeeze
   0.0005 per kilopascal (20 m, 100 kPa, 1 m); i_c = (G − 1)/(1 + e) (2.65 and 0.65 give 1). Other heights, flows, grain densities and
   clay thicknesses are made-up cases.
   No station for the flowing share: the flow per square metre and the water’s speed would share one unit and read alike.
   No link: the well-log and gallery flows need π and ln of a ratio, which are not exact; only their exact parts are linked. */
//@nl
const W_r17cvl2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* well-log: every tenfold step out from a pumped well gains the same height of head */
nl('17·cvl2.steps',{cite:'the well-log technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'round a well pumped steadily in a covered layer, the head rises '+nm+' metres from one watching well to another ten times as far out; give its rise from the first out to one '+(p.k===2?'a hundred':'a thousand')+' times as far, in metres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(50))?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r17cvl2(qm(x,Q(p.k)),[['the rise is taken in proportion to the distance',qm(x,Q(p.k===2?10:100))],['every step after the first is taken to add nothing',x],['the steps are counted as the zeros plus one',qm(x,Q(p.k+1))],['the rise is squared for the longer way',qm(x,x)]]),
  ln:(x,p,r)=>p.k+' tenfold steps × '+qs(x)+' = '+r});
/* open-ground well: the flow goes with the difference of the squares of the table's heights */
nl('17·cvl2.squares',{cite:'the open-ground well technique',mk:()=>({h:pick([4,5,8,10,12,13])}),
  say:(p,x,nm)=>'in open ground the water table stands '+nm+' m above a well’s clay floor at one distance and '+p.h+' m nearer the well; give h₂² − h₁², the part of the open-ground well rule set by the heights',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.h),x)) return null; return qsub(qm(x,x),Q(p.h*p.h)); },
  w:(x,p)=>W_r17cvl2(qsub(qm(x,x),Q(p.h*p.h)),[['the heights are taken apart and not squared',qsub(x,Q(p.h))],['the difference is squared, not the heights',qm(qsub(x,Q(p.h)),qsub(x,Q(p.h)))],['the squares are added',qa(qm(x,x),Q(p.h*p.h))],['the nearer height is left out',qm(x,x)]]),
  ln:(x,p,r)=>qs(x)+'² − '+p.h+'² = '+r});
/* quick-ground: the slope of head that lifts the grains, (G − 1)/(1 + e) */
nl('17·cvl2.quick',{cite:'the quick-ground technique',mk:()=>pick([{G:Q(5,2)},{G:Q(3)},{G:Q(11,4)},{G:Q(53,20)}]),
  say:(p,x,nm)=>'a sand has pore ratio '+nm+' and grain weight ratio '+qs(p.G)+'; give the slope of head at which water rising through it lifts the grains',
  f:(x,p)=>qpos(x)&&qlt(Q(1,5),qa(x,Q(1,100)))&&qlt(x,Q(2))?qd(qsub(p.G,Q(1)),qa(Q(1),x)):null,
  w:(x,p)=>W_r17cvl2(qd(qsub(p.G,Q(1)),qa(Q(1),x)),[['the grain weight ratio is taken as the slope',p.G],['the pores are left out',qsub(p.G,Q(1))],['the water the grains push aside is left out',qd(p.G,qa(Q(1),x))],['the pore ratio alone is put below the line',qd(qsub(p.G,Q(1)),x)]]),
  ln:(x,p,r)=>'('+qs(p.G)+' − 1) ÷ (1 + '+qs(x)+') = '+r});
/* gallery: the water itself moves at the flow per square metre over the flowing share */
nl('17·cvl2.share',{cite:'the gallery technique',mk:()=>({n:pick([Q(1,4),Q(1,5),Q(1,3),Q(3,10)])}),
  say:(p,x,nm)=>'water seeps through a river bank at '+nm+' metres a day per square metre, counted over grains and pores together, and it moves only through the flowing share, '+qs(p.n)+' of the ground; give the water’s own speed, in metres a day',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(x,p.n):null,
  w:(x,p)=>W_r17cvl2(qd(x,p.n),[['the flow is multiplied by the flowing share',qm(x,p.n)],['the water is taken to move at the flow per square metre',x],['the grains’ share is divided by, not the flowing share',qd(x,qsub(Q(1),p.n))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.n)+' = '+r});
sd('17·cvl2.counts','17·cvl2','heights, rises and pore ratios',()=>pick([pick([15,14,16,20,9,11,6]),pick([Q(1,2),Q(3,5),Q(13,20),Q(3,4),Q(1),Q(1,4)]),pick([Q(3,4),Q(1,2),Q(2),Q(1),Q(3)])]));
//@st
const SI_r17cvl2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17cvl2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17cvl2(v);
const V_r17cvl2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17cvl2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['leak counts']='leak count';
SING['metres a day']='metre a day';
/* leak-count: litres a minute into a sealed length, per metre, scaled to 10 bar */
T('17·cvl2.leak','17·cvl2','litres a minute','leak counts','the leak-count technique',
  q=>{ const c=pk([[5,3],[5,6],[5,10],[2,10],[4,5]].filter(([L,P])=>OK_r17cvl2(qm(q.v,Q(10,L*P))))); return c?{L:c[0],P:c[1]}:null; },
  p=>'that is the water a sealed '+p.L+' m length of borehole takes at a steady '+p.P+' bar; a leak count is litres a minute per metre of sealed hole, scaled in proportion to 10 bar: find the leak count',
  (p,x)=>qm(x,Q(10,p.L*p.P)),
  (p,x)=>V_r17cvl2(qm(x,Q(10,p.L*p.P)),[[qd(x,Q(p.L)),'the flow is not scaled to 10 bar'],[qm(x,Q(10,p.P)),'the flow is not divided by the length'],[qm(x,Q(p.P,10*p.L)),'the pressure scale is put the wrong way up'],[x,'the litres a minute are taken as the count']]));
/* gallery: the water's own speed to the days it takes from river to pipe */
T('17·cvl2.trip','17·cvl2','metres a day','days','the gallery technique',
  (q,c)=>{ const L=pk([10,20,30,40,60].filter(L=>OK_r17cvl2(qd(Q(L),q.v))&&qf(q.v)<=50)); return L?{L}:null; },
  p=>'that is the speed at which water itself moves through the sand of a river bank, and a pipe laid along the river lies '+p.L+' m from the water: find how long the water takes from river to pipe, in days',
  (p,x)=>qd(Q(p.L),x),
  (p,x)=>V_r17cvl2(qd(Q(p.L),x),[[qm(Q(p.L),x),'the distance is multiplied by the speed'],[qd(x,Q(p.L)),'the speed is put over the distance'],[qd(Q(2*p.L),x),'the distance is counted out and back']]));
/* fresh-on-salt: the table's height above the sea to the fresh water's depth below it, 1,000 over 25 times */
T('17·cvl2.lens','17·cvl2','metres','metres','the fresh-on-salt technique',
  q=>qf(q.v)<=5&&OK_r17cvl2(qm(q.v,Q(40)))?{}:null,
  ()=>'that is the height of the fresh water table above sea level under a sandy island; sea water is 1,025 kg a cubic metre and fresh 1,000, and the pushes of the two columns are equal where they meet: find how far the fresh water reaches below sea level, in metres',
  (p,x)=>qm(x,Q(40)),
  (p,x)=>V_r17cvl2(qm(x,Q(40)),[[qm(x,Q(41)),'the depth is counted from the water table, not from sea level'],[qm(x,Q(41,40)),'the densities’ ratio is used, not their difference'],[qm(x,Q(25)),'the difference of the densities is used without dividing']]));
/* fresh-on-salt: a load on clay from a lowered head to the ground's sinking, thickness × squeeze × load */
T('17·cvl2.sink','17·cvl2','kilopascals','millimetres','the fresh-on-salt technique',
  q=>{ const b=pk([4,5,10,20].filter(b=>qf(q.v)<=400&&OK_r17cvl2(qm(q.v,Q(b,2))))); return b?{b}:null; },
  p=>'that is the load the grains of a clay layer take on when the water’s head falls; the clay is '+p.b+' m thick and its squeeze is 0.0005 per kilopascal: find how far the ground sinks over the years, in millimetres',
  (p,x)=>qm(x,Q(p.b,2)),
  (p,x)=>V_r17cvl2(qm(x,Q(p.b,2)),[[qm(x,Q(1,2)),'the thickness is left out'],[qm(x,Q(5*p.b)),'the squeeze is taken as 0.005'],[qm(x,Q(p.b,20)),'the metres are turned into millimetres wrong, by a hundred']]));
//@src
S('17·cvl2.s_hole','17·cvl2','litres a minute','water pushed into rock',()=>{ const n=pk([3,6,9,12,15,25,30]), w=pk(WHO); return {v:Q(n),story:w+' reads a pump pushing water into a sealed length of borehole under a dam site at '+AT()+': '+n+' litres a minute.'}; });
S('17·cvl2.s_table','17·cvl2','metres','an island’s water table',()=>{ const n=pk([Q(1,2),Q(1),Q(3,2),Q(1,4),Q(3,4)]), w=pk(WHO); return {v:n,story:w+' finds the fresh water table under a sandy island at '+AT()+' standing '+qs(n)+' m above sea level.'}; });
S('17·cvl2.s_tracer','17·cvl2','metres a day','a tracer through a river bank',()=>{ const n=pk([2,3,4,5,6,10]), w=pk(WHO); return {v:Q(n),story:w+' times a tracer moving through the sand of a river bank at '+AT()+': '+n+' metres a day.'}; });
