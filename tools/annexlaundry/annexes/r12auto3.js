/* 12·auto3 How Does Weight Move When a Car Brakes or Turns? (road vehicles). Techniques: lean-against, sideways-path, brake-hardware,
   real-tipping. Numbers only from the page: arms carry a quarter to a half of the load moved (0.30 on the page's car); front springs
   60 N for each mm; lean points 0.05 m and 0.15 m up, track 1.5 m; pistons 2,400 and 800 mm², working radius 0.12 m; valve passes the
   pressure up to 3 N/mm² then rises 0.3 as fast; track 1.6 m, balance point 0.7 m up, lean shift 0.06 m and tyres 0.02 m.
   Other spring rates, lean point heights and tipping cases are teaching cases. */
//@nl
const a3decn=v=>{ for(const d of [1,10,100,1000]) if((v.p*d)%v.q===0) return String(v.p*d/v.q/d); return qs(v); };
/* real-tipping: the tipping figure in the bend from the track, (track/2 − shift) ÷ height */
const A3TIP=[[Q(1,2),Q(1,20)],[Q(3,5),Q(1,10)],[Q(7,10),Q(2,25)],[Q(4,5),Q(1,10)],[Q(1,2),Q(1,10)],[Q(3,5),Q(1,20)],[Q(7,10),Q(1,20)],[Q(4,5),Q(1,20)]];
const a3tip=(x,i)=>{ for(let k=0;k<A3TIP.length;k++){ const [h,s]=A3TIP[(i+k)%A3TIP.length], m=qsub(qd(x,Q(2)),s); if(qpos(m)&&sm(qd(m,h))) return {h,s}; } return null; };
nl('12·auto3.tip',{cite:'the real-tipping technique',mk:()=>({i:rint(0,7)}),
  say:(p,x,nm)=>{ const c=a3tip(x,p.i)||{h:Q(1),s:Q(0)}; return 'a car’s track is '+nm+' m and its balance point '+a3decn(c.h)+' m up; lean and tyre squash shift the balance point '+a3decn(c.s)+' m outward in a bend; give its tipping figure in the bend'; },
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(3),x)||qlt(x,Q(1))) return null; const c=a3tip(x,p.i); return c?qd(qsub(qd(x,Q(2)),c.s),c.h):null; },
  w:(x,p)=>{ const c=a3tip(x,p.i); if(!c) return []; return [['the parked figure is given, the shift left out',qd(qd(x,Q(2)),c.h)],['the shift is added, as if the lean helped',qd(qa(qd(x,Q(2)),c.s),c.h)],['the whole track is used, not half',qd(qsub(x,c.s),c.h)]]; },
  ln:(x,p,r)=>{ const c=a3tip(x,p.i); return 'tipping figure = (track ÷ 2 − shift) ÷ height = ('+qs(x)+' ÷ 2 − '+a3decn(c.s)+') ÷ '+a3decn(c.h)+' = '+r; }});
/* brake-hardware: the front share of braking from each end's piston area times working radius */
nl('12·auto3.split',{cite:'the brake-hardware technique',mk:()=>({b:pick([48,72,96,144])}),
  say:(p,x,nm)=>'with the same pads and tyres all round, a car’s front brakes give piston area times working radius of '+nm+' and its back brakes '+p.b+'; give the front share of braking',
  f:(x,p)=>qpos(x)?qd(x,qa(x,Q(p.b))):null,
  w:(x,p)=>[['the front is divided by the back, not by the sum',qd(x,Q(p.b))],['the back share is given instead',qd(Q(p.b),qa(x,Q(p.b)))],['the shares are taken as equal, front and back',Q(1,2)]],
  ln:(x,p,r)=>'front share = front ÷ (front + back) = '+qs(x)+' ÷ ('+qs(x)+' + '+p.b+') = '+r});
sd('12·auto3.tracks','12·auto3','tracks in metres',()=>pick([Q(3,2),Q(8,5),Q(17,10),Q(9,5),Q(2)]));
sd('12·auto3.brakes','12·auto3','piston area times radius for the front brakes',()=>pick([96,144,192,240,288]));
//@st
const a3dec=v=>{ for(const d of [1,10,100,1000]) if((v.p*d)%v.q===0) return String(v.p*d/v.q/d); return qs(v); };
/* lean-against: the load moved forward to the part left for the springs, once the arms carry their share */
T('12·auto3.arms','12·auto3','newtons','newtons','the lean-against technique',
  q=>{ const s=pk([Q(1,4),Q(1,3),Q(1,2),Q(3,10)].filter(s=>qf(q.v)>=100&&nice(qm(q.v,a3sub1(s))))); return s?{s}:null; },
  p=>'that is the load moved onto a car’s front wheels in hard braking; its front arms point so they carry '+qs(p.s)+' of it without squeezing the springs: find the load left for the springs in newtons',
  (p,x)=>qm(x,a3sub1(p.s)),
  (p,x)=>[[qm(x,p.s),'the arms’ share is given, not what is left for the springs'],[x,'the arms are taken to cut the load moved, so the springs still carry it all'],[qm(x,qa(Q(1),p.s)),'the arms’ share is added to the springs’ load']]);
