/* 9·marine3 Why Does a Kayak Feel Tippy and a Dinghy Need Hiking? (boats and ships, rung 9). Techniques: steady-point, edge, hiking,
   crew-placing, capacity, flotation. Numbers only from the page: kayak 22 kg at 15 cm, paddler seated 30 cm up; dinghy 100 kg at
   25 cm, crew at 55 cm; steady point width² over 12 × depth, floated 12 or 15 cm; gaps 2.0, 2.6, 1.0 and 0.6, 1.8, 2.4 cm; sail push
   2.2 m above the board's; crew 750 N, hull righting 200 N m; 1 cm of trim for every 300 N m; 20 kg on 4 square metres; capacity a
   fifth of the room above the boat's own 250 kg, 160 kg of motor and gear; aluminium 2.7 times as dense as water. Other depths,
   hull weights, rates and areas are stated as cases.
   All techniques linked. */
//@st
const V_r09marine3=(r,c)=>{ const o=[]; for(const lim of [12,60]) for(const [v,why] of c){ if(o.length>=3) break; if(!v||!(v.p>0)||v.q>lim||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* steady-point: waterline width to the steady point's height above the float point, w² over 12d */
T('9·marine3.steady','9·marine3','centimetres','centimetres','the steady-point technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<20||qf(q.v)>300) return null; const d=pk([10,12,15,20,25,30].filter(d=>nice(qd(qm(q.v,q.v),Q(12*d))))); return d?{d}:null; },
  p=>'that is the width at the waterline of a box-like hull floating '+p.d+' cm deep; its steady point stands above its float point by the width squared over twelve times the depth floated: find that height in centimetres',
  (p,x)=>qd(qm(x,x),Q(12*p.d)),
  (p,x)=>V_r09marine3(qd(qm(x,x),Q(12*p.d)),[[qd(qm(x,x),Q(p.d)),'the twelve is left out'],[qa(qd(qm(x,x),Q(12*p.d)),Q(p.d,2)),'the float point’s own height is added, giving the height above the bottom'],[qd(qm(x,x),Q(12)),'the depth floated is left out'],[qd(x,Q(12*p.d)),'the width is not squared'],[qd(qm(x,x),Q(24*p.d)),'the depth floated is doubled']]));
/* steady-point: the people's weight to the balance point of boat and people, a weighted mean of heights */
T('9·marine3.balance','9·marine3','kilograms','centimetres','the steady-point technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>400) return null; const F=([s,B,b,h])=>qd(qa(qm(q.v,Q(h)),Q(B*b)),qa(q.v,Q(B))), ms=[['kayak',22,15,30],['dinghy',100,25,55],['kayak',20,15,30],['canoe',30,20,40],['dinghy',80,25,55],['dinghy',120,30,60],['canoe',40,20,40]].filter(z=>nice(F(z))), mw=ms.filter(z=>F(z).q===1), m=pk(mw.length?mw:ms); return m?{s:m[0],B:m[1],b:m[2],h:m[3]}:null; },
  p=>'that is the weight of the people in a '+p.s+' that weighs '+p.B+' kg with its balance point '+p.b+' cm up; seated, the people’s balance point is '+p.h+' cm up: find the balance point of boat and people together, in centimetres up',
  (p,x)=>qd(qa(qm(x,Q(p.h)),Q(p.B*p.b)),qa(x,Q(p.B))),
  (p,x)=>V_r09marine3(qd(qa(qm(x,Q(p.h)),Q(p.B*p.b)),qa(x,Q(p.B))),[[Q(p.h+p.b,2),'the plain mean of the two heights is taken, not weighted'],[qd(qa(qm(x,Q(p.h)),Q(p.B*p.b)),x),'the sum is divided by the people’s weight only'],[Q(p.h),'the boat is left out'],[qd(qa(qm(x,Q(p.b)),Q(p.B*p.h)),qa(x,Q(p.B))),'the two heights are swapped']]));
/* edge: whole weight to the righting lever product, weight times the gap at that lean */
T('9·marine3.edge','9·marine3','newtons','newton metres','the edge technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const m0=[['wide, flat kayak','slight',Q(2),Q(3,5)],['wide, flat kayak','moderate',Q(13,5),Q(9,5)],['wide, flat kayak','large',Q(1),Q(12,5)],['rounded sea kayak','slight',Q(3,5),Q(2)],['rounded sea kayak','moderate',Q(9,5),Q(13,5)],['rounded sea kayak','large',Q(12,5),Q(1)]].filter(z=>nice(qm(q.v,qm(z[2],Q(1,100))))), mw=m0.filter(z=>qm(q.v,qm(z[2],Q(1,100))).q===1), m=pk(mw.length?mw:m0); return m?{s:m[0],l:m[1],g:m[2],o:m[3]}:null; },
  p=>'that is the whole weight of a '+p.s+' and its paddler; at a '+p.l+' lean the sideways gap between its balance point and its float point is '+qs(p.g)+' cm: find the righting lever product in newton metres',
  (p,x)=>qm(x,qm(p.g,Q(1,100))),
  (p,x)=>V_r09marine3(qm(x,qm(p.g,Q(1,100))),[[qm(x,p.g),'the gap in centimetres is taken as metres'],[qm(x,qm(p.g,Q(1,10))),'the gap is read one place out'],[qm(x,qm(p.o,Q(1,100))),'the other kayak’s gap at that lean is read'],[qd(x,p.g),'the weight is divided by the gap']]));
/* hiking: the sail's side push to the heeling lever product, push times the height between sail and board */
T('9·marine3.heel','9·marine3','newtons','newton metres','the hiking technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const hs=[Q(11,5),Q(2),Q(5,2),Q(3),Q(9,5)].filter(h=>nice(qm(q.v,h))), hw=hs.filter(h=>qm(q.v,h).q===1), h=pk(hw.length?hw:hs); return h?{h}:null; },
  p=>'that is the sideways push of the wind on a dinghy’s sail; it acts '+qs(p.h)+' m above the water’s push on the centreboard: find the heeling lever product in newton metres',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r09marine3(qm(x,p.h),[[qd(x,p.h),'the push is divided by the height'],[qa(x,p.h),'the height is added'],[qm(x,qm(p.h,Q(1,2))),'the push is taken at half the height']]));
/* hiking: crew distance out to the righting in all, hull's own plus each crew member's weight times distance */
T('9·marine3.hike','9·marine3','metres','newton metres','the hiking technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>3) return null; const m=pk([[200,2,750],[200,1,750],[150,2,700],[300,2,800],[200,2,600]].filter(([R,n,W])=>nice(qa(Q(R),qm(q.v,Q(n*W)))))); return m?{R:m[0],n:m[1],W:m[2]}:null; },
  p=>'that is how far out from the middle '+(p.n===1?'the one crew member sits, weighing '+p.W+' N,':'each of '+p.n+' crew sits, each weighing '+p.W+' N,')+' in a dinghy whose hull rights itself with '+p.R+' N m at that heel: find the righting in all, in newton metres',
  (p,x)=>qa(Q(p.R),qm(x,Q(p.n*p.W))),
  (p,x)=>V_r09marine3(qa(Q(p.R),qm(x,Q(p.n*p.W))),[[qm(x,Q(p.n*p.W)),'the hull’s own righting is left out'],[qa(Q(p.R),qm(x,Q(p.W))),p.n===1?'the crew member is counted at half weight':'only one crew member is counted'],[Q(p.R+p.n*p.W),'the distance out is left out'],[qm(x,Q(p.R+p.n*p.W)),'the hull’s righting is multiplied by the distance too'],[qa(qm(x,Q(p.n*p.W)),Q(-p.R)),'the hull’s righting is taken off, as if it heeled the boat']].filter((z,i)=>!(p.n===1&&i===1))),{par:1});
/* crew-placing: a crew's weight times distance moved along the boat to the change of trim, over the tipping rate */
T('9·marine3.trim','9·marine3','newton metres','centimetres','the crew-placing technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([300,200,250,400,150].filter(k=>{ const v=qd(q.v,Q(k)); return nice(v)&&qf(v)<=60; })); return k?{k}:null; },
  p=>'that is a crew’s weight times the distance it moves along a dinghy that changes trim by 1 cm for every '+p.k+' N m: find the change of trim, in centimetres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r09marine3(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the turning is multiplied by the rate'],[qd(x,Q(2*p.k)),'only the bow’s share of the trim is given'],[qd(x,Q(10*p.k)),'the trim is read one place out'],[qa(x,qn(Q(p.k))),'the rate is taken off']]));
