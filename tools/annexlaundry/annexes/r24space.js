/* 24·space Where Can a Spacecraft Park? (spacecraft, rung 24). Techniques: slot, north-south, sun-turning, balance-point,
   off-balance, loop, balance-point trip, swing-by, rock-choice.
   Numbers only from the page: about 46 m/s a year of north-south keeping and 11 m/s held back for the last burn; z = a(m/3M)^(1/3)
   on either side of the small body; the out-of-plane swing of rate √c, a year over √c; the trip budget 3.1 + 0.8 km/s; the swing-by
   change 2v sin(δ/2) with sin(δ/2) = 1/(1 + rv²/GM); an ion tug's propellant, mass × push ÷ exhaust speed, 30 km/s.
   Mass shares, values of c and of rv²/GM, pushes and rock masses are made-up cases.
   No link: slot (a box in degrees times π/180), sun-turning (0.9856° a day, a cosine from J₂), off-balance (e-fold times from
   √28) and the rocket sum's propellant share (e to a power) give no exact values. */
//@st
const SI_r24space=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24space=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24space(v);
const V_r24space=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24space(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* north-south: years of life to the speed budget, 46 m/s a year and 11 m/s for the last burn */
T('24·space.keep','24·space','years','metres a second','the north-south technique',
  (q,c)=>qf(q.v)>=1&&qf(q.v)<=30&&OK_r24space(qa(qm(q.v,Q(46)),Q(11)))?{}:null,
  ()=>'that is the planned life of a craft on the still ring; the Sun and Moon tip its plane, costing about 46 m/s a year to undo, and about 11 m/s is held back to raise it 300 km above the ring at its end: find the whole speed budget in metres a second',
  (p,x)=>qa(qm(x,Q(46)),Q(11)),
  (p,x)=>V_r24space(qa(qm(x,Q(46)),Q(11)),[[qm(x,Q(46)),'the last burn is forgotten'],[qa(Q(46),qm(x,Q(11))),'the yearly cost and the last burn are swapped'],[qm(x,Q(57)),'the last burn is paid every year'],[qa(qm(x,Q(23)),Q(11)),'the burns at the two nodes are taken to share the yearly cost, so half is counted']]));
/* balance-point trip: the push out of low orbit to the whole budget, with 0.8 km/s to match the point */
T('24·space.budget','24·space','kilometres a second of push','kilometres a second of push','the balance-point trip technique',
  (q,c)=>qf(q.v)>=1&&qf(q.v)<=20&&OK_r24space(qa(q.v,Q(4,5)))?{}:null,
  ()=>'that is the push a chemical stage gives to leave low orbit on a long ellipse out to a balance point of the Earth and Moon, and about 0.8 km/s more is needed at the far end to match the point’s motion: find the trip’s whole speed budget',
  (p,x)=>qa(x,Q(4,5)),
  (p,x)=>V_r24space(qa(x,Q(4,5)),[[qa(x,qn(Q(4,5))),'the match is taken off, as if the point gave speed'],[qm(x,Q(4,5)),'the match is multiplied in, not added'],[qa(x,Q(8)),'the 0.8 km/s is read as 8'],[qa(x,Q(8,5)),'the match is counted at both ends']]),{par:1});
/* balance-point: kilometres between the two bodies to the distance of the points beside the small one, a(m/3M)^(1/3) */
T('24·space.point','24·space','kilometres','kilometres','the balance-point technique',
  q=>{ const o=pk([['3 millionths',Q(1,100),Q(1,1000000)],['3 thousandths',Q(1,10),Q(1,1000)],['3 parts in 64,000',Q(1,40),Q(1,64000)]].filter(([w,k])=>OK_r24space(qm(q.v,k)))); return o?{w:o[0],k:o[1],s:o[2]}:null; },
  p=>'that is the distance between a big body and a small one going round it, and the small one has '+p.w+' of the big one’s mass; in a frame turning with it, the leftover push 3n²z balances its pull at z = a(m/3M) to the power 1/3 on either side: find that distance z, in kilometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r24space(qm(x,p.k),[[qm(x,qa(Q(1),qn(p.k))),'the distance from the big body is given'],[qd(x,Q(2)),'the point is put halfway'],[qm(x,qm(p.k,Q(2))),'the inner and outer points are counted as one distance'],[qm(x,p.s),'the cube root is not taken']]));
/* loop: days in the frame's year to days of one out-of-plane swing, a year over √c */
T('24·space.loop','24·space','days','days','the loop technique',
  q=>{ const c=pk([4,9,16,25].filter(c=>qf(q.v)<=1000&&OK_r24space(qd(q.v,Q(Math.sqrt(c)))))); return c?{c,s:Math.sqrt(c)}:null; },
  p=>'that is the time the frame takes to turn once, a year of the small body; out of the plane the leftover pull near a balance point is a plain spring of rate √'+p.c+' = '+p.s+' in units of that year over 2π, so one swing takes the year over '+p.s+': find one swing in days',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V_r24space(qd(x,Q(p.s)),[[qd(x,Q(p.c)),'the rate is taken as '+p.c+', with no root'],[qm(x,Q(p.s)),'the year is multiplied by the rate'],[qd(x,Q(2*p.s)),'half a swing is given']]));
/* swing-by: metres a second relative to the moon to the free change seen from outside, 2v/(1 + rv²/GM) */
T('24·space.swing','24·space','metres a second','metres a second','the swing-by technique',
  q=>{ const s=pk([Q(1,4),Q(1,2),Q(3),Q(4)].filter(s=>OK_r24space(qd(qm(q.v,Q(2)),qa(Q(1),s))))); return s?{s}:null; },
  p=>'that is a rock’s speed relative to a moon as it passes close by, and for the pass chosen rv²/GM comes to '+qs(p.s)+', so the turn δ has sin(δ/2) = 1/(1 + '+qs(p.s)+'); seen from outside, the turn changes its speed by 2v sin(δ/2): find that change in metres a second',
  (p,x)=>qd(qm(x,Q(2)),qa(Q(1),p.s)),
  (p,x)=>V_r24space(qd(qm(x,Q(2)),qa(Q(1),p.s)),[[qd(x,qa(Q(1),p.s)),'the 2 is left off'],[qd(qm(qm(x,Q(2)),p.s),qa(Q(1),p.s)),'rv²/GM is put on top'],[qm(x,Q(2)),'the turn is taken as a full reversal'],[qd(qm(x,Q(2)),p.s),'the 1 is left out of the bottom']]));
/* rock-choice: tonnes of rock to tonnes of ion propellant, mass × push ÷ 30 km/s */
T('24·space.rock','24·space','tonnes','tonnes of propellant','the rock-choice technique',
  q=>{ const d=pk([Q(3,10),Q(1),Q(3,2),Q(3)].filter(d=>OK_r24space(qm(q.v,qd(d,Q(30)))))); return d?{d}:null; },
  p=>'that is the mass of a rock to be moved to an Earth-Moon balance point with a push of '+qs(p.d)+' km/s; an ion tug of exhaust speed 30 km/s spends about the rock’s mass times the push over the exhaust speed: find the propellant in tonnes',
  (p,x)=>qm(x,qd(p.d,Q(30))),
  (p,x)=>V_r24space(qm(x,qd(p.d,Q(30))),[[qm(x,qd(Q(30),p.d)),'the push and the exhaust speed are swapped'],[qm(x,p.d),'the exhaust speed is left out'],[qm(x,qd(p.d,Q(3))),'the exhaust speed is read as 3 km/s']]));
//@src
S('24·space.s_life','24·space','years','a weather satellite’s life',()=>{ const n=pk([10,12,15,18,20]), w=pk(WHO); return {v:Q(n),story:w+' plans a weather satellite over the equator at '+AT()+': it is to work for '+n+' years.'}; });
S('24·space.s_rock','24·space','tonnes','a small rock near the Earth',()=>{ const n=pk([3000,6000,9000,12000,30000]), w=pk(WHO); return {v:Q(n),story:w+' finds a small rock near the Earth from '+AT()+': it holds about '+n.toLocaleString('en-US')+' tonnes.'}; });
S('24·space.s_pass','24·space','metres a second','a rock arriving near the Moon',()=>{ const n=pk([500,1000,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' tracks a rock from '+AT()+' arriving near the Moon at '+n.toLocaleString('en-US')+' metres a second relative to it.'}; });
S('24·space.s_year','24·space','days','a small world’s year',()=>{ const n=pk([360,400,600,720,900]), w=pk(WHO); return {v:Q(n),story:w+' plans a craft for a balance point of a made-up star and world at '+AT()+': the world goes round its star once every '+n+' days.'}; });
