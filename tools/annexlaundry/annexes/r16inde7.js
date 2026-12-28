/* 16·inde7 What Happens to a Part When It Hits a Stop or Changes Belts? (industrial engineering, rung 16). Techniques: hard-stop,
   soft-stop, belt-change, diverter, merge. Numbers only from the page: 12 kg cases at 0.5 m/s stopped in about 2 ms, a peak half as
   big again as the average, a rebound at a share e adding e m v; a soft stop of 10 mm, a steady push half a spring's peak; a grip share
   of 0.25, ten cases queued, g = 9.8; 4 kg boxes 300 mm long, 0.4 to 1.0 m/s, the slip losing ½ m Δv²; a 0.6 m belt and a guide of one
   across in three along; a feed joining at a slant. Other masses, times, shares, strokes, speeds, widths and slants are made-up cases
   (the merge's slant of 0.8 along and 0.6 across is a made-up drawing; the page's 0.87 is a rounded cosine).
   No link: the paddle's and the guide's sideways impulse is a momentum, in newton seconds, a unit the web does not carry. */
//@st
const SIB_r16inde7={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r16inde7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r16inde7[b]) continue; const [lo,hi]=SIB_r16inde7[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16inde7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16inde7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pick a case whose answer the walk can write and that has three distinct slips; whole answers first */
const C_r16inde7=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r16inde7(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); };
const N_r16inde7=x=>x.p/x.q;
/* hard-stop: a part's speed to the average force of the blow, (1 + e) m v over the contact time */
const F_r16inde7_hard=(p,x)=>qd(qm(qm(x,Q(p.m)),qa(Q(1),p.e)),Q(p.t,1000)),
  W_r16inde7_hard=(p,x)=>V_r16inde7(F_r16inde7_hard(p,x),'newtons',[[qd(qm(qm(x,Q(p.m)),qa(Q(1),qn(p.e))),Q(p.t,1000)),'the rebound is taken to take away from the impulse, not add to it'],[qd(qm(x,Q(p.m)),Q(p.t,1000)),'the rebound is left out'],[qm(Q(3,2),qd(qm(qm(x,Q(p.m)),qa(Q(1),p.e)),Q(p.t,1000))),'the peak, half as big again, is given for the average'],[qd(qm(qm(x,Q(p.m)),qa(Q(1),p.e)),Q(p.t)),'the milliseconds are not turned into seconds']]);
T('16·inde7.hard','16·inde7','metres a second','newtons','the hard-stop technique',
  q=>N_r16inde7(q.v)>=0.05&&N_r16inde7(q.v)<=3?C_r16inde7([4,5,10,12,20].flatMap(m=>[2,4,5].flatMap(t=>[Q(1,2),Q(1,4),Q(1,5)].map(e=>({m,t,e})))),F_r16inde7_hard,W_r16inde7_hard,'newtons',q):null,
  p=>'that is the speed of a '+p.m+' kg casting riding a belt into a steel stop; the blow lasts '+p.t+' ms and the casting bounces back at '+qs(p.e)+' of its speed, so the stop must give it (1 + e) m v: find the average force of the blow, in newtons',
  F_r16inde7_hard,W_r16inde7_hard);
/* soft-stop: the energy to soak up to the stop's peak push, a steady damper's box or a spring's triangle over the stroke */
const F_r16inde7_soft=(p,x)=>qd(qm(x,Q(p.k)),Q(p.s,1000)),
  W_r16inde7_soft=(p,x)=>V_r16inde7(F_r16inde7_soft(p,x),'newtons',[[qd(qm(x,Q(3-p.k)),Q(p.s,1000)),p.k===1?'the damper is taken to push like a spring, peaking at twice the steady push':'the spring is taken to push steadily, a box not a triangle'],[qd(qm(x,Q(p.k)),Q(p.s)),'the millimetres of stroke are not turned into metres'],[qd(qm(x,Q(p.k)),Q(2*p.s,1000)),'the area is halved again']]);
