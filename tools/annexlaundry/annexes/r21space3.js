/* 21·space3 How Does a Craft Meet a Station? (spaceflight, rung 21). Techniques: plane, combine, phasing, last-climb, drift, corridor,
   docking, berthing. Numbers only from the page: turning a plane through θ costs 2v sin(θ/2), close to vθ for a small turn (7660 m/s);
   a raise and a turn in one push cost the third side, (v₂ − v₁)² plus the turn's part, against 63 + 40 apart; periods go as r to the
   three halves, a lead divided by the gain each lap gives the laps (60 ÷ 17); the climb starts at a lead of 180° less what the station
   moves in half the ellipse (180 − 175.7); a forward push Δv makes a craft fall behind 3TΔv a lap (3 × 5578 × 0.1); joined mass
   m₁m₂/(m₁ + m₂) (12 and 420 t), energy ½μv² at 0.1 m/s, mean push over a 0.1 m stroke; a leftover drift of 0.01 m/s for 60 s is 0.6 m.
   Other speeds, angles, periods, masses and strokes are cases; the turn's part of a joined push is taken square to the raise and a set
   share of it (3/4, 4/3, 5/12, 12/5), so the third side is exact.
   No link: the corridor technique's cost of holding below runs through 3π. */
//@nl
const W_r21space3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21space3=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
const SQ_r21space3=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* combine: a raise and a turn nearly square to it cost the third side in one push */
const CB_r21space3=[[Q(3,4),'three quarters of',Q(5,4)],[Q(4,3),'four thirds of',Q(5,3)],[Q(5,12),'five twelfths of',Q(13,12)],[Q(12,5),'twelve fifths of',Q(13,5)]];
nl('21·space3.combine',{cite:'the combine technique',mk:()=>{ const c=pick(CB_r21space3); return {r:c[0],rs:c[1],h:c[2]}; },
  say:(p,x,nm)=>'a craft at the slow end of its ellipse needs a raise of '+nm+' m/s, and the turn of its plane alone would need '+p.rs+' that, nearly square to the raise; give the one push that does both, the third side, in m/s',
  f:(x,p)=>qpos(x)?R_r21space3(qm(x,p.h)):null,
  w:(x,p)=>W_r21space3(qm(x,p.h),[['the two pushes are made apart and added',qm(x,qa(Q(1),p.r))],['the smaller is taken off the larger',qm(x,qlt(p.r,Q(1))?qa(Q(1),qn(p.r)):qa(p.r,Q(-1)))],['the larger push alone is taken',qlt(p.r,Q(1))?x:qm(x,p.r)],['the turn alone is taken',qm(x,p.r)]]),
  ln:(x,p,r)=>'√('+qs(x)+'² + ('+qs(p.r)+' × '+qs(x)+')²) = '+qs(x)+' × '+qs(p.h)+' = '+r});
