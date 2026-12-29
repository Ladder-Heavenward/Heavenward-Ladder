/* 21·auto What Shapes Turn Inside a Machine? (road vehicles, rung 21). Techniques: tilted-plate, two-turn, squeeze, spoke-length,
   spoke-note, circle-grip. Numbers only from the page: pistons 40 mm out, stroke 2R tan α; corner R, offset e, long half R + e = 115,
   waist R − e = 85, seal lean sin φ = 3e/R, R near six or seven times e; pocket = sweep ÷ (squeeze − 1) (624 ÷ 8 = 78);
   lead = crossings × 720° ÷ spokes (3 × 720 ÷ 36 = 60°), spoke² = rim² + flange² − 2·rim·flange·cos(lead) + offset²;
   pull ratio = (note ratio)², a whole tone flat (8/9)²; sideways balance T_r × 20 = T_l × 38; car 1.6 m wide, radius to its middle.
   Other tilts, offsets, squeezes, wheels and flange offsets are made-up cases. Trig only at exact values: a plate's tilt given by its
   tangent; a lead of 90° (32 spokes four-cross), whose cosine is 0, with whole-number spoke lengths (12-4-3-13, 14-2-5-15,
   20-4-5-21).
   No link: circle-grip's own sum, 4π²R/T², carries π and cannot stay exact; only its radius-to-the-middle step is linked. */
//@nl
const F_r21auto=a=>a.p/a.q;
/* two-turn: the seal's greatest lean has sine 3e over R, R given as so many offsets */
nl('21·auto.lean',{cite:'the two-turn technique',mk:()=>({}),
  say:(p,x,nm)=>'a rotary engine’s rotor has its corners '+nm+' times its offset from the rotor’s centre; give the sine of the greatest lean of a corner’s seal from square to the housing, 3e over R',
  f:x=>qpos(x)&&qlt(Q(3),x)&&F_r21auto(x)<=12?qd(Q(3),x):null,
  w:x=>[['the 3 is left out, as if the short arrow turned with the rotor',qd(Q(1),x)],['the fraction is turned over',qd(x,Q(3))],['the short arrow is taken to turn twice as fast, not three times',qd(Q(2),x)]],
  ln:(x,p,r)=>'sin φ = 3e ÷ R = 3 ÷ '+qs(x)+' = '+r});
/* spoke-length: the lead is the crossings times two whole turns over the spoke count */
nl('21·auto.lead',{cite:'the spoke-length technique',mk:()=>({n:pick([24,32,36,48])}),
  say:(p,x,nm)=>'a wheel with '+p.n+' spokes is laced so that each spoke crosses '+(x&&x.q===1&&x.p===1?'one other':nm+' others')+' from its own flange; give each spoke’s lead, the angle at the axle between its hub hole and its rim hole, in degrees',
  f:(x,p)=>{ const c=wh(x); return c&&c>=1&&c*720<180*p.n?qd(Q(720*c),Q(p.n)):null; },
  w:(x,p)=>[['one whole turn is used, not two',qd(Q(360*x.p),Q(p.n))],['the crossings are left out',qd(Q(720),Q(p.n))],['the spoke’s own hole is counted as a crossing',qd(Q(720*(x.p+1)),Q(p.n))]],
  ln:(x,p,r)=>'lead = '+qs(x)+' × 720° ÷ '+p.n+' = '+r});
