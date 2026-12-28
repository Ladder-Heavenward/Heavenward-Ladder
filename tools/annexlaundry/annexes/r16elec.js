/* 16·elec How Much Spark or Shock Is Safe? (electrical engineering, rung 16). Techniques: sealing, electrode, step-and-touch,
   spark-starved, fence-pulse, burn-line. Numbers only from the page: a half ball of radius 0.5 m, half its resistance within the first
   radius; 50 amps into the electrode, a rise of about 1,592 volts, ground at 1 m and 2 m half and a quarter of it, a pace of 1 m;
   0.5 microfarads at 24 volts (144 µJ); 20 microfarads at 700 volts (4.9 J); 9000 volts down a row of 100, 500 and 500 ohms, or
   5000 for the weeds cut back; an arc of 3 megawatts for a tenth of a second (300,000 J). Other electrode resistances, radii,
   distances, capacitances, resistances, powers and clearing times are made-up cases.
   No link: the sealing technique reads two code digits against a place, with nothing to compute; the electrode's own resistance
   (ρ over 2πa) and the burn line (a square root over 4π) are not rational, so only the share within a distance and the arc's heat
   are linked. */
//@nl
const W_r16elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* electrode: the share of a half ball's resistance within k radii of its centre is 1 − 1/k */
nl('16·elec.shell',{cite:'the electrode technique',mk:()=>({}),
  say:(p,x,nm)=>'a buried half-ball electrode’s resistance is the sum of thin half shells of soil from its surface out to forever; give the share of it that lies within '+nm+' radii of its centre',
  f:x=>qlt(Q(2),x)&&qlt(x,Q(13))?qa(Q(1),qn(qi(x))):null,
  w:x=>W_r16elec(qa(Q(1),qn(qi(x))),[['the share beyond that distance is given',qi(x)],['the shells are taken to fall as one over the distance squared',qa(Q(1),qn(qi(qm(x,x))))],['half is taken to lie within, whatever the distance',Q(1,2)]]),
  ln:(x,p,r)=>'(1/a − 1/('+qs(x)+'a)) ÷ (1/a) = 1 − 1/'+qs(x)+' = '+r});