T('16·inde7.soft','16·inde7','joules','newtons','the soft-stop technique',
  q=>N_r16inde7(q.v)>=0.1&&N_r16inde7(q.v)<=1000?C_r16inde7([1,2].flatMap(k=>[5,10,20,25,50].map(s=>({k,s,t:k===1?'a steady-push damper':'a rubbery bumper that pushes like a spring, harder the more it is squeezed'}))),F_r16inde7_soft,W_r16inde7_soft,'newtons',q):null,
  p=>'that is the motion energy of a part running into '+p.t+', with a stroke of '+p.s+' mm; the energy is soaked up as the area under force against stroke: find the peak push, in newtons',
  F_r16inde7_soft,W_r16inde7_soft);
/* soft-stop: one part's mass to the push of a queue on the stop, every part's weight times the grip share, added */
const F_r16inde7_queue=(p,x)=>qm(x,qm(Q(p.n*49,5),p.u)),
  W_r16inde7_queue=(p,x)=>V_r16inde7(F_r16inde7_queue(p,x),'newtons',[[qm(x,qm(Q(49,5),p.u)),'only the front part’s drag is counted'],[qm(x,qm(Q(p.n),p.u)),'the mass is used for the weight, g left out'],[qm(x,Q(p.n*49,5)),'the parts’ whole weight is taken, not the grip share of it']]);
T('16·inde7.queue','16·inde7','kilograms','newtons','the soft-stop technique',
  q=>N_r16inde7(q.v)>=0.5&&N_r16inde7(q.v)<=100?C_r16inde7([4,5,6,10].flatMap(n=>[Q(1,4),Q(1,5),Q(1,2),Q(2,5)].map(u=>({n,u}))),F_r16inde7_queue,W_r16inde7_queue,'newtons',q):null,
  p=>'that is the mass of each of '+p.n+' parts queued at a stop while the belt keeps sliding under them with a grip share of '+String(N_r16inde7(p.u))+', g being 9.8 newtons a kilogram: find the push on the stop, in newtons',
  F_r16inde7_queue,W_r16inde7_queue);
/* belt-change: touching parts' length to the gap between them on a faster belt, the spacing growing by the ratio of the speeds */
const BV_r16inde7=[[Q(2,5),Q(1)],[Q(1,2),Q(3,2)],[Q(2,5),Q(3,5)],[Q(3,5),Q(1)],[Q(2,5),Q(6,5)]];
const F_r16inde7_gap=(p,x)=>qm(x,qa(qd(p.b,p.a),Q(-1))),
  W_r16inde7_gap=(p,x)=>V_r16inde7(F_r16inde7_gap(p,x),'millimetres',[[qm(x,qd(p.b,p.a)),'the pitch, part and gap together, is given for the gap'],[qm(x,qd(p.a,p.b)),'the ratio of the speeds is turned upside down'],[qm(x,qa(Q(1),qd(p.b,p.a))),'the part’s length is added to the pitch, not taken from it']]);
T('16·inde7.gap','16·inde7','millimetres','millimetres','the belt-change technique',
  q=>N_r16inde7(q.v)>=50&&N_r16inde7(q.v)<=2000?C_r16inde7(BV_r16inde7.map(([a,b])=>({a,b})),F_r16inde7_gap,W_r16inde7_gap,'millimetres',q):null,
  p=>'that is the length of boxes arriving touching on a belt at '+N_r16inde7(p.a)+' m/s and crossing onto one at '+N_r16inde7(p.b)+' m/s; each reaches the change one box-length of slow travel after the last, so the spacing grows by the ratio of the speeds: find the gap between boxes, in millimetres',
  F_r16inde7_gap,W_r16inde7_gap);
/* belt-change: a part's mass to the heat of its slip onto a faster belt, ½ m Δv² */
const F_r16inde7_slip=(p,x)=>qm(x,qm(Q(1,2),qm(qa(p.b,qn(p.a)),qa(p.b,qn(p.a))))),
  W_r16inde7_slip=(p,x)=>V_r16inde7(F_r16inde7_slip(p,x),'joules',[[qm(x,qm(Q(1,2),qa(qm(p.b,p.b),qn(qm(p.a,p.a))))),'the part’s gain in motion energy is given, not the slip’s loss'],[qm(x,qm(qa(p.b,qn(p.a)),p.b)),'the belt’s whole work on the part is given'],[qm(x,qm(qa(p.b,qn(p.a)),qa(p.b,qn(p.a)))),'the half is left out']]);