/* phasing: laps to catch up = lead ÷ gain each lap */
nl('21·space3.laps',{cite:'the phasing technique',mk:()=>({g:pick([12,15,18,20,30])}),
  say:(p,x,nm)=>'a capsule in a lower phasing orbit gains '+p.g+' degrees on a station each lap, and the station leads by '+nm+' degrees; give how many laps the capsule needs to catch up',
  f:(x,p)=>qpos(x)&&qlt(x,Q(361))?R_r21space3(qd(x,Q(p.g))):null,
  w:(x,p)=>W_r21space3(qd(x,Q(p.g)),[['the gain is divided by the lead',qd(Q(p.g),x)],['the lead is measured the other way round',qlt(x,Q(360))?qd(qa(Q(360),qn(x)),Q(p.g)):null],['the lead and the gain are multiplied',qm(x,Q(p.g))],['one lap more is counted for the start',qa(qd(x,Q(p.g)),Q(1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.g+' = '+r});
/* phasing: periods go as the radius to the three halves */
nl('21·space3.period',{cite:'the phasing technique',mk:()=>({}),
  say:(p,x,nm)=>'an orbit’s radius is made '+nm+' times as large; periods go as the radius to the three halves, so give the factor by which the lap time grows',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))) return null; const s=SQ_r21space3(x); return s?R_r21space3(qm(x,s)):null; },
  w:x=>{ const s=SQ_r21space3(x); return W_r21space3(qm(x,s),[['the lap time is taken to grow as the radius',x],['the radius is squared',qm(x,x)],['the square root alone is taken',s],['the power is turned round, two thirds',null]]); },
  ln:(x,p,r)=>qs(x)+'^(3/2) = '+r});
/* last-climb: start the climb at a lead of half a turn less what the station moves meanwhile */
nl('21·space3.lead',{cite:'the last-climb technique',mk:()=>({}),
  say:(p,x,nm)=>'during half a lap of the climbing ellipse the station moves '+nm+' degrees round its orbit; give the lead, in degrees, at which the climb must start',
  f:x=>qpos(x)&&qlt(x,Q(180))?R_r21space3(qa(Q(180),qn(x))):null,
  w:x=>W_r21space3(qa(Q(180),qn(x)),[['a full turn is used in place of half',qa(Q(360),qn(x))],['the station’s move is added to half a turn',qa(Q(180),x)],['the station’s move is taken as the lead',x],['the station’s move is halved',qa(Q(180),qn(qd(x,Q(2))))]]),
  ln:(x,p,r)=>'180 − '+qs(x)+' = '+r});
sd('21·space3.counts','21·space3','pushes, leads and radius factors',()=>pick([pick([9,16,30,32,40,45,18,7,5,80]),pick([60,90,120,150,180,240,300]),pick([4,9,Q(1,4),Q(9,4),Q(4,9)]),pick([170,172,175,176])]));
sd('21·space3.raises','21·space3','raises in metres a second',()=>pick([5,7,9,10,16,18,30,32,35,45]));
//@st
const F_r21space3=a=>a.p/a.q, sub_r21space3=(a,b)=>qa(a,qn(b));
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, mega ...): keep amounts that can be so written */
const OK_r21space3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>60000) return false; for(const E of [-9,-6,-3,0,3,6,9]){ let n=v.p*10, d=v.q; if(E<0) n*=Math.pow(10,-E); else d*=Math.pow(10,E); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r21space3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21space3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* plane: metres a second of orbit speed to metres a second of push for a small turn of the plane, vθ */
const PT_r21space3=[[Q(1,100),'a hundredth'],[Q(1,200),'a two-hundredth'],[Q(1,50),'a fiftieth'],[Q(3,100),'three hundredths']];
T('21·space3.plane','21·space3','metres a second','metres a second','the plane technique',
  q=>{ if(F_r21space3(q.v)>12000) return null; const t=pk(PT_r21space3.filter(a=>OK_r21space3(qm(q.v,a[0])))); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is the speed of a craft in a circular orbit, and its plane must be turned through '+p.ts+' of a radian; the push is 2v sin(θ/2), close to v times θ for a small turn: find the push in metres a second',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21space3(qm(x,p.t),[[qm(x,qd(p.t,Q(2))),'the half-angle is used without the 2 in front'],[qm(x,qm(p.t,Q(2))),'the 2 is kept and the angle not halved'],[x,'the whole speed is taken, as if starting again'],[qm(x,qm(p.t,p.t)),'the angle is squared']]));
/* drift: metres a second of a small forward push to metres fallen behind each lap, 3TΔv */
T('21·space3.drift','21·space3','metres a second','metres','the drift technique',
  q=>{ if(F_r21space3(q.v)>5) return null; const T0=pk([5400,5500,5600,5700,6000].filter(t=>OK_r21space3(qm(q.v,Q(3*t))))); return T0?{T:T0}:null; },
  p=>'that is a small forward push given by a craft near a station whose orbit takes '+p.T.toLocaleString('en-US')+' seconds a lap; the push lifts it into a longer orbit, and it falls behind by three periods times the push each lap: find how far behind it falls in one lap, in metres',
  (p,x)=>qm(x,Q(3*p.T)),
  (p,x)=>V_r21space3(qm(x,Q(3*p.T)),[[qm(x,Q(p.T)),'the 3 is left out'],[qm(x,Q(2*p.T)),'the 2 from the orbit’s size is used, not the 3 for its period'],[qm(x,Q(3*p.T,2)),'half a lap is taken'],[qm(x,Q(6*p.T)),'the drift is doubled for the far side']]));
/* docking: tonnes of capsule to tonnes of joined mass with a station of M tonnes */
T('21·space3.mass','21·space3','tonnes','tonnes','the docking technique',
  (q,c)=>{ const m=F_r21space3(q.v); if(m<1/2||m>1000) return null; const M=pk([420,400,300,450,100,60,180,240,20,30,40,90,120,150,200,360,500,600].filter(M=>OK_r21space3(qd(qm(q.v,Q(M)),qa(q.v,Q(M)))))); return M?{M}:null; },
  p=>'that is the mass of a capsule closing on a station of '+p.M+' tonnes; the energy the docking rings must take is set by the joined mass, the two masses multiplied over the two added: find the joined mass in tonnes',
  (p,x)=>qd(qm(x,Q(p.M)),qa(x,Q(p.M))),
  (p,x)=>V_r21space3(qd(qm(x,Q(p.M)),qa(x,Q(p.M))),[[qa(x,Q(p.M)),'the masses are added'],[x,'the capsule’s mass alone is taken'],[qd(qm(x,Q(p.M)),qa(Q(p.M),qn(x))),'the masses are taken away below the line'],[qd(qa(x,Q(p.M)),Q(2)),'the two masses are averaged']]));
/* docking: tonnes of joined mass to joules the ring takes, ½μv² */
const VD_r21space3=[[Q(1,10),'0.1'],[Q(1,20),'0.05'],[Q(3,20),'0.15'],[Q(1,5),'0.2']];
T('21·space3.energy','21·space3','tonnes','joules','the docking technique',
  q=>{ if(F_r21space3(q.v)>500) return null; const v=pk(VD_r21space3.filter(a=>{ const e=qm(q.v,qm(Q(500),qm(a[0],a[0]))); return OK_r21space3(e)&&F_r21space3(e)<=9999; })); return v?{v:v[0],vs:v[1]}:null; },
  p=>'that is the joined mass of a capsule and a station closing at '+p.vs+' m/s; the energy the catching ring must take is half the joined mass times the closing speed squared: find it in joules',
  (p,x)=>qm(x,qm(Q(500),qm(p.v,p.v))),
  (p,x)=>V_r21space3(qm(x,qm(Q(500),qm(p.v,p.v))),[[qm(x,qm(Q(1000),qm(p.v,p.v))),'the half is left out'],[qm(x,qm(Q(500),p.v)),'the speed is not squared'],[qm(x,qd(qm(p.v,p.v),Q(2))),'the tonnes are not turned into kilograms'],[qm(x,qm(Q(250),qm(p.v,p.v))),'the half is taken twice']]));
/* docking: joules over the stroke to newtons of mean push */
const ST_r21space3=[[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(1,2),'0.5']];
T('21·space3.stroke','21·space3','joules','newtons','the docking technique',
  q=>{ if(F_r21space3(q.v)>20000) return null; const s=pk(ST_r21space3.filter(a=>OK_r21space3(qd(q.v,a[0])))); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is the energy a soft-capture ring takes up over a stroke of '+p.ss+' m: find the mean push on it in newtons, the energy over the stroke',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r21space3(qd(x,p.s),[[qm(x,p.s),'the energy is multiplied by the stroke'],[qd(x,qm(p.s,Q(2))),'the stroke is doubled, as for two rings'],[qd(qm(x,Q(2)),p.s),'the energy is doubled, as if half had been taken already'],[x,'the energy is read as the push']]));
/* berthing: centimetres a second of leftover drift to the most seconds the arm may take, before d metres of drift */
T('21·space3.catch','21·space3','centimetres a second','seconds','the berthing technique',
  (q,c)=>{ const u=F_r21space3(q.v); if(u<1/10||u>50) return null; const d=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2'],[Q(3,2),'1.5']].filter(a=>{ const t=qd(qm(a[0],Q(100)),q.v); return OK_r21space3(t)&&F_r21space3(t)<=600; })); return d?{d:d[0],ds:d[1]}:null; },
  p=>'that is the leftover drift of a supply craft waiting with its thrusters off below a station, and the arm must close its snare on the craft before it drifts '+p.ds+' m: find the most seconds the catch may take',
  (p,x)=>qd(qm(p.d,Q(100)),x),
  (p,x)=>V_r21space3(qd(qm(p.d,Q(100)),x),[[qd(p.d,x),'the centimetres are not turned into metres'],[qm(qd(x,Q(100)),p.d),'the speed is multiplied by the distance'],[qd(x,qm(p.d,Q(100))),'the speed is divided by the distance'],[qd(qm(p.d,Q(50)),x),'half the distance is allowed']]));
//@src
S('21·space3.s_orbit','21·space3','metres a second','a station’s orbit',()=>{ const n=pk([7600,7660,7700,7500,7800]), w=pk(WHO); return {v:Q(n),story:w+' reads a station’s orbit speed off a tracking screen at '+AT()+': '+n.toLocaleString('en-US')+' m/s.'}; });
S('21·space3.s_capsule','21·space3','tonnes','a crew capsule',()=>{ const n=pk([8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' reads a crew capsule’s mass off a flight plan at '+AT()+': '+n+' tonnes.'}; });
S('21·space3.s_drift','21·space3','centimetres a second','a craft’s leftover drift',()=>{ const n=pk([1,2,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' reads a supply craft’s leftover drift below a station at '+AT()+': '+n+' cm/s.'}; });
