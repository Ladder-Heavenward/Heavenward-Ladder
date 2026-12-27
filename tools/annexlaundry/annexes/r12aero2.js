/* 12·aero2 How Does a Wing Make Lift? (aircraft). Techniques: section, lift-rule, angle, stall, stall-speed.
   Numbers only from the page: thickness 12 in 100 and camber 2 in 100 of the chord; air 1.2 kg a cubic metre; wing 16 m²; lift share
   0.1 a degree from zero at 2 degrees below the chord; stalling angle about 15 degrees, greatest share 1.5 (2.0 with flaps); approach at
   1.3 times the stall speed. Other wing areas, shares and section thicknesses are teaching cases.
   The stall technique (past the stalling angle the share falls) is a judgement, not an amount: it is read in the //@rg kind. */
//@nl
/* lift-rule: the lift share needed in level flight, weight ÷ (½ρv² × area), at 50 m/s, 1.2 kg/m³ and 16 m² (1500 N each m², 24,000 N for a share of 1) */
nl('12·aero2.share',{cite:'the lift-rule technique',mk:()=>({v:pick([50,25])}),
  say:(p,x,nm)=>'an aircraft weighing '+nm+' thousand newtons flies level at '+p.v+' m/s through air of 1.2 kg a cubic metre, on a wing of 16 m²; give the lift share the wing must give',
  f:(x,p)=>qpos(x)&&qlt(x,Q(40))?qd(x,Q(p.v===50?24:6)):null,
  w:(x,p)=>[['the half is left off the air’s push',qd(x,Q(p.v===50?48:12))],['the speed is not squared',qm(x,p.v===50?Q(25,12):Q(25,6))],['the area is left out',qm(x,p.v===50?Q(2,3):Q(8,3))]],
  ln:(x,p,r)=>'share = weight ÷ (½ × 1.2 × '+p.v+'² × 16) = '+qs(x)+' thousand ÷ '+(p.v===50?'24':'6')+' thousand = '+r});
/* angle: the angle of attack from the lift share needed, share = 0.1 × (angle + 2), on the straight line below the stall */
nl('12·aero2.angle',{cite:'the angle technique',mk:()=>({}),
  say:(p,x,nm)=>'a cambered wing’s lift share grows by 0.1 for each degree and is zero at 2 degrees below the chord line; give the angle of attack, in degrees, that gives a share of '+nm,
  f:x=>qpos(x)&&qlt(x,Q(3,2))?qsub(qm(x,Q(10)),Q(2)):null,
  w:x=>[['the 2 degrees below the chord are added, not taken off',qa(qm(x,Q(10)),Q(2))],['the share is taken as the angle with no camber',qm(x,Q(10))],['the share is divided into 0.1 the wrong way',qsub(qd(Q(1,10),x),Q(2))]],
  ln:(x,p,r)=>'angle = share ÷ 0.1 − 2 = '+qs(x)+' × 10 − 2 = '+r});
sd('12·aero2.weights','12·aero2','aircraft weights in thousands of newtons',()=>pick([6,8,10,12,15,18]));
sd('12·aero2.shares','12·aero2','lift shares',()=>pick([Q(2,5),Q(1,2),Q(3,5),Q(4,5),Q(1),Q(6,5)]));
//@st
/* section: the chord to the thickness, in millimetres */
T('12·aero2.thick','12·aero2','metres','millimetres','the section technique',
  q=>{ const t=pk([9,12,15,18].filter(t=>qf(q.v)<=6&&nice(qm(q.v,Q(10*t))))); return t?{t}:null; },
  p=>'that is the chord of a wing’s section, front edge to back edge, and the section is '+p.t+' in 100 thick: find its thickness in millimetres',
  (p,x)=>qm(x,Q(10*p.t)),
  (p,x)=>[[qm(x,Q(p.t,100)),'the thickness in metres is written as millimetres'],[qm(x,Q(20)),'the camber of 2 in 100 is used for the thickness'],[qm(x,Q(p.t)),'the share is taken as '+p.t+' in 1000, not in 100']]);
/* lift-rule: the speed to the air's push on each square metre, ½ × 1.2 × v², in kilopascals (not walked back: a square) */
T('12·aero2.push','12·aero2','metres a second','kilopascals','the lift-rule technique',
  (q,c)=>isInt(q.v)&&q.v.p>=10&&q.v.p<=120?{}:null,
  ()=>'that is an aircraft’s speed through air of 1.2 kg a cubic metre, and the air’s push on each square metre of wing, at a share of 1, is half the density times the speed squared: find it in kilopascals',
  (p,x)=>qm(qm(x,x),Q(6,10000)),
  (p,x)=>[[qm(qm(x,x),Q(12,10000)),'the half is left off'],[qm(x,Q(6,10000)),'the speed is not squared'],[qm(qm(x,x),Q(1,2000)),'the density is left out']]);
/* lift-rule: the push on each square metre to the lift, × 1000 × area × lift share */
T('12·aero2.lift','12·aero2','kilopascals','newtons','the lift-rule technique',
  q=>{ const c=pk([[16,Q(2,5)],[16,Q(1,2)],[12,Q(1,2)],[20,Q(2,5)],[16,Q(1)]].filter(([s,k])=>qf(q.v)<=5&&nice(qm(q.v,Q(1000*s*k.p,k.q))))); return c?{s:c[0],k:c[1]}:null; },
  p=>'that is the air’s push on each square metre of a wing at a lift share of 1; the wing is '+p.s+' m² and works at a lift share of '+qs(p.k)+': find its lift in newtons',
  (p,x)=>qm(x,Q(1000*p.s*p.k.p,p.k.q)),
  (p,x)=>[[qm(x,Q(1000*p.s)),'the lift share is left out'],[qm(x,Q(1000*p.k.p,p.k.q)),'the area is left out'],[qm(x,Q(p.s*p.k.p,p.k.q)),'the kilopascals are taken as pascals']]);