/* crew-placing: added weight to how far the hull sinks, weight over waterline area over 1,000, in millimetres */
T('9·marine3.sink','9·marine3','kilograms','millimetres','the crew-placing technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const A=pk([2,3,4,5,6,8].filter(A=>nice(qd(q.v,Q(A))))); return A?{A}:null; },
  p=>'that is weight added to a dinghy whose waterline is '+p.A+' square metres; water weighs 1,000 kg a cubic metre, so the hull sinks by the weight over the area over 1,000 metres: find how far it sinks, in millimetres',
  (p,x)=>qd(x,Q(p.A)),
  (p,x)=>V_r09marine3(qd(x,Q(p.A)),[[qm(x,Q(p.A)),'the weight is multiplied by the area'],[qd(x,Q(10*p.A)),'the answer is given in centimetres'],[qd(x,Q(p.A*p.A)),'the area is taken twice'],[qd(Q(p.A),x),'the area is divided by the weight']]));
/* capacity: water pushed aside at the lowest point of entry to the weight left for people */
T('9·marine3.plate','9·marine3','kilograms','kilograms','the capacity technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.q>4||qf(q.v)>20000) return null; const m=pk([[250,160],[180,100],[300,200],[150,60],[200,120],[100,40],[80,20]].filter(([B,G])=>qf(q.v)>B+5*G+50)); return m?{B:m[0],G:m[1]}:null; },
  p=>'that is the water a small open motorboat pushes aside sunk to its lowest point of entry; the boat weighs '+p.B+' kg, the rule allows a fifth of the room above its own weight, and its motor, battery and fuel weigh '+p.G+' kg: find the weight left for people, in kilograms',
  (p,x)=>qa(qd(qa(x,Q(-p.B)),Q(5)),Q(-p.G)),
  (p,x)=>V_r09marine3(qa(qd(qa(x,Q(-p.B)),Q(5)),Q(-p.G)),[[qa(qd(x,Q(5)),Q(-p.G)),'the boat’s own weight is not taken off'],[qd(qa(x,Q(-p.B)),Q(5)),'the motor and gear are left in'],[qa(x,Q(-p.B-p.G)),'the whole room is allowed, not a fifth'],[qd(qa(x,Q(-p.B-p.G)),Q(5)),'the motor is taken off before the fifth']]));
