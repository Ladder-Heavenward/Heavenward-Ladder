/* 21·space5 How Does a Spacecraft Know Which Way It Faces? (spacecraft, rung 21). Techniques: sun-sensor, star-camera, rate-gyro, blending,
   turning-loop. Numbers only from the page: a cell gives cos θ of its full current; star spots (2, 0) and (−1, 1.5) on a 50 mm lens, a·b
   = −2 + 0 + 2500; fibre gyro biases of 0.01° and 10° an hour; a carried angle of 20 + 0.5 × 10 = 25°, a miss of 0.040°, a share of 0.25,
   0.25 × 0.040/10 added to the rate; a loop of K = 20 N m a radian on a spin sum of 2000 kg m², √(K/I) = 0.1, wheels of 0.2 N m reaching
   it at 0.01 rad. Tilts as right triangles of sides 3, 4, 5 and the other focal lengths, gains and spin sums are made-up cases.
   No link: the slit sensor's arctangent and the fibre gyro's gap (2LRΩ/c²) never come out exact; the swing time 2π√(I/K) holds π. */
//@nl
const W_r21space5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* star-camera: two spots (x, y) on a lens of focal length f lie along (x, y, f); their dot product is x₁x₂ + y₁y₂ + f² */
nl('21·space5.dot',{cite:'the star-camera technique',mk:()=>pick([{a:'2, 0',b:'−1, 1.5',c:-2,s:'2 × (−1) + 0 × 1.5'},{a:'1, 2',b:'2, 1',c:4,s:'1 × 2 + 2 × 1'},{a:'3, 0',b:'0, 2',c:0,s:'3 × 0 + 0 × 2'},{a:'1, 1',b:'−1, 2',c:1,s:'1 × (−1) + 1 × 2'}]),
  say:(p,x,nm)=>'two star spots on a camera whose lens has a focal length of '+nm+' mm sit at ('+p.a+') and ('+p.b+') mm from the grid’s centre, so the stars lie along (x, y, f); give the dot product of the two directions, parts multiplied and added',
  f:(x,p)=>{ const n=wh(x); if(!(n>=4)) return null; const r=n*n+p.c; return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r21space5(Q(n*n+p.c),[['the spots’ own parts are left out',Q(n*n)],['the focal length is doubled, not squared',Q(2*n+p.c)],['the focal length is counted once for each star',Q(2*n*n+p.c)],['the spots’ parts are taken away, not added',Q(n*n-p.c)]]); },
  ln:(x,p,r)=>p.s+' + '+qs(x)+'² = '+r});