/* lean-against: the load through the springs to the dive, by the springs' rate */
T('12·auto3.dive','12·auto3','newtons','millimetres','the lean-against technique',
  q=>{ const k=pk([40,50,60,80,100].filter(k=>{ const v=qd(q.v,Q(k)); return qf(q.v)>=100&&nice(v)&&qf(v)>=2&&qf(v)<=150; })); return k?{k}:null; },
  p=>'that is the load the front springs take in braking, and together they give '+p.k+' newtons for each millimetre they are squeezed: find the dive in millimetres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>[[qm(x,Q(p.k)),'the load is multiplied by the spring rate'],[qd(x,Q(2*p.k)),'the rate of both springs is counted again for each spring'],[qd(x,Q(10*p.k)),'newtons per millimetre are taken as newtons per centimetre']]);
/* sideways-path: an axle's sideways push to the load it moves across through its arms, push × lean point height ÷ track */
T('12·auto3.path','12·auto3','newtons','newtons','the sideways-path technique',
  q=>{ const c=pk([[Q(1,20),Q(3,2)],[Q(3,20),Q(3,2)],[Q(1,10),Q(3,2)],[Q(1,10),Q(8,5)],[Q(1,20),Q(8,5)]].filter(([h,t])=>qf(q.v)>=100&&nice(qm(q.v,qd(h,t))))); return c?{h:c[0],t:c[1]}:null; },
  p=>'that is the sideways push on one axle of a car in a bend; that axle’s lean point is '+a3dec(p.h)+' m up and its track '+a3dec(p.t)+' m, and the push times the lean point’s height over the track passes straight through its arms: find that load in newtons',
  (p,x)=>qm(x,qd(p.h,p.t)),
  (p,x)=>[[qm(x,p.h),'the track is left out'],[qm(x,qd(p.t,p.h)),'the track is put over the height'],[qm(x,qd(p.h,qd(p.t,Q(2)))),'half the track is used, as in the tipping figure']]);
/* brake-hardware: the line pressure to one end's clamp, pressure × piston area */
T('12·auto3.clamp','12·auto3','newtons a square millimetre','newtons','the brake-hardware technique',
  q=>{ const a=pk([[2400,'front'],[800,'back']].filter(([a])=>qf(q.v)<=20&&nice(qm(q.v,Q(a))))); return a?{a:a[0],e:a[1]}:null; },
  p=>'that is the pressure the pedal sets in the brake fluid; the '+p.e+' calipers have pistons of '+p.a.toLocaleString('en-US')+' mm² in all, and the clamp is the pressure times the pistons’ area: find the clamp in newtons',
  (p,x)=>qm(x,Q(p.a)),
  (p,x)=>[[qd(Q(p.a),x),'the area is divided by the pressure'],[qm(x,Q(p.a===2400?800:2400)),'the other end’s pistons are used'],[qm(x,Q(p.a,1000)),'the area is taken in square centimetres a thousand times too small']]);
/* brake-hardware: the line pressure to the back pressure through the valve, 3 + 0.3 × (p − 3) above 3 N/mm² (not walked back) */
T('12·auto3.valve','12·auto3','newtons a square millimetre','newtons a square millimetre','the brake-hardware technique',
  (q,c)=>a3gt3(q.v)&&qf(q.v)<=20&&nice(qa(Q(3),qm(Q(3,10),qa(q.v,Q(-3)))))?{}:null,
  ()=>'that is the pressure in a car’s front brake line; a valve in the back line passes it unchanged up to 3 N/mm², then lets the back pressure rise only 0.3 as fast: find the back pressure in newtons a square millimetre',
  (p,x)=>qa(Q(3),qm(Q(3,10),qa(x,Q(-3)))),
  (p,x)=>[[qm(x,Q(3,10)),'the valve is taken to cut the whole pressure from zero'],[x,'the valve is left out'],[qa(Q(3),qm(Q(3,10),x)),'the 3 is added without taking it off the line pressure first']]);
const a3sub1=s=>qa(Q(1),qn(s)), a3gt3=v=>v.p>3*v.q;
//@src
S('12·auto3.s_brake','12·auto3','newtons','load moved forward in braking',()=>{ const n=pk([1800,2000,2400,2700,3000,3600]), w=pk(WHO); return {v:Q(n),story:w+' brakes a test car hard at '+AT()+', and the scales under its wheels show '+n.toLocaleString('en-US')+' newtons move onto the front wheels.'}; });
S('12·auto3.s_line','12·auto3','newtons a square millimetre','brake line pressure',()=>{ const n=pk([2,4,5,6,8,10,13]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge on a car’s front brake line at '+AT()+' during a hard stop: '+n+' newtons a square millimetre.'}; });
//@rg
/* the valve's line: back pressure against front line pressure, bending at 3 N/mm² */
K({id:'12·auto3.valveline',step:'12·auto3',title:'the back pressure through a valve',make(){
  const s=p=>p<=3?p:3+0.3*(p-3), L=pk([[2,'2'],[3,'3'],[8,'4.5'],[13,'6'],[18,'7.5']]), [p,right]=L;
  const o=four(right,[String(p),String(p*0.3).replace(/(\.\d)\d+$/,'$1'),String(3+0.3*p).replace(/(\.\d)\d+$/,'$1'),'3','4.5','6'].filter(v=>v!==right)); if(!o) return null;
  return card(this,{ix:String(p),fig:plot({x:[0,20],y:[0,10],sx:2,sy:1,xl:'front line pressure, N/mm²',yl:'back pressure, N/mm²',parts:[{t:'line',pts:[[0,0],[3,3],[20,s(20)]]},{t:'line',pts:[[0,0],[10,10]]},{t:'dots',pts:[[3,3]]}]},'back pressure against front pressure: equal up to 3, then rising 0.3 as fast'),
    ask:'The bent line is a car’s back brake pressure through its valve; the straight one is the front. What is the back pressure when the front line is at '+p+' N/mm²?',right,opts:o,
    why:'Brake-hardware technique: up to the bend at 3 N/mm² the valve passes the pressure unchanged; past it the back rises only 0.3 as fast. '+(p<=3?'At '+p+' the front line has not reached the bend, so the back pressure is the same, '+right+'.':'At '+p+': 3 + 0.3 × ('+p+' − 3) = '+right+'.')}); }});