/* stall-speed: the weight to the stall speed, v² = 2W ÷ (1.2 × area × greatest share) (not walked back: a square root) */
const a2SS=[8,9,10,12,15,16,18,20,24,25,30,36,40].flatMap(s=>[Q(6,5),Q(3,2),Q(8,5),Q(2)].map(m=>[s,m]));
const a2sq=v=>{ if(!v||v.q!==1) return null; const r=Math.round(Math.sqrt(v.p)); return r*r===v.p?r:null; };
T('12·aero2.stall','12·aero2','newtons','metres a second','the stall-speed technique',
  (q,c)=>{ const k=pk(a2SS.filter(([s,m])=>{ const r=a2sq(qd(qm(q.v,Q(2)),qm(Q(6,5),qm(Q(s),m)))); return r&&r>=10&&r<=80; })); return k?{s:k[0],m:k[1],f:k[1].p===2&&k[1].q===1}:null; },
  p=>'that is the weight of an aircraft with a wing of '+p.s+' m² whose greatest lift share is '+qs(p.m)+(p.f?' with flaps down':'')+', in air of 1.2 kg a cubic metre; the stall speed squared is twice the weight over the density times the area times the greatest share: find the stall speed in metres a second',
  (p,x)=>Q(a2sq(qd(qm(x,Q(2)),qm(Q(6,5),qm(Q(p.s),p.m))))),
  (p,x)=>{ const v=Q(a2sq(qd(qm(x,Q(2)),qm(Q(6,5),qm(Q(p.s),p.m))))); return [[qm(v,v),'the square root is not taken'],[qm(v,Q(2)),'the 2 is taken outside the root'],[qd(v,Q(2)),'the 2 is put below instead of on top, as a half of a half']]; });
/* stall-speed: the flaps-down stall speed to the approach speed, 1.3 times */
T('12·aero2.approach','12·aero2','metres a second','metres a second','the stall-speed technique',
  q=>{ const v=qm(q.v,Q(13,10)); return qf(q.v)>=10&&qf(q.v)<=60&&nice(v)?{}:null; },
  ()=>'that is an aircraft’s stall speed with flaps down, and it approaches to land at 1.3 times it, a margin for gusts and turns: find the approach speed in metres a second',
  (p,x)=>qm(x,Q(13,10)),
  (p,x)=>[[qa(x,Q(13,10)),'1.3 is added instead of multiplied'],[qd(x,Q(13,10)),'the speed is divided by 1.3'],[qm(x,Q(169,100)),'the margin is squared, as the push would be']]);
//@src
S('12·aero2.s_weight','12·aero2','newtons','an aircraft’s weight',()=>{ const n=pk([7200,9000,10800,12000,14400,18000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a light training aircraft, fuelled and loaded, at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('12·aero2.s_speed','12·aero2','metres a second','an aircraft’s cruise speed',()=>{ const n=pk([30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads the cruise speed of a light aircraft at '+AT()+': '+n+' metres a second.'}; });
//@rg
/* the wing's lift share against its angle of attack, from the page's table */
K({id:'12·aero2.liftcurve',step:'12·aero2',title:'where a wing stalls',make(){
  const P=[[0,0.2],[4,0.6],[8,1.0],[12,1.35],[15,1.5],[17,1.3],[20,1.0]];
  const Qs=[['At what angle of attack, in degrees, is the lift share greatest?','15',['12','17','20','8'],'the share climbs on a straight line and tops out at 1.5 at 15 degrees, the stalling angle; past it the air leaves the top surface and the share falls.'],
    ['Past the stall, at what angle in degrees does the share fall back to what it was at 8 degrees?','20',['15','17','12','4'],'the share at 8 degrees is 1.0; past the top at 15 degrees the curve comes down to 1.0 again at 20 degrees. Same share, but the wing is stalled there.'],
    ['Below the stall, at what angle in degrees is the lift share 0.6?','4',['6','0','8','2'],'on the straight part the share is 0.1 a degree from zero at −2 degrees: 0.1 × (4 + 2) = 0.6.'],
    ['At how many degrees below the chord line does the straight line reach a share of zero?','2',['0','4','1','15'],'0.1 a degree, and 0.2 at 0 degrees: the share is zero 2 degrees below the chord, because the camber lifts even at no angle.']];
  const i=ri(0,3), [ask,right,ws,why]=Qs[i], o=four(right,ws.filter(v=>v!==right)); if(!o) return null;
  return card(this,{ix:String(i),fig:plot({x:[-4,22],y:[0,2],sx:2,sy:0.5,xl:'angle of attack, degrees',yl:'lift share',parts:[{t:'line',pts:[[-2,0]].concat(P)},{t:'dots',pts:P}]},'lift share against angle of attack: a straight rise to a top, then a fall'),
    ask:'The curve gives a wing’s lift share against its angle of attack. '+ask,right,opts:o,why:'Angle and stall techniques: '+why}); }});