/* flotation: an aluminium hull's weight to its weight in water, its weight less the water it pushes aside */
T('9·marine3.foam','9·marine3','kilograms','kilograms','the flotation technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const v=qm(q.v,Q(17,27)); return nice(v)?{}:null; },
  ()=>'that is the weight of an aluminium hull, and aluminium is 2.7 times as dense as water; sunk, a thing weighs its weight less the water it pushes aside: find the hull’s weight in water, in kilograms',
  (p,x)=>qm(x,Q(17,27)),
  (p,x)=>V_r09marine3(qm(x,Q(17,27)),[[qm(x,Q(10,27)),'the water it pushes aside is given'],[x,'the hull is taken to weigh its full weight in water'],[qm(x,Q(17,10)),'the weight is multiplied by the density less one'],[qm(x,Q(27,10)),'the weight is multiplied by the density']]));
//@src
S('9·marine3.s_paddler','9·marine3','kilograms','a paddler’s weight',()=>{ const n=pk([54,60,63,68,72,81,90]), w=pk(WHO); return {v:Q(n),story:w+' steps on the scales before paddling out at '+AT()+': '+n+' kg.'}; });
S('9·marine3.s_width','9·marine3','centimetres','a hull’s width at the waterline',()=>{ const n=pk([55,60,72,90,120,140]), w=pk(WHO); return {v:Q(n),story:w+' measures a small hull across at its waterline at '+AT()+': '+n+' cm.'}; });
S('9·marine3.s_kayak','9·marine3','newtons','a kayak and its paddler',()=>{ const n=pk([700,800,900,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' weighs a sea kayak with its paddler aboard at '+AT()+': '+n+' newtons in all.'}; });
S('9·marine3.s_push','9·marine3','newtons','the wind on a sail',()=>{ const n=pk([300,400,500,650,800]), w=pk(WHO); return {v:Q(n),story:w+' reads a sail’s side push off a load cell at '+AT()+': '+n+' newtons.'}; });
