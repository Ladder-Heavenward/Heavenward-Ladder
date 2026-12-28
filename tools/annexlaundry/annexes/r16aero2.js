/* 16·aero2 How Hard Can a Plane Be Pulled? (aircraft, rung 16). Techniques: load-factor, limit, most-pull, envelope, manoeuvring-speed.
   Numbers only from the page: pull-up limits 3.8 everyday, 4.4 light aerobatics, 6 full aerobatics, 2.5 airliner, push-down 1.52, 1.76, 3,
   1; breaking load 1.5 times the limit; most load factor (v/v_s)², a plane held at n stalls at √n times v_s; never-exceed speed 0.9 of the
   dive speed; manoeuvring speed falls as the square root of the weight. Load factors and weight shares that are perfect squares
   (4, 9/4, 25/16, 16/9; 81/100, 64/81, 16/25, 9/16, 49/64) are made-up cases, so the roots stay exact.
   No link: load-factor (lift over weight in a banked turn needs rung 21's cos, and the 60° case is one fixed number, 2);
   the manoeuvring speed as v_s √3.8 (an irrational root: only its fall with the weight is linked); gusts (rung 21). */
//@nl
const W_r16aero2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* most-pull: a wing at k times its stall speed gives at most k² times the weight in lift */
nl('16·aero2.most',{cite:'the most-pull technique',mk:()=>({}),
  say:(p,x,nm)=>'a plane flies at '+nm+' times the speed at which its wing stalls in level flight; give the most load factor its wing can give there, the speed over the stall speed, squared',
  f:x=>qpos(x)&&x.q<=3&&x.p>x.q&&x.p<=4*x.q?qm(x,x):null,
  w:x=>W_r16aero2(qm(x,x),[['the pull is taken to grow in step with the speed',x],['the ratio is doubled, not squared',qm(x,Q(2))],['the ratio is cubed',qm(x,qm(x,x))],['the stall speed over the speed is squared',qd(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'n_max = (v / v_s)² = '+qs(x)+'² = '+r});
sd('16·aero2.ratios','16·aero2','speeds over the stall speed',()=>pick([Q(3,2),Q(2),Q(5,2),Q(3),Q(4,3),Q(5,3),Q(7,3),Q(5,4)]));
//@st
const SI_r16aero2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16aero2=v=>nice(v)&&SI_r16aero2(v);
const V_r16aero2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16aero2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16aero2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r16aero2=a=>a.p/a.q;
/* limit: newtons of weight at the heaviest to newtons of limit lift, by the kind of flying; the push-down limit is the slip */
const K_r16aero2=[['everyday flying',Q(19,5),Q(38,25)],['light aerobatics and spins',Q(22,5),Q(44,25)],['full aerobatics',Q(6),Q(3)],['a jet airliner',Q(5,2),Q(1)]];
T('16·aero2.limit','16·aero2','newtons','newtons','the limit technique',
  q=>{ if(F_r16aero2(q.v)>2000000||F_r16aero2(q.v)<1000) return null; const k=pk(K_r16aero2.filter(k=>OK_r16aero2(qm(q.v,k[1])))); return k?{kind:k[0],n:k[1],d:k[2]}:null; },
  p=>'that is the weight of a plane at its heaviest, built for '+p.kind+' with a pull-up limit load factor of '+D_r16aero2(p.n)+' and a push-down limit of '+D_r16aero2(p.d)+'; at the pull-up limit the wing lifts that many times the weight: find the limit lift in newtons',
  (p,x)=>qm(x,p.n),
  (p,x)=>V_r16aero2(qm(x,p.n),[[qm(x,qm(p.n,Q(3,2))),'the breaking load, 1.5 times the limit, is given as the limit'],[qm(x,qa(p.n,Q(-1))),'the 1 g of level flight is taken off the load factor'],[qm(x,p.d),'the push-down limit is read for the pull-up one'],[qd(x,p.n),'the weight is divided by the load factor']]));
/* limit: newtons of limit lift to newtons the structure must hold before it breaks, 1.5 times */
T('16·aero2.break','16·aero2','newtons','newtons','the limit technique',
  q=>F_r16aero2(q.v)<=5000000&&OK_r16aero2(qm(q.v,Q(3,2)))?{}:null,
  ()=>'that is the limit lift on a plane’s wing, the most it should ever meet in service, where the structure must spring back unharmed; it must not break below 1.5 times the limit: find the breaking load in newtons',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r16aero2(qm(x,Q(3,2)),[[qm(x,Q(2,3)),'the limit is divided by the margin'],[qm(x,Q(9,4)),'the margin of 1.5 is put on twice'],[qm(x,Q(5,2)),'the margin is added to the load factor as 1 + 1.5'],[qm(x,Q(1,2)),'only the margin above the limit, half of it, is given']]));
/* most-pull: metres a second of stall speed at load factor 1 to the stall speed held at load factor n, times √n */
const R_r16aero2=[[Q(4),Q(2)],[Q(9,4),Q(3,2)],[Q(25,16),Q(5,4)],[Q(16,9),Q(4,3)]];
T('16·aero2.stall','16·aero2','metres a second','metres a second','the most-pull technique',
  q=>{ if(F_r16aero2(q.v)>200) return null; const k=pk(R_r16aero2.filter(k=>OK_r16aero2(qm(q.v,k[1])))); return k?{n:k[0],r:k[1]}:null; },
  p=>'that is the speed at which a plane’s wing stalls in level flight, at load factor 1; held in a pull at a load factor of '+(p.n.q===9?qs(p.n):D_r16aero2(p.n))+', its wing stalls at the square root of the load factor times that speed: find the stall speed in the pull, in metres a second',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r16aero2(qm(x,p.r),[[qm(x,p.n),'the load factor is used without its square root'],[qd(x,p.r),'the stall speed is taken to fall in a pull'],[qd(x,p.n),'the speed is divided by the load factor'],[x,'the stall speed is taken as fixed whatever the pull']]));
/* manoeuvring-speed: metres a second of manoeuvring speed at the heaviest to the speed at a lighter weight, times √(share) */
const M_r16aero2=[[Q(81,100),Q(9,10)],[Q(64,81),Q(8,9)],[Q(16,25),Q(4,5)],[Q(9,16),Q(3,4)],[Q(49,64),Q(7,8)]];
T('16·aero2.manv','16·aero2','metres a second','metres a second','the manoeuvring-speed technique',
  q=>{ if(F_r16aero2(q.v)>200) return null; const k=pk(M_r16aero2.filter(k=>OK_r16aero2(qm(q.v,k[1])))); return k?{s:k[0],r:k[1]}:null; },
  p=>'that is the manoeuvring speed of a plane at its heaviest; loaded to '+qs(p.s)+' of that weight, its manoeuvring speed falls as the square root of the weight: find the manoeuvring speed at the lighter weight, in metres a second',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r16aero2(qm(x,p.r),[[qm(x,p.s),'the speed is taken to fall in step with the weight'],[qd(x,p.r),'the lighter plane is taken to have a higher manoeuvring speed'],[x,'the manoeuvring speed is taken not to change with the weight'],[qm(x,qm(p.s,p.s)),'the weight share is squared, not rooted']]));
/* envelope: metres a second of dive speed to the never-exceed speed, 0.9 of it */
T('16·aero2.vne','16·aero2','metres a second','metres a second','the envelope technique',
  q=>F_r16aero2(q.v)<=400&&OK_r16aero2(qm(q.v,Q(9,10)))?{}:null,
  ()=>'that is the dive speed of a plane, the fastest its makers test and design for; the pilot is given a never-exceed speed of 0.9 of it, to keep a margin: find the never-exceed speed in metres a second',
  (p,x)=>qm(x,Q(9,10)),
  (p,x)=>V_r16aero2(qm(x,Q(9,10)),[[x,'the dive speed itself is given to the pilot'],[qm(x,Q(10,9)),'the dive speed is divided by 0.9'],[qm(x,Q(1,10)),'the margin is given, not the speed left'],[qm(x,Q(3,2)),'the 1.5 margin of the loads is used for the speeds']]));
//@src
S('16·aero2.s_weight','16·aero2','newtons','a light plane’s weight',()=>{ const n=pk([6000,8000,9000,10000,12000,15000]), w=pk(WHO); return {v:Q(n),story:w+' reads in a light plane’s book at '+AT()+' that it weighs '+n.toLocaleString('en-US')+' newtons at its heaviest.'}; });
S('16·aero2.s_stall','16·aero2','metres a second','a wing’s stall speed',()=>{ const n=pk([20,24,25,28,30,32,36,40]), w=pk(WHO); return {v:Q(n),story:w+' reads in a light plane’s book at '+AT()+' that its wing stalls at '+n+' metres a second in level flight.'}; });
