/* 9·nav7 How Do Rocks and Shores Record a Speed? (navigation, rung 9). Techniques: stripe-line, chain, depth, retreat, fan.
   Numbers only from the page: stripe edges 0.78 to 3.60 million years at 16 to 72 km, about 20 km a million years (2 cm a year);
   Kauai 5 million years at 500 km, Midway 28 at 2,400 km, about 83 km a million years (8 cm a year); crests 2,500 m deep, sinking
   350 times the square root of the age, 4,600 m for 36 million years; a beach falling 10 m over 1,000 m, 0.3 m of rise for 30 m;
   fan edges of steps 1/2 and −1/3. Other rates, steps, ages, rises and gaps are made-up cases.
   New unit: million years (an age; the station web has no unit of geological time), led in by the stripe, chain and
   depth links and out to kilometres by the stripe and chain links walked back. A kilometre a million years is a millimetre a year. All techniques linked. */
//@nl
const W_r09nav7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fan: two edges a gap apart on one north-south line meet back along the east-west line at the gap over the difference of their steps */
nl('9·nav7.fan',{cite:'the fan technique',mk:()=>({d:pick([Q(5,6),Q(1,2),Q(1),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'the two edges of a fan of carried boulders cross one north-south line of a map '+nm+' km apart, and their steps differ by '+qs(p.d)+', the fan widening eastward; give how many kilometres west of that line they meet, where the source outcrop lies',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(x,p.d):null,
  w:(x,p)=>W_r09nav7(qd(x,p.d),[['the gap is multiplied by the difference of the steps',qm(x,p.d)],['the gap itself is taken as the distance',x],['the gap is halved first, as if to the middle line',qd(qd(x,Q(2)),p.d)],['the steps are added, not taken apart',qd(x,qa(p.d,Q(1)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.d)+' = '+r});
sd('9·nav7.gaps','9·nav7','gaps between fan edges, in km',()=>pick([2,3,4,5,6,10,15]));
//@st
SING['million years']='million years';
const F_r09nav7=a=>a.p/a.q, S_r09nav7=(a,b)=>qa(a,qn(b));
const V_r09nav7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09nav7(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stripe-line: a stripe edge's distance from the ridge to its age, at a steady half rate */
T('9·nav7.stripe','9·nav7','kilometres','million years','the stripe-line technique',
  q=>{ if(!(F_r09nav7(q.v)>0)||F_r09nav7(q.v)>5000) return null; const R=pk([10,15,20,25,30,40,50].filter(R=>{ const t=qd(q.v,Q(R)); return nice(t)&&F_r09nav7(t)<=200; })); return R?{R}:null; },
  p=>'that is the distance from a spreading ridge to the edge of a magnetic stripe on the sea floor, and the ridge has spread steadily at a half rate of '+p.R+' mm a year, which is '+p.R+' km a million years, on each side: find the edge’s age, in million years',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r09nav7(qd(x,Q(p.R)),[[qd(x,Q(2*p.R)),'the rate the two sides part is used, twice the half rate'],[qd(x,Q(p.R,2)),'the half rate is halved again'],[qd(x,Q(10*p.R)),'the millimetres a year are read as centimetres'],[qm(x,Q(p.R)),'the distance is multiplied by the rate'],[x,'the kilometres are read as the age']]));
/* chain: a volcano's distance along the chain from the hot spot to its age, over the plate's speed */
T('9·nav7.chain','9·nav7','kilometres','million years','the chain technique',
  q=>{ if(!(F_r09nav7(q.v)>0)||F_r09nav7(q.v)>8000) return null; const v=pk([30,40,50,60,70,80,90,100,120].filter(v=>{ const t=qd(q.v,Q(v)); return nice(t)&&F_r09nav7(t)<=200; })); return v?{v}:null; },
  p=>'that is how far a volcano of a chain lies along it from the live hot spot, which stays put while the plate slides over it at '+(p.v/10)+' cm a year, which is '+p.v+' km a million years: find the volcano’s age, in million years',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r09nav7(qd(x,Q(p.v)),[[qd(x,Q(p.v/10)),'the centimetres a year are used as kilometres a million years'],[qd(x,Q(2*p.v)),'the speed is doubled, as for the two sides of a ridge'],[qd(x,Q(p.v,2)),'the speed is halved, as for a half rate'],[qm(x,Q(p.v)),'the distance is multiplied by the speed']]));
/* depth: how far floor lies below its ridge crest to its age, over the rule's metres, squared */
T('9·nav7.age','9·nav7','metres','million years','the depth technique',
  (q,c)=>{ if(!(F_r09nav7(q.v)>0)||F_r09nav7(q.v)>3500) return null; const k=pk([350,250,200,100,50].filter(k=>{ const s=qd(q.v,Q(k)); return s.q<=3&&nice(qm(s,s))&&F_r09nav7(s)<=9; })); return k?{k}:null; },
  p=>'that is how far a stretch of sea floor younger than about 70 million years lies below the depth of its ridge crest, and floor sinks below its crest by '+p.k+' m times the square root of its age in millions of years'+(p.k===350?'':' (a made-up rule for a model ocean)')+': find the floor’s age, in million years',
  (p,x)=>{ const s=qd(x,Q(p.k)); return qm(s,s); },
  (p,x)=>{ const s=qd(x,Q(p.k)); return V_r09nav7(qm(s,s),[[s,'the last step, squaring, is left off'],[qm(s,Q(2)),'the square root is undone by doubling'],[qd(qm(s,s),Q(2)),'the square is halved'],[qm(qd(qa(x,Q(2500)),Q(p.k)),qd(qa(x,Q(2500)),Q(p.k))),'the crest’s 2,500 m is counted in the sinking']]); });
/* depth: floor's sinking below its crest to the sinking of floor m times as old, times the square root of m */
T('9·nav7.older','9·nav7','metres','metres','the depth technique',
  q=>{ if(!(F_r09nav7(q.v)>0)||F_r09nav7(q.v)>2000) return null; const c=pk([[4,Q(2),'four'],[9,Q(3),'nine'],[16,Q(4),'sixteen']].filter(c=>nice(qm(q.v,c[1]))&&F_r09nav7(qm(q.v,c[1]))<=4000)); return c?{m:c[0],r:c[1],t:c[2]}:null; },
  p=>'that is how far a stretch of sea floor has sunk below its ridge crest, and floor sinks in proportion to the square root of its age: find how far floor '+p.t+' times as old has sunk, in metres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r09nav7(qm(x,p.r),[[qm(x,Q(p.m)),'the sinking is taken to grow in step with the age'],[qm(x,Q(p.m,2)),'the age ratio is halved, not rooted'],[x,'old floor is taken to sink no further'],[qa(x,Q(p.m)),'the age ratio is added']]));
/* retreat: a rise of the sea to the shore's retreat, over the active beach's step */
T('9·nav7.retreat','9·nav7','metres','metres','the retreat technique',
  q=>{ if(!(F_r09nav7(q.v)>0)||F_r09nav7(q.v)>5) return null; const c=pk([[10,1000],[10,500],[8,1600],[12,600],[5,1000],[20,800]].filter(([h,w])=>nice(qm(q.v,Q(w,h)))&&F_r09nav7(q.v)*w/h<=5000)); return c?{h:c[0],w:c[1]}:null; },
  p=>'that is a rise of the sea at a sandy beach whose active part, from the dune tops down to where waves stop moving sand, falls '+p.h+' m over '+p.w.toLocaleString('en-US')+' m; waves rebuild it to the same shape one rise higher: find the shore’s retreat, in metres',
  (p,x)=>qm(x,Q(p.w,p.h)),
  (p,x)=>V_r09nav7(qm(x,Q(p.w,p.h)),[[x,'the retreat is taken to equal the rise'],[qm(x,Q(p.h,p.w)),'the rise is multiplied by the step, not divided'],[qm(x,Q(p.w)),'the rise is multiplied by the beach’s width alone'],[qm(x,Q(p.w,2*p.h)),'half the step’s turned-over value is used']]));
//@src
S('9·nav7.s_edge','9·nav7','million years','a dated stripe edge',()=>{ const n=pk([Q(1,2),Q(1),Q(3,2),Q(2),Q(3),Q(4),Q(5),Q(9,4)]), w=pk(WHO); return {v:n,story:w+' matches a magnetic stripe edge found from '+AT()+' with dated lava on land: it is '+qs(n)+' million years old.'}; });
S('9·nav7.s_sound','9·nav7','metres','a sounding over old floor',()=>{ const n=pk([4600,3200,3900,5300,3550,4250]), w=pk(WHO); return {v:Q(n-2500),story:w+' takes a sounding from a ship out of '+AT()+': the floor lies '+n.toLocaleString('en-US')+' m down, '+(n-2500).toLocaleString('en-US')+' m below the 2,500 m of the ridge crest.'}; });
