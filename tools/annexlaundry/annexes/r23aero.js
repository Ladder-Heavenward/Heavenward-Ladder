/* 23·aero What Happens Near the Speed of Sound? (jet aircraft, rung 23). Techniques: sound-reaching, drag-rise, flat-top, shock, cone,
   area-rule, boom. Numbers only from the page: the low-speed figure divided by √(1 − M²); across a square-on shock in air the pressure
   rises by (7M₁² − 1)/6 and M₂² = (M₁² + 5)/(7M₁² − 1) (M = 2 gives 4.50 and 1/3); sin μ = 1/M; wave drag as (S_max/L)²; sound at the
   ground about 1.15 times as fast as at Concorde's height. Wing figures, pressures, speeds and drags beyond those are cases.
   Exact only where the page's forms stay rational: the squeeze link reads 1/√(1 − M²) by 23h2's binomial sum to two terms, 1 + M²/2; the shock
   links take M₁² as the number in hand.
   No link: the drag-rise and flat-top techniques work on cosines of 25° and on κ in hundredths, never a fraction a learner is dealt;
   the figure that means sound has a 3.5 power. */
//@nl
const W3_r23aero=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* shock: M₁² to M₂² = (M₁² + 5)/(7M₁² − 1) */
nl('23·aero.after',{cite:'the shock technique',mk:()=>({}),
  say:(p,x,nm)=>'air meets a square-on shock with its Mach number squared '+nm+'; give the Mach number after the shock, squared',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(50))?qd(qa(x,Q(5)),qsub(qm(Q(7),x),Q(1))):null,
  w:x=>W3_r23aero(qd(qa(x,Q(5)),qsub(qm(Q(7),x),Q(1))),[['the fraction is turned over',qd(qsub(qm(Q(7),x),Q(1)),qa(x,Q(5)))],['the − 1 below is dropped',qd(qa(x,Q(5)),qm(Q(7),x))],['the Mach number squared is simply turned over',qd(Q(1),x)],['the pressure jump is given instead',qd(qsub(qm(Q(7),x),Q(1)),Q(6))]]),
  ln:(x,p,r)=>'('+qs(x)+' + 5) ÷ (7 × '+qs(x)+' − 1) = '+r});
/* cone: the half angle's sine is 1/M */
nl('23·aero.cone',{cite:'the cone technique',mk:()=>({}),
  say:(p,x,nm)=>'a craft flies at Mach '+nm+'; give the sine of the half angle of the cone its pressure waves pile onto',
  f:x=>qpos(x)&&qlt(Q(1),x)?qd(Q(1),x):null,
  w:x=>W3_r23aero(qd(Q(1),x),[['the sine is taken as the Mach number itself',x],['the Mach number is squared',qd(Q(1),qm(x,x))],['the cosine’s rule is used, one less the sine',qsub(Q(1),qd(Q(1),x))]]),
  ln:(x,p,r)=>'sin μ = 1/M = 1 ÷ '+qs(x)+' = '+r});
/* sound-reaching: the squeeze factor 1/√(1 − M²) read by the binomial sum, 1 + M²/2 + ⋯, to its first two terms */
nl('23·aero.squeeze',{cite:'the sound-reaching technique',mk:()=>({}),
  say:(p,x,nm)=>'a thin wing flies at a Mach number whose square is '+nm+', and speed squeezes the air so that every low-speed pressure figure is divided by √(1 − M²); read that factor, one over the root, by the binomial sum to its first two terms',
  f:x=>qpos(x)&&qlt(x,Q(1))&&x.q<=6?qa(Q(1),qd(x,Q(2))):null,
  w:x=>W3_r23aero(qa(Q(1),qd(x,Q(2))),[['the half is left off the second term',qa(Q(1),x)],['the root itself is read, not one over it, so the term is taken off',qsub(Q(1),qd(x,Q(2)))],['the 1 is left off',qd(x,Q(2))]]),
  ln:(x,p,r)=>'1/√(1 − M²) ≈ 1 + M²/2 = 1 + '+qs(x)+' ÷ 2 = '+r});
