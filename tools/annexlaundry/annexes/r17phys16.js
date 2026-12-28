/* 17·phys16 How Do You Put a Number on an Earthquake? (earth and weather, rung 17). Techniques: storing-time, moment, felt-map,
   peak-and-total, aftershock, turned-over-rate, against-background, power-rating. Numbers only from the page: a plate rate of 35 mm a
   year, creep of 10, slips of 4000 mm; magnitude two thirds of log₁₀ of the moment less a fixed amount; log₁₀ E = 1.5M + 4.8; aftershock
   rate K/(t + c) with K 200 and c half a day; one over a volcano's rate falling 0.01 a day; a hazard rating log₁₀ of chance over
   background for the wait; a power rating (log₁₀ P − 6)/10. Other plate and creep rates, K, c, falls, waits and powers are made-up cases.
   The moment and against-background links take the power of ten, the exponent, as the number in hand. No new unit. No link: the felt-map technique rates shaking by words on a scale of I to XII, with nothing to compute; the moment itself
   (3 × 10¹⁰ pascals times area times slip) runs to 10²⁰ newton metres, past anything the walk shows, so the moment technique is linked
   through the magnitude's log only; the shaking total carries π/(2g) and the felt-rating fit 3.66 log₁₀ a − 1.66, never exact. */
//@nl
/* moment: a ratio of moments that is a power of ten to the steps of magnitude between, two thirds of its log₁₀ */
nl('17·phys16.mag',{cite:'the moment technique',mk:()=>({}),
  say:(p,x,nm)=>'one quake’s moment is 10 to the power '+nm+' times another’s; give how many steps of magnitude larger it is, two thirds of the log to base 10 of that factor',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=30?Q(2*n,3):null; },
  w:x=>[['the two thirds is left out',x],['the two thirds is turned over',qm(x,Q(3,2))],['a third is taken, not two thirds',qd(x,Q(3))]],
  ln:(x,p,r)=>'⅔ × log₁₀ 10^'+qs(x)+' = ⅔ × '+qs(x)+' = '+r});
/* peak-and-total: magnitude to the log₁₀ of the energy in joules, 1.5M + 4.8 */
nl('17·phys16.loge',{cite:'the peak-and-total technique',mk:()=>({}),
  say:(p,x,nm)=>'a quake has magnitude '+nm+'; give the log to base 10 of its energy in joules, which older catalogues take as 1.5 times the magnitude plus 4.8',
  f:x=>qpos(x)&&x.q<=2&&qlt(x,Q(11))?qa(qm(x,Q(3,2)),Q(24,5)):null,
  w:x=>[['the 4.8 is left out',qm(x,Q(3,2))],['the 1.5 is left out',qa(x,Q(24,5))],['the 4.8 is taken off, not added',qlt(Q(24,5),qm(x,Q(3,2)))?qsub(qm(x,Q(3,2)),Q(24,5)):null],['the moment’s two thirds is used for the energy’s one and a half',qa(qm(x,Q(2,3)),Q(24,5))]],
  ln:(x,p,r)=>'1.5 × '+qs(x)+' + 4.8 = '+r});
/* aftershock: the rate K/(t + c) on day t */
nl('17·phys16.rate',{cite:'the aftershock technique',mk:()=>pick([{K:200,c:Q(1,2)},{K:60,c:Q(1,2)},{K:120,c:Q(1)},{K:240,c:Q(1)},{K:360,c:Q(2)},{K:90,c:Q(1,2)}]),
  say:(p,x,nm)=>'aftershocks come at K/(t + c) a day, t days after the main shock, with K = '+p.K+' and a delay c of '+(qe(p.c,Q(1,2))?'half a day':qs(p.c)+' day'+(qe(p.c,Q(1))?'':'s'))+'; give the rate on day '+nm+', aftershocks a day',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qd(Q(p.K),qa(x,p.c)):null,
  w:(x,p)=>[['the delay is left out',qd(Q(p.K),x)],['one over the rate is given',qd(qa(x,p.c),Q(p.K))],['the days are counted from 1, not from the main shock',qd(Q(p.K),qa(qa(x,p.c),Q(1)))],['the delay is taken off, not added',qlt(p.c,x)?qd(Q(p.K),qsub(x,p.c)):null]],
  ln:(x,p,r)=>p.K+' ÷ ('+qs(x)+' + '+qs(p.c)+') = '+r});
/* turned-over-rate: one over the rate falls f a day to zero; the days left are (1/n)/f */
nl('17·phys16.fail',{cite:'the turned-over-rate technique',mk:()=>({f:pick([100,200,50,400])}),
  say:(p,x,nm)=>'one over the daily rate of small quakes under a volcano falls on a straight line by 1/'+p.f+' each day, and the rate is '+nm+' a day now; give the days left before the line meets zero, the forecast failure',
  f:(x,p)=>qpos(x)?qd(Q(p.f),x):null,
  w:(x,p)=>[['one over the rate is given, not shared by the daily fall',qd(Q(1),x)],['the rate itself is read as the days left',x],['the rate is shared by the fall, not one over it',qd(x,Q(p.f))]],
  ln:(x,p,r)=>'(1/'+qs(x)+') ÷ (1/'+p.f+') = '+p.f+' ÷ '+qs(x)+' = '+r});
