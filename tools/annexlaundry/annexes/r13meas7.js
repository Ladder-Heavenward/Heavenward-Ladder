/* 13·meas7 How Big Are the Grains? (measuring instruments, rung 13). Techniques: sieve, settling, ring, counting.
   Numbers only from the page: 500 g of sand through a stack, the share passing = what went through over the whole; a grain a fifth the
   width takes 25 times as long to settle (about 18 min for 0.01 mm over 10 cm); an error in the stickiness gives half that share in every
   width; a ring constant of 230 (2.3 mm for 100 µm beads, 5.75 mm giving 40 µm); 40 eyepiece divisions to 30 slide parts of 10 µm,
   7.5 µm a division; a grain's volume goes as its width cubed (100 µm is a thousand 10 µm grains). Sample masses other than 500 g,
   ring constants other than 230 and other eyepiece settings are cases. All techniques linked; the ring has a second link (width to ring),
   which also gives micrometres, nearly a dead end in the live web, a way out. */
//@nl
const N_r13meas7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* settling: the stickiness off by some parts in 100 throws every width off by half that share */
nl('13·meas7.half',{cite:'the settling technique',mk:()=>({}),
  say:(p,x,nm)=>'in a settling column the width read for each time goes as the square root of the water’s stickiness, and the stickiness used is off by '+nm+' parts in 100; give how many parts in 100 every width is off',
  f:x=>qpos(x)&&qlt(x,Q(41))?qm(x,Q(1,2)):null,
  w:x=>N_r13meas7(qm(x,Q(1,2)),[['the width is taken to be off by the whole share',x],['the share is doubled, as if the width went as the stickiness squared',qm(x,Q(2))],['the share is squared',qm(x,x)],['a quarter is taken, as if the width went as the fourth root',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'½ × '+qs(x)+' = '+r});
/* counting: a class of n grains k times as wide as a small grain matches n · k³ small grains by volume */
nl('13·meas7.cube',{cite:'the counting technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a microscope count finds '+nm+' grains in a class '+p.k+' times as wide as the smallest grains; a grain’s volume goes as its width cubed, so give how many of the smallest grains hold the same volume as the class',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*p.k*p.k*p.k<=999?Q(n*p.k*p.k*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return N_r13meas7(Q(n*p.k*p.k*p.k),[['each class is weighted by its width, not its width cubed',Q(n*p.k)],['the width is squared, as for an area',Q(n*p.k*p.k)],['the count is taken as the share by volume, unweighted',Q(n)],['the width is tripled, not cubed',Q(n*3*p.k)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+'³ = '+qs(x)+' × '+(p.k*p.k*p.k)+' = '+r});
sd('13·meas7.counts','13·meas7','grain counts and shares off',()=>pick([1,2,3,4,5,6,8,10,12,20,25,30]));
//@st
const B_r13meas7=BigInt, PR_r13meas7=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r13meas7={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r13meas7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r13meas7){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r13meas7[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r13meas7[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r13meas7(Math.round(v.p)), d=B_r13meas7(v.q); if(k>=0) n*=B_r13meas7(10)**B_r13meas7(k); else d*=B_r13meas7(10)**B_r13meas7(-k); if(n%d!==B_r13meas7(0)) continue; const t=n/d; if(t>=B_r13meas7(10)&&t<B_r13meas7(10000)) return true; } return false; };
const V_r13meas7=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13meas7(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r13meas7=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r13meas7(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const D_r13meas7=(a,b)=>qa(a,qn(b)), LT_r13meas7=(a,b)=>a.p*b.q<b.p*a.q;
SING['eyepiece divisions']='eyepiece division';
/* sieve: the grams held on a sieve and all above it to the share passing it, (whole − held) ÷ whole */
const F_r13meas7_sieve=(p,x)=>qm(qd(D_r13meas7(Q(p.T),x),Q(p.T)),Q(100)),
  W_r13meas7_sieve=(p,x)=>V_r13meas7(F_r13meas7_sieve(p,x),[[qm(qd(x,Q(p.T)),Q(100)),'the share held is given, not the share passing'],[D_r13meas7(Q(p.T),x),'the grams passing are given as if they were the percent'],[D_r13meas7(Q(100),x),'the grams held are taken off 100 as if they were percent'],[qm(qd(D_r13meas7(Q(p.T),x),x),Q(100)),'the grams passing are set over the grams held, not over the whole']],'percent');
T('13·meas7.sieve','13·meas7','grams','percent','the sieve technique',
  (q,c)=>PK_r13meas7([200,250,500,1000,2000].filter(T=>LT_r13meas7(q.v,Q(T))).map(T=>({T})),F_r13meas7_sieve,W_r13meas7_sieve,'percent',q),
  p=>'that is the mass held on one sieve and on every sieve above it, from a dried sample of '+p.T.toLocaleString('en-US')+' g shaken through the stack; the share passing a sieve is the mass that went through it over the whole: find the share passing, in percent',
  F_r13meas7_sieve,W_r13meas7_sieve);
/* settling: the minutes a grain takes to settle a depth to the minutes for one k times narrower, k² as long */
const F_r13meas7_settle=(p,x)=>qm(x,Q(p.k*p.k)),
  W_r13meas7_settle=(p,x)=>V_r13meas7(F_r13meas7_settle(p,x),[[qm(x,Q(p.k)),'the time is taken to grow as the width shrinks, not as its square'],[qd(x,Q(p.k*p.k)),'the narrower grain is taken to fall faster'],[qm(x,Q(p.k*p.k*p.k)),'the width is cubed, as for its volume']],'minutes');
T('13·meas7.settle','13·meas7','minutes','minutes','the settling technique',
  (q,c)=>PK_r13meas7([2,3,4,5].map(k=>({k})),F_r13meas7_settle,W_r13meas7_settle,'minutes',q),
  p=>'that is how long a small round grain takes to settle a set depth through still water, and its fall speed goes as its width squared; a grain '+(p.k===2?'half':p.k===3?'a third':p.k===4?'a quarter':'a fifth')+' as wide falls the same depth: find the time it takes, in minutes',
  F_r13meas7_settle,W_r13meas7_settle);
/* ring: the radius of the first dark ring to the grain's width, ring constant ÷ radius */
const F_r13meas7_ring=(p,x)=>qd(Q(p.C),x),
  W_r13meas7_ring=(p,x)=>V_r13meas7(F_r13meas7_ring(p,x),[[qm(Q(p.C),x),'the ring is taken to grow with the grain'],[qd(x,Q(p.C)),'the constant is divided into the radius'],[qd(Q(p.C),qm(x,Q(2))),'the ring’s width across is used, not its radius'],[qd(Q(p.C*10),x),'the constant is taken in tenths of a millimetre']],'micrometres');
T('13·meas7.ring','13·meas7','millimetres','micrometres','the ring technique',
  (q,c)=>qf(q.v)>=1&&qf(q.v)<=50&&!(c&&c.chain&&c.chain.length&&/^13·meas7\.rad/.test(c.chain[c.chain.length-1].s.id))?PK_r13meas7([230,240,200,300,250].map(C=>({C})),F_r13meas7_ring,W_r13meas7_ring,'micrometres',q):null,
  p=>'that is the radius on a laser sizer’s sensors of the first dark ring a grain throws, and the sizer’s ring constant, set with certified beads, is '+p.C+': the radius in millimetres times the width in micrometres: find the grain’s width, in micrometres',
  F_r13meas7_ring,W_r13meas7_ring);
/* ring: a grain's width to where its first dark ring falls, ring constant ÷ width (the same line read the other way) */
const F_r13meas7_rad=(p,x)=>qd(Q(p.C),x),
  W_r13meas7_rad=(p,x)=>V_r13meas7(F_r13meas7_rad(p,x),[[qm(Q(p.C),x),'the ring is taken to grow with the grain'],[qd(x,Q(p.C)),'the constant is divided into the width'],[qd(Q(2*p.C),x),'the ring’s width across is given, not its radius'],[qd(Q(p.C),qm(x,Q(10))),'the width is taken in tenths of a micrometre']],'millimetres');
T('13·meas7.rad','13·meas7','micrometres','millimetres','the ring technique',
  (q,c)=>qf(q.v)>=4&&qf(q.v)<=2000&&!(c&&c.chain&&c.chain.length&&/^13·meas7\.ring/.test(c.chain[c.chain.length-1].s.id))?PK_r13meas7([230,240,200,300,250].map(C=>({C})),F_r13meas7_rad,W_r13meas7_rad,'millimetres',q):null,
  p=>'that is the width of a grain in a laser sizer whose ring constant, set with certified beads, is '+p.C+': the radius of the first dark ring in millimetres times the width in micrometres; the narrower the grain, the wider its rings: find where its first dark ring falls, its radius in millimetres',
  F_r13meas7_rad,W_r13meas7_rad);
/* counting: eyepiece divisions to micrometres, e divisions agreeing with s slide parts of 10 µm */
const F_r13meas7_scale=(p,x)=>qm(x,Q(10*p.s,p.e)),
  W_r13meas7_scale=(p,x)=>V_r13meas7(F_r13meas7_scale(p,x),[[qm(x,Q(10*p.e,p.s)),'the two scales are turned over'],[qm(x,Q(p.s,p.e)),'the 10 µm of each slide part is left out'],[qm(x,Q(10)),'each division is taken as one slide part'],[qm(x,Q(10*p.s)),'the slide parts are counted for each division, not shared among them']],'micrometres');
T('13·meas7.scale','13·meas7','eyepiece divisions','micrometres','the counting technique',
  q=>PK_r13meas7([[40,30],[50,20],[100,25],[20,30],[40,10]].map(([e,s])=>({e,s})),F_r13meas7_scale,W_r13meas7_scale,'micrometres',q),
  p=>'those are divisions of a microscope’s eyepiece scale; set against a slide engraved in parts of 10 µm, '+p.e+' divisions agree with '+p.s+' slide parts for this lens: find the width they span, in micrometres',
  F_r13meas7_scale,W_r13meas7_scale);
//@src
S('13·meas7.s_grain','13·meas7','eyepiece divisions','a grain under a microscope',()=>{ const n=pk([2,3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' measures a grain of ground starch under a microscope at '+AT()+': it spans '+n+' divisions of the eyepiece scale.'}; });
S('13·meas7.s_flour','13·meas7','eyepiece divisions','a flour grain under a microscope',()=>{ const n=pk([2,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' looks at a grain of flour on a slide at '+AT()+': it spans '+n+' divisions of the eyepiece scale.'}; });