sd('21·auto.counts','21·auto','crossings and corner reaches in offsets',()=>pick([1,2,3,4,5,6,7,8]));
//@st
const V3_r21auto=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r21auto=(a,b)=>qa(a,qm(b,Q(-1)));
/* tilted-plate: millimetres of reach to millimetres of stroke, 2R tan α */
T('21·auto.stroke','21·auto','millimetres','millimetres','the tilted-plate technique',
  q=>{ const t=pk([[Q(1,4),'1/4'],[Q(1,5),'1/5'],[Q(3,10),'3/10'],[Q(1,10),'1/10']].filter(([t])=>{ const v=qm(q.v,qm(t,Q(2))); return nice(v)&&qf(q.v)>=5&&qf(q.v)<=200; })); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is how far out from a pump’s shaft a piston sits, parallel to the shaft, riding on a plate tilted from square so that the tangent of its tilt is '+p.ts+'; the piston’s place along the shaft is the reach times that tangent times the cosine of the shaft’s turn (21b5, 21c3): find its stroke, from one end to the other, in millimetres',
  (p,x)=>qm(x,qm(p.t,Q(2))),
  (p,x)=>V3_r21auto(qm(x,qm(p.t,Q(2))),[[qm(x,p.t),'one side of the swing is taken as the whole stroke'],[qd(qm(x,Q(2)),p.t),'the reach is divided by the tangent'],[qm(x,Q(2)),'the tilt is left out']]));
/* two-turn: millimetres of corner reach R to millimetres of the housing's long half R + e or its waist R − e */
T('21·auto.waist','21·auto','millimetres','millimetres','the two-turn technique',
  q=>{ const x=qf(q.v); const c=pk([10,12,14,15,16,20].map(e=>[e,pk(['long half','waist'])]).filter(([e])=>x>3*e&&x<=10*e&&nice(q.v))); return c?{e:c[0],j:c[1]}:null; },
  p=>'that is the reach of each corner of a rotary engine’s rotor from the rotor’s centre, and the centre swings round a circle of radius '+p.e+' mm, three times for each turn of the rotor; a corner traces (R cos θ + e cos 3θ, R sin θ + e sin 3θ): find the housing’s '+p.j+', its reach from the middle '+(p.j==='waist'?'at θ a right angle':'at θ = 0')+', in millimetres',
  (p,x)=>p.j==='waist'?sub_r21auto(x,Q(p.e)):qa(x,Q(p.e)),
  (p,x)=>{ const r=p.j==='waist'?sub_r21auto(x,Q(p.e)):qa(x,Q(p.e)); return V3_r21auto(r,[[p.j==='waist'?qa(x,Q(p.e)):sub_r21auto(x,Q(p.e)),'the '+(p.j==='waist'?'long half':'waist')+' is given instead'],[x,'the offset is left out'],[p.j==='waist'?sub_r21auto(x,Q(3*p.e)):qa(x,Q(3*p.e)),'the offset is taken three times, as for the seal’s lean'],[p.j==='waist'?sub_r21auto(x,Q(2*p.e)):qa(x,Q(2*p.e)),'the offset is counted on both sides']]); },{par:1});
/* squeeze: millilitres a face sweeps to millilitres of the smallest chamber, sweep ÷ (squeeze − 1) */
T('21·auto.pocket','21·auto','millilitres','millilitres','the squeeze technique',
  q=>{ const r=pk([8,9,10,11,12].filter(r=>nice(qd(q.v,Q(r-1)))&&qf(q.v)>=20&&qf(q.v)<=5000)); return r?{r}:null; },
  p=>'that is the sweep of one face of a rotary engine’s rotor, its largest chamber less its smallest, and the engine is to squeeze its charge '+p.r+' to 1, the largest chamber over the smallest: find the smallest chamber, set by the pocket cut in the face, in millilitres',
  (p,x)=>qd(x,Q(p.r-1)),
  (p,x)=>V3_r21auto(qd(x,Q(p.r-1)),[[qd(x,Q(p.r)),'the sweep is divided by the squeeze, as if the smallest chamber were not part of the largest'],[qd(x,Q(p.r+1)),'one is added to the squeeze, not taken away'],[qm(x,Q(p.r-1)),'the sweep is multiplied, not divided']]));
/* spoke-length: millimetres of rim reach to millimetres of spoke, lead 90° so its cosine is 0 */
T('21·auto.spoke','21·auto','millimetres','millimetres','the spoke-length technique',
  (q,c)=>{ const o=[[12,4,3,13],[14,2,5,15],[20,4,5,21]].map(([R,r,d,L])=>{ const k=qd(q.v,Q(R)); return {r:qm(k,Q(r)),d:qm(k,Q(d)),L:qm(k,Q(L))}; }).filter(o=>o.r.q===1&&o.d.q===1&&o.L.q===1&&qf(o.L)>=60&&qf(o.L)<=400); return o.length?pk(o):null; },
  p=>'that is the reach of a wheel’s rim holes from its axle; the hub’s holes lie '+qs(p.r)+' mm from the axle on a flange that stands '+qs(p.d)+' mm out from the wheel’s middle plane, and the wheel has 32 spokes laced four-cross, so each lead is 4 × 720° ÷ 32 = 90°, whose cosine is 0; by the cosine-side rule with the depth’s square added (21h2, 18a7): find each spoke’s length in millimetres',
  (p,x)=>p.L,
  (p,x)=>V3_r21auto(p.L,[[sub_r21auto(x,p.r),'the spoke is taken to run straight out from its hole, the lead and the depth left out'],[x,'the spoke is measured from the axle'],[qa(x,p.d),'the flange’s offset is added as a length, not as a square'],[qa(x,p.r),'the two reaches are added as they stand']]));
/* spoke-note: newtons of pull to newtons at another note, pull going as the note squared */
T('21·auto.note','21·auto','newtons','newtons','the spoke-note technique',
  q=>{ const c=pk([[Q(8,9),'a whole tone flat, at 8/9 of the note'],[Q(9,8),'a whole tone sharp, at 9/8 of the note'],[Q(1,2),'an octave lower, at half the note'],[Q(3,2),'a fifth higher, at 3/2 of the note'],[Q(4,5),'a third lower, at 4/5 of the note']].filter(([k])=>{ const v=qm(q.v,qm(k,k)); return nice(v)&&qf(v)>=10&&qf(v)<=5000; })); return c?{k:c[0],s:c[1]}:null; },
  p=>'that is the pull on a spoke that sounds at the right note; a spoke of the same length and gauge sounds '+p.s+', and pulls go as the squares of the notes, by T = μ(2Lf)²: find the pull on that spoke in newtons',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V3_r21auto(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the pull is taken to go as the note, not its square'],[qd(x,qm(p.k,p.k)),'the square of the ratio is turned over'],[x,'the note is taken not to change the pull']]));
/* spoke-note: newtons on a right spoke to newtons on a left spoke, pulls balanced by their offsets */
T('21·auto.side','21·auto','newtons','newtons','the spoke-note technique',
  q=>{ const c=pk([[20,40],[24,36],[18,36],[20,30],[21,35],[16,40]].filter(([a,b])=>{ const v=qm(q.v,Q(a,b)); return nice(v)&&qf(v)>=10&&qf(v)<=5000; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the pull on each spoke from a rear wheel’s right flange, which stands '+p.a+' mm out from the middle plane, to make room for the gears; the left flange stands '+p.b+' mm out, and each spoke pulls the rim toward its flange by its pull times its offset over its length (21b5), the lengths taken as equal: find the pull on each left spoke for the rim to sit centred, in newtons',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V3_r21auto(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the offsets are put the wrong way up, so the far side pulls harder'],[x,'both sides are given the same pull'],[qm(x,Q(p.b-p.a,p.b)),'the difference of the offsets is used']]));
/* circle-grip: metres of painted radius to metres of radius to the car's middle */
T('21·auto.mid','21·auto','metres','metres','the circle-grip technique',
  q=>{ const c=pk([[Q(7,5),'1.4'],[Q(3,2),'1.5'],[Q(8,5),'1.6'],[Q(9,5),'1.8']].filter(([w])=>{ const v=qa(q.v,qd(w,Q(2))); return nice(v)&&qf(q.v)>=8&&qf(q.v)<=200; })); return c?{w:c[0],ws:c[1]}:null; },
  p=>'that is the radius of a level circle painted for a grip test; a car '+p.ws+' m between its wheels is driven round with its inner wheels on the line, and the radius that belongs in the pull 4π²R over T² is the one to the car’s middle: find that radius in metres',
  (p,x)=>qa(x,qd(p.w,Q(2))),
  (p,x)=>V3_r21auto(qa(x,qd(p.w,Q(2))),[[qa(x,p.w),'the whole width is added, as if the outer wheels set the radius'],[sub_r21auto(x,qd(p.w,Q(2))),'half the width is taken off, as if the car ran inside the line'],[x,'the painted line is taken as the car’s path']]),{par:1});
//@src
S('21·auto.s_pump','21·auto','millimetres','a pump’s pistons',()=>{ const n=pk([30,35,40,45,50]), w=pk(WHO); return {v:Q(n),story:w+' opens a car’s air-conditioning pump at '+AT()+': its pistons sit '+n+' millimetres from the shaft’s line.'}; });
S('21·auto.s_circle','21·auto','metres','a grip-test circle',()=>{ const n=pk([20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' paints a level circle for a grip test at '+AT()+': its radius is '+n+' metres.'}; });
S('21·auto.s_spoke','21·auto','newtons','a spoke’s pull',()=>{ const n=pk([640,800,900,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' trues a bicycle wheel at '+AT()+' and sets one spoke to a pull of '+n.toLocaleString('en-US')+' newtons.'}; });