/* against-background: chance over the background for the wait, as a log₁₀ */
nl('17·phys16.hazard',{cite:'the against-background technique',mk:()=>pick([{Y:10,k:1},{Y:100,k:2},{Y:1000,k:3}]),
  say:(p,x,nm)=>'a rock’s chance of hitting is 10 to the power '+nm+' times the yearly background chance of a hit by a rock as big, and the possible hit is '+p.Y+' years off; give its hazard rating, the log to base 10 of its chance over the background for that wait',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>[['the wait is left out, so the yearly background is used',x],['the log of the wait is added, not taken off',qa(x,Q(p.k))],['the wait itself is taken off, not its log',wh(x)>p.Y?qsub(x,Q(p.Y)):null],['the log of the wait is taken off twice',qlt(Q(2*p.k),x)?qsub(x,Q(2*p.k)):null]],
  ln:(x,p,r)=>'log₁₀(10^'+qs(x)+' ÷ '+p.Y+') = '+qs(x)+' − '+p.k+' = '+r});
/* power-rating: a power of 10ⁿ watts to the rating (n − 6)/10 */
nl('17·phys16.power',{cite:'the power-rating technique',mk:()=>({}),
  say:(p,x,nm)=>'a civilisation commands 10 to the power '+nm+' watts; give its power rating, the log to base 10 of its power in watts, less 6, over 10',
  f:x=>{ const n=wh(x); return n&&n>6&&n<=60?Q(n-6,10):null; },
  w:x=>[['the 6 is left out',qd(x,Q(10))],['the 6 is added',qd(qa(x,Q(6)),Q(10))],['the 10 below is left out',qsub(x,Q(6))]],
  ln:(x,p,r)=>'('+qs(x)+' − 6) ÷ 10 = '+r});
sd('17·phys16.counts','17·phys16','moment ratios, magnitudes, days, rates and powers',()=>pick([pick([10,100,1000,10000]),pick([4,5,6,7,8,9]),pick([1,2,3,5,7,10]),pick([10,20,25,40,50]),pick([13,16,20,26,37]),pick([100,1000,10000])]));
/* every link's slips: positive, apart from the right answer and from each other */
L.filter(l=>l.id.startsWith('17·phys16.')&&!l.u_r17phys16).forEach(l=>{ const s0=l.slips; l.u_r17phys16=1; l.slips=(s,p)=>{ let r=null; try{ r=l.act(s,p); }catch(e){ r=null; } const out=[];
  for(const x of s0(s,p)){ if(!(x.v.p>0)||(r&&qe(x.v,r.v))||out.some(z=>qe(z.v,x.v))) continue; out.push(x); } return out.slice(0,3); }; });
//@st
const B_r17phys16=BigInt, PR_r17phys16=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17phys16={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17phys16=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys16){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys16[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17phys16[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys16(Math.round(v.p)), d=B_r17phys16(v.q); if(k>=0) n*=B_r17phys16(10)**B_r17phys16(k); else d*=B_r17phys16(10)**B_r17phys16(-k); if(n%d!==B_r17phys16(0)) continue; const t=n/d; if(t>=B_r17phys16(10)&&t<B_r17phys16(10000)) return true; } return false; };
const V_r17phys16=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys16(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r17phys16=v=>String(+(v.p/v.q).toFixed(4));
/* storing-time: the slip of one large quake to the years between them, slip over (plate rate − creep rate) */
T('17·phys16.store','17·phys16','millimetres','years','the storing-time technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=60000)) return null; const m=pk([[35,0],[35,10],[35,15],[35,25],[20,5],[25,5],[30,10],[40,15],[50,10],[45,5]].filter(([R,k])=>OK_r17phys16(qd(q.v,Q(R-k)),'years'))); return m?{R:m[0],k:m[1]}:null; },
  p=>'that is the slip of one large quake on a locked stretch of fault whose far sides move past each other at '+p.R+' mm a year'+(p.k?', '+p.k+' mm a year of it sliding away as quiet creep':', with no creep')+'; the bent rock stores slip at the plate rate less the creep: find the storing time between its large quakes, in years',
  (p,x)=>qd(x,Q(p.R-p.k)),
  (p,x)=>V_r17phys16(qd(x,Q(p.R-p.k)),[[qd(x,Q(p.R)),'the creep is not taken off the plate rate'],[qd(x,Q(p.R+p.k)),'the creep is added to the plate rate'],[p.k?qd(x,Q(p.k)):null,'the creep rate is taken as the storing rate'],[qd(x,Q(1000*(p.R-p.k))),'the slip is turned into metres while the rate stays in millimetres'],[qd(qd(x,Q(p.R-p.k)),Q(2)),'the time is taken to the midpoint between quakes']],'years'));
//@src
S('17·phys16.s_fence','17·phys16','millimetres','a fence offset by a quake',()=>{ const n=pk([2000,3000,4000,4500,5000,6000]), w=pk(WHO); return {v:Q(n),story:w+' measures how far a quake shifted the two halves of a fence across a fault near '+AT()+': '+n.toLocaleString('en-US')+' millimetres.'}; });