sd('16·elec.radii','16·elec','distances in radii',()=>pick([3,4,5,6,10,Q(5,2),Q(7,2)]));
//@st
const F_r16elec=a=>a.p/a.q;
const SI_r16elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16elec=v=>!!v&&v.p>0&&nice(v)&&SI_r16elec(v);
const V_r16elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16elec(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16elec=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* step-and-touch: amps of fault current to the electrode's rise, current times the electrode's resistance */
T('16·elec.rise','16·elec','amps','volts','the step-and-touch technique',
  q=>{ if(F_r16elec(q.v)>2000) return null; const R=pk([25,20,40,10,32].filter(R=>OK_r16elec(qm(q.v,Q(R))))); return R?{R}:null; },
  p=>'that is the current a fault drives into the soil through a buried electrode that resists '+p.R+' ohms: find how far the electrode, and the metal joined to it, rise above the ground far away, in volts',
  (p,x)=>qm(x,Q(p.R)),
  (p,x)=>V_r16elec(qm(x,Q(p.R)),[[qd(x,Q(p.R)),'the current is divided by the resistance'],[qm(x,Q(p.R,2)),'only the half of the resistance within the first radius is counted'],[qa(x,Q(p.R)),'the resistance is added to the current']]));
/* step-and-touch: volts of rise to the touch voltage, hand on the post and feet at r: rise × (1 − a/r) */
const TC_r16elec=[[Q(1,2),Q(1)],[Q(1,2),Q(2)],[Q(1),Q(2)],[Q(1),Q(3)],[Q(1,2),Q(3,2)],[Q(1),Q(4)]];
T('16·elec.touch','16·elec','volts','volts','the step-and-touch technique',
  q=>{ const c=pk(TC_r16elec.filter(([a,r])=>OK_r16elec(qm(q.v,qa(Q(1),qn(qd(a,r))))))); return c?{a:c[0],r:c[1]}:null; },
  p=>'that is how far a fault raises a buried half-ball electrode of radius '+D_r16elec(p.a)+' m, and the post joined to it, above the ground far away, and the ground’s own voltage falls as one over the distance from the electrode’s centre: find the touch voltage for a hand on the post and feet '+D_r16elec(p.r)+' m from the centre, in volts',
  (p,x)=>qm(x,qa(Q(1),qn(qd(p.a,p.r)))),
  (p,x)=>V_r16elec(qm(x,qa(Q(1),qn(qd(p.a,p.r)))),[[qm(x,qd(p.a,p.r)),'the ground’s voltage under the feet is given, not the difference'],[x,'the whole rise is taken, as if the feet stood on far ground'],[qm(x,qa(Q(1),qn(qm(qd(p.a,p.r),qd(p.a,p.r))))),'the ground’s voltage is taken to fall as one over the distance squared']]));
/* step-and-touch: volts of rise to the step voltage across a pace of 1 m from r to r + 1: rise × a × (1/r − 1/(r + 1)) */
const SP_r16elec=[[Q(1,2),Q(1)],[Q(1,2),Q(2)],[Q(1),Q(1)],[Q(1),Q(2)],[Q(1,2),Q(1,2)],[Q(1),Q(3)]];
T('16·elec.step','16·elec','volts','volts','the step-and-touch technique',
  q=>{ const c=pk(SP_r16elec.filter(([a,r])=>OK_r16elec(qm(qm(q.v,a),qa(qi(r),qn(qi(qa(r,Q(1))))))))); return c?{a:c[0],r:c[1]}:null; },
  p=>'that is how far a fault raises a buried half-ball electrode of radius '+D_r16elec(p.a)+' m above the ground far away, and the ground’s voltage falls as one over the distance from its centre: find the step voltage across a pace from '+D_r16elec(p.r)+' m to '+D_r16elec(qa(p.r,Q(1)))+' m from the centre, in volts',
  (p,x)=>qm(qm(x,p.a),qa(qi(p.r),qn(qi(qa(p.r,Q(1)))))),
  (p,x)=>V_r16elec(qm(qm(x,p.a),qa(qi(p.r),qn(qi(qa(p.r,Q(1)))))),[[qm(x,qd(p.a,p.r)),'the ground’s voltage under the nearer foot is given'],[qm(x,qd(p.a,qa(p.r,Q(1)))),'the ground’s voltage under the farther foot is given'],[qm(qm(x,qm(p.a,p.a)),qa(qi(qm(p.r,p.r)),qn(qi(qm(qa(p.r,Q(1)),qa(p.r,Q(1))))))),'the ground’s voltage is taken to fall as one over the distance squared']]));
/* spark-starved and fence-pulse: volts across a store of C microfarads to the energy it holds, ½CV² */
const CP_r16elec=[[Q(1,2),'0.5'],[Q(20),'20'],[Q(1),'1'],[Q(2),'2'],[Q(1,10),'0.1'],[Q(10),'10']];
T('16·elec.store','16·elec','volts','joules','the spark-starved technique',
  (q,c)=>{ if(F_r16elec(q.v)<1||F_r16elec(q.v)>1000) return null; const k=pk(CP_r16elec.filter(([C])=>OK_r16elec(qm(qm(Q(1,2000000),C),qm(q.v,q.v))))); return k?{C:k[0],s:k[1]}:null; },
  p=>'that is the voltage across a store of charge holding '+p.s+' microfarads, and its voltage grows with its charge as it fills, so the energy it holds is the area under the voltage: find that energy in joules',
  (p,x)=>qm(qm(Q(1,2000000),p.C),qm(x,x)),
  (p,x)=>V_r16elec(qm(qm(Q(1,2000000),p.C),qm(x,x)),[[qm(qm(Q(1,1000000),p.C),qm(x,x)),'the area is not halved, as if the voltage stood at its top from the start'],[qm(qm(Q(1,2000000),p.C),x),'the voltage is not squared'],[qm(qm(Q(1,8000000),p.C),qm(x,x)),'the voltage is halved before squaring, so the area is halved twice']]));
/* fence-pulse: volts of an energiser to the voltage at the fence's far end, shared down the row of its own, the wire's and the leak's resistance */
const FR_r16elec=[[100,500,500],[100,500,5000],[100,400,500],[200,300,500],[100,100,800],[100,400,1500]];
T('16·elec.far','16·elec','volts','volts','the fence-pulse technique',
  q=>{ if(F_r16elec(q.v)<100||F_r16elec(q.v)>20000) return null; const c=pk(FR_r16elec.filter(([i,w,l])=>OK_r16elec(qm(q.v,Q(l,i+w+l))))); return c?{i:c[0],w:c[1],l:c[2]}:null; },
  p=>'that is the voltage an electric fence’s energiser puts out; the energiser itself resists '+p.i+' ohms, the long wire '+p.w+' ohms, and weeds touching the wire leak to the ground through '+p.l.toLocaleString('en-US')+' ohms: find the voltage left at the far end, across the leak, in volts',
  (p,x)=>qm(x,Q(p.l,p.i+p.w+p.l)),
  (p,x)=>V_r16elec(qm(x,Q(p.l,p.i+p.w+p.l)),[[qm(x,Q(p.l,p.w+p.l)),'the energiser’s own resistance is left out'],[x,'nothing is taken to be lost down the row'],[qm(x,Q(p.i+p.w,p.i+p.w+p.l)),'the voltage lost on the way is given, not what is left']]));
/* burn-line: watts of arc power to the heat it pours out before the breaker opens, the area under the power */
const AT_r16elec=[[Q(1,10),'a tenth of a second'],[Q(1,20),'a twentieth of a second'],[Q(1,5),'a fifth of a second'],[Q(1,2),'half a second'],[Q(1,50),'20 thousandths of a second']];
T('16·elec.arc','16·elec','watts','joules','the burn-line technique',
  q=>{ if(F_r16elec(q.v)<1000) return null; const t=pk(AT_r16elec.filter(([t])=>OK_r16elec(qm(q.v,t)))); return t?{t:t[0],s:t[1]}:null; },
  p=>'that is the power of an arc across a switchboard’s bars, steady until a breaker opens after '+p.s+': find the heat it pours out, the area under its power over that time, in joules',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r16elec(qm(x,p.t),[[qd(x,p.t),'the power is divided by the time'],[qm(qm(x,p.t),Q(1,2)),'the area is taken as a triangle and halved'],[x,'the power is taken as the heat']]));
//@src
S('16·elec.s_fault','16·elec','amps','a fault into an earth electrode',()=>{ const n=pk([50,40,100,20,80]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' how much current a fault would drive into a post’s earth electrode: '+n+' amps.'}; });
S('16·elec.s_volts','16·elec','volts','a circuit’s working voltage',()=>{ const n=pk([24,12,700,9000,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads the working voltage off a circuit’s label at '+AT()+': '+n.toLocaleString('en-US')+' volts.'}; });
S('16·elec.s_arc','16·elec','watts','an arc on a switchboard',()=>{ const n=pk([3000000,2000000,4000000,1000000]), w=pk(WHO); return {v:Q(n),story:w+' is told at '+AT()+' that an arc in a switchboard could pour out '+(n/1000000)+' megawatts.'}; });