T('16·inde7.slip','16·inde7','kilograms','joules','the belt-change technique',
  q=>N_r16inde7(q.v)>=0.5&&N_r16inde7(q.v)<=100?C_r16inde7(BV_r16inde7.map(([a,b])=>({a,b})),F_r16inde7_slip,W_r16inde7_slip,'joules',q):null,
  p=>'that is the mass of a box moving onto a faster belt, from '+N_r16inde7(p.a)+' m/s to '+N_r16inde7(p.b)+' m/s; it slides until the speeds match, and the slip turns ½ m Δv² into warmth and wear: find that heat in joules',
  F_r16inde7_slip,W_r16inde7_slip);
/* diverter: the belt's width to the length of line a sliding-shoe guide takes, the width over the guide's share across */
const F_r16inde7_shoe=(p,x)=>qd(x,p.s),
  W_r16inde7_shoe=(p,x)=>V_r16inde7(F_r16inde7_shoe(p,x),'metres',[[qm(x,p.s),'the width is multiplied by the share across, not divided'],[qa(x,qd(x,p.s)),'the width is added to the length along'],[qd(x,qa(Q(1),qn(p.s))),'the share left along is used for the share across']]);
T('16·inde7.shoe','16·inde7','metres','metres','the diverter technique',
  q=>N_r16inde7(q.v)>=0.2&&N_r16inde7(q.v)<=5?C_r16inde7([[Q(1,3),'one across in three along'],[Q(1,4),'one across in four along'],[Q(2,5),'two across in five along'],[Q(1,5),'one across in five along']].map(([s,t])=>({s,t})),F_r16inde7_shoe,W_r16inde7_shoe,'metres',q):null,
  p=>'that is the width of a sorter’s belt that a parcel must cross; the sliding shoes follow a guide of '+p.t+', so the parcel goes across at that share of the line speed: find the length of line the push takes, in metres',
  F_r16inde7_shoe,W_r16inde7_shoe);
/* merge: the main line's speed to the feed belt's, the line speed over the feed's share along the line */
const F_r16inde7_merge=(p,x)=>qd(x,p.a),
  W_r16inde7_merge=(p,x)=>V_r16inde7(F_r16inde7_merge(p,x),'metres a second',[[qm(x,p.a),'the line speed is multiplied by the share along, not divided'],[x,'the feed is run at the line’s own speed'],[qd(x,qa(Q(1),qn(p.a))),'the share across is used for the share along'],[qd(x,p.c),'the across share is taken as the one that must match']]);
T('16·inde7.merge','16·inde7','metres a second','metres a second','the merge technique',
  q=>N_r16inde7(q.v)>=0.1&&N_r16inde7(q.v)<=3?C_r16inde7([{a:Q(4,5),c:Q(3,5)},{a:Q(3,5),c:Q(4,5)}],F_r16inde7_merge,W_r16inde7_merge,'metres a second',q):null,
  p=>'that is the speed of a take-away belt; a feed belt joins it on a slant, so that a carton moving 1 m along the feed moves '+String(N_r16inde7(p.a))+' m along the main line and '+String(N_r16inde7(p.c))+' m across it, and its speed along the main line must match the main belt’s: find the feed belt’s speed, in metres a second',
  F_r16inde7_merge,W_r16inde7_merge);
//@src
S('16·inde7.s_case','16·inde7','kilograms','a steel casting',()=>{ const n=pk([4,5,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' weighs a steel casting coming down an assembly line at '+AT()+': '+n+' kilograms.'}; });
S('16·inde7.s_belt','16·inde7','metres a second','a belt’s speed',()=>{ const c=pk([[Q(2,5),'0.4'],[Q(1,2),'0.5'],[Q(4,5),'0.8'],[Q(1),'1'],[Q(6,5),'1.2'],[Q(3,2),'1.5'],[Q(2),'2']]), w=pk(WHO); return {v:c[0],story:w+' times a conveyor belt at '+AT()+': it runs at '+c[1]+' metres a second.'}; });
S('16·inde7.s_box','16·inde7','millimetres','a box’s length',()=>{ const n=pk([200,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' measures a box on a packing line at '+AT()+': it is '+n+' mm long.'}; });