sd('23·aero.machs','23·aero','Mach numbers and their squares',()=>pick([pick([Q(1,2),Q(3,4),Q(2,3),Q(1,4)]),pick([2,3,Q(3,2),Q(5,4),4]),pick([3,4,7,13,19])]));
//@st
const F4_r23aero=v=>{ if(!v||!(v.p>0)) return false; for(let E=-9;E<=9;E+=3){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n%d) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r23aero=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!F4_r23aero(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shock: kilopascals ahead of a square-on shock to kilopascals behind it, (7M² − 1)/6 */
T('23·aero.shock','23·aero','kilopascals','kilopascals','the shock technique',
  q=>{ if(qf(q.v)>200) return null; const m=pk([4,3,7].filter(m=>F4_r23aero(qm(q.v,Q(7*m-1,6))))); return m?{m}:null; },
  p=>'that is the pressure of air meeting a square-on shock '+(p.m===4?'at twice the speed of sound':'at a Mach number whose square is '+p.m)+'; across the shock mass, momentum and energy are kept, and the pressure rises by (7M² − 1)/6: find the pressure behind it, in kilopascals',
  (p,x)=>qm(x,Q(7*p.m-1,6)),
  (p,x)=>V3_r23aero(qm(x,Q(7*p.m-1,6)),[[qm(x,Q(7*p.m-1)),'the ÷ 6 is forgotten'],[qm(x,Q(7*p.m,6)),'the − 1 is dropped'],[qm(x,Q(p.m)),'the pressure is taken to rise as M²'],[qd(x,Q(7*p.m-1,6)),'the pressure is taken to fall across the shock']]));
/* area-rule: newtons of wave drag to newtons for a craft k times as long, same largest section: ÷ k² */
T('23·aero.area','23·aero','newtons','newtons','the area-rule technique',
  q=>{ const k=pk([2,3,4].filter(k=>F4_r23aero(qd(q.v,Q(k*k))))); return k?{k}:null; },
  p=>'that is the wave drag near Mach 1 of a craft with the smoothest area curve; a craft with the same largest cross-section made '+(p.k===2?'twice':p.k===3?'three times':'four times')+' as long, at the same speed: find its wave drag, in newtons',
  (p,x)=>qd(x,Q(p.k*p.k)),
  (p,x)=>V3_r23aero(qd(x,Q(p.k*p.k)),[[qd(x,Q(p.k)),'the drag is taken to fall as the length, not its square'],[qm(x,Q(p.k*p.k)),'a longer craft is taken to have more wave drag'],[qd(x,Q(p.k*p.k*p.k)),'the length is cubed'],[qd(x,Q(2*p.k)),'the drag is halved for each length added']]));
/* sound-reaching: a craft's speed in metres a second at a known Mach number to the local speed of sound, v ÷ M */
T('23·aero.local','23·aero','metres a second','metres a second of sound','the sound-reaching technique',
  (q,c)=>{ if(qf(q.v)<20||qf(q.v)>1000) return null; const M=pk([Q(2),Q(3),Q(17,20),Q(23,25),Q(4,5),Q(3,4),Q(6,5),Q(3,2),Q(1,2),Q(2,5),Q(1,4),Q(1,5),Q(1,10)].filter(M=>{ const a=qd(q.v,M); return F4_r23aero(a)&&qf(a)>=200&&qf(a)<=360; })); return M?{M}:null; },
  p=>'that is the speed of a craft flying at Mach '+(p.M.q===1?String(p.M.p):String(p.M.p/p.M.q))+', its speed measured against the local speed of sound: find the local speed of sound, in metres a second',
  (p,x)=>qd(x,p.M),
  (p,x)=>V3_r23aero(qd(x,p.M),[[qm(x,p.M),'the speed is multiplied by the Mach number, not divided'],[x,'the craft’s speed is taken as the speed of sound'],[qd(x,qa(p.M,Q(1))),'one is added to the Mach number']]));
/* boom: metres a second of sound high up to the least craft speed whose boom reaches the ground, about 1.15 times */
T('23·aero.boom','23·aero','metres a second of sound','metres a second','the boom technique',
  (q,c)=>{ const v=qm(q.v,Q(23,20)); return qf(q.v)>=200&&qf(q.v)<=400&&F4_r23aero(v)?{}:null; },
  ()=>'that is the speed of sound high up where a craft flies; in still air that warms toward the ground, sound there runs about 1.15 times as fast, and each ray from the cone turns level where the local speed of sound reaches the craft’s: find the least craft speed whose boom reaches the ground, in metres a second',
  (p,x)=>qm(x,Q(23,20)),
  (p,x)=>V3_r23aero(qm(x,Q(23,20)),[[x,'the speed of sound high up is taken as enough'],[qm(x,Q(4,3)),'the temperature ratio is used without its root'],[qm(x,Q(2)),'the craft is taken to need twice the speed of sound'],[qm(x,Q(23,10)),'the 1.15 is put on top of Mach 2']]));
//@src
S('23·aero.s_high','23·aero','metres a second of sound','sound high up',()=>{ const n=pk([295,300,320,340]), w=pk(WHO); return {v:Q(n),story:w+' reads off a chart at '+AT()+' the speed of sound at the height a craft is to cruise: '+n+' metres a second.'}; });
S('23·aero.s_shock','23·aero','kilopascals','air ahead of a shock',()=>{ const n=pk([12,18,20,24,30,36]), w=pk(WHO); return {v:Q(n),story:w+' measures the pressure of the air ahead of a shock in a test at '+AT()+': '+n+' kilopascals.'}; });