/* blending: move the carried angle a share k of the way toward the star reading */
nl('21·space5.blend',{cite:'the blending technique',mk:()=>pick([{k:Q(1,4),m:Q(2),ms:'2 degrees more'},{k:Q(1,4),m:Q(-2),ms:'2 degrees less'},{k:Q(1,2),m:Q(1),ms:'1 degree more'},{k:Q(1,3),m:Q(3),ms:'3 degrees more'},{k:Q(1,3),m:Q(-3),ms:'3 degrees less'},{k:Q(1,4),m:Q(4),ms:'4 degrees more'}]),
  say:(p,x,nm)=>'a gyro carries a craft’s angle forward to '+nm+' degrees, and the star camera then reads '+p.ms+'; give the blended angle, moved a share '+qs(p.k)+' of the way toward the star reading, in degrees',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(x,qm(p.k,p.m)); return qpos(r)?r:null; },
  w:(x,p)=>W_r21space5(qa(x,qm(p.k,p.m)),[['the angle is set to the star reading, a share of 1',qa(x,p.m)],['the star reading is ignored, a share of 0',x],['the miss is taken the wrong way',qsub(x,qm(p.k,p.m))],['the share left over is used instead of the share',qa(x,qm(qsub(Q(1),p.k),p.m))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.k)+' × ('+qs(p.m)+') = '+r});
/* blending: the gyro's bias guess moves by a share of the miss over the time since the last reading */
nl('21·space5.bias',{cite:'the blending technique',mk:()=>pick([{k:Q(1,4),t:10},{k:Q(1,4),t:5},{k:Q(1,2),t:10},{k:Q(1,2),t:4},{k:Q(1,3),t:2},{k:Q(1,4),t:2}]),
  say:(p,x,nm)=>'the star reading misses the gyro’s carried angle by '+nm+' hundredths of a degree, '+p.t+' seconds after the last reading; give how much the gyro’s rate guess moves, a share '+qs(p.k)+' of the miss over the time, in hundredths of a degree a second',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qm(p.k,x),Q(p.t)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r21space5(qd(qm(p.k,x),Q(p.t)),[['the time is left out',qm(p.k,x)],['the share is left out',qd(x,Q(p.t))],['the miss is multiplied by the time',qm(qm(p.k,x),Q(p.t))],['the share is divided in, not multiplied',qd(x,qm(p.k,Q(p.t)))]]),
  ln:(x,p,r)=>qs(p.k)+' × '+qs(x)+' ÷ '+p.t+' = '+r});
sd('21·space5.counts','21·space5','focal lengths, angles and misses',()=>pick([pick([10,12,15,20,25,30]),pick([20,24,25,30,40,45,60,90]),pick([2,4,6,8,10,12])]));
//@st
const B_r21space5=BigInt, PR_r21space5=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21space5={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r21space5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21space5){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21space5[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r21space5[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21space5(Math.round(v.p)), d=B_r21space5(v.q); if(k>=0) n*=B_r21space5(10)**B_r21space5(k); else d*=B_r21space5(10)**B_r21space5(-k); if(n%d!==B_r21space5(0)) continue; const t=n/d; if(t>=B_r21space5(10)&&t<B_r21space5(10000)) return true; } return false; };
const V_r21space5=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21space5(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r21space5=v=>String(+(v.p/v.q).toFixed(4));
/* sun-sensor: a cell tilted from the sun by θ gives cos θ of its full current; tilts as 3-4-5 triangles */
T('21·space5.cell','21·space5','amps','amps','the sun-sensor technique',
  q=>{ const c=pk([[Q(3,4),Q(4,5),Q(3,5)],[Q(4,3),Q(3,5),Q(4,5)]].filter(c=>OK_r21space5(qm(q.v,c[1]),'amps'))); return c?{t:c[0],c:c[1],s:c[2]}:null; },
  p=>'that is the full current of a sun cell facing the sun square on; the sun now lies off the cell’s outward line by an angle whose tangent is '+qs(p.t)+', and the cell catches cos θ of the light: find its current in amps',
  (p,x)=>qm(x,p.c),
  (p,x)=>V_r21space5(qm(x,p.c),[[qm(x,p.s),'the sine is used for the cosine'],[qm(x,p.t),'the tangent is used for the cosine'],[x,'the tilt is ignored'],[qd(x,p.c),'the full current is divided by the cosine']],'amps'));
/* rate-gyro: a bias b adds b to every reading, so the angle wanders off by b times the time */
T('21·space5.drift','21·space5','hours','degrees of angle','the rate-gyro technique',
  q=>{ const b=pk([[Q(1,100),'a hundredth of a degree'],[Q(1,10),'a tenth of a degree'],[Q(2),'2 degrees'],[Q(10),'10 degrees']].filter(b=>OK_r21space5(qm(q.v,b[0]),'degrees of angle'))); return b?{b:b[0],bs:b[1]}:null; },
  p=>'that is how long a rate gyro is trusted alone, and its bias, the steady rate it reads when the craft is still, is '+p.bs+' an hour; the angle wanders off by the bias times the time: find how far off it is, in degrees of angle',
  (p,x)=>qm(x,p.b),
  (p,x)=>V_r21space5(qm(x,p.b),[[qd(x,p.b),'the time is divided by the bias'],[qm(qm(x,x),p.b),'the time is squared, as for a fall'],[p.b,'the bias is taken as the whole error'],[qm(x,qm(p.b,Q(60))),'the bias is taken as a minute’s']],'degrees of angle'));
/* turning-loop: the wheels' most twist reached at an error of the twist over the gain K */
T('21·space5.reach','21·space5','newton metres of turning push','radians','the turning-loop technique',
  q=>{ const k=pk([2,4,5,10,20,25,50].filter(k=>OK_r21space5(qd(q.v,Q(k)),'radians')&&qf(q.v)<k)); return k?{k}:null; },
  p=>'that is the most twist a craft’s wheels can give, and its control pushes against the pointing error with '+p.k+' newton metres of turning push a radian; a bigger error would ask for more than the wheels have: find the error at which they run out, in radians',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r21space5(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the twist is multiplied by the gain'],[qd(Q(p.k),x),'the division is turned round'],[qd(x,Q(2*p.k)),'the gain is doubled, as if the rate push added to it']],'radians'));
/* turning-loop: with the gap push alone a craft swings at √(K/I) radians a second */
const SQ_r21space5=v=>{ const r=a=>{ const s=Math.round(Math.sqrt(a)); return s*s===a?s:null; }, p=r(v.p), q=r(v.q); return p!==null&&q?Q(p,q):null; };
T('21·space5.swing','21·space5','kilogram square metres','radians a second','the turning-loop technique',
  (q,c)=>{ const k=pk([1,2,4,5,8,9,10,16,18,20,25,32,40,50,80,90,100,125,160,200].filter(k=>{ const w=SQ_r21space5(qd(Q(k),q.v)); return w&&OK_r21space5(w,'radians a second'); })); return k?{k,w:SQ_r21space5(qd(Q(k),q.v))}:null; },
  p=>'that is a craft’s spin sum about one axis, and its control pushes against the pointing error alone with '+p.k+' newton metre'+(p.k===1?'':'s')+' of turning push a radian, no push against the rate; the angle then swings as cos(√(K/I) t): find √(K/I), in radians a second',
  (p,x)=>p.w,
  (p,x)=>V_r21space5(p.w,[[qd(Q(p.k),x),'the square root is not taken'],[qd(Q(1),p.w),'the fraction is turned upside down, √(I/K)'],[qm(p.w,Q(2)),'the 2 of the braking push is put in'],[qd(p.w,Q(2)),'the root is halved']],'radians a second'));
//@src
S('21·space5.s_dark','21·space5','hours','a stretch with the star camera blinded',()=>{ const n=pk([2,4,5,6,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' plans a stretch at '+AT()+' when the sun sits near the star camera’s view: '+n+' hours on the gyros alone.'}; });
S('21·space5.s_cell','21·space5','amps','a sun cell’s full current',()=>{ const n=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5']]), w=pk(WHO); return {v:n[0],story:w+' tests a small sun cell square on to a lamp at '+AT()+': it gives '+n[1]+' amps.'}; });
