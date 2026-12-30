/* 32·inde How Does a Vibration Spectrum Point to a Failing Bearing? (industrial engineering, rung 32). Techniques: analyser-window,
   turning-multiple, bearing-rate, outline, trend, arrow-balance, running-line, oil-reading, like-with-like.
   Numbers only from the page: top rate 1000 Hz, 1600 lines: 0.625 Hz apart, a 1.6 s record, 2.56 × 1000 × 1.6 = 4096 samples;
   mesh rate = teeth × turning rate (23 teeth at 1475 turns a minute), side lines spaced by the faulty shaft's rate; cage ½(1 − r),
   outer track (n/2)(1 − r), inner track (n/2)(1 + r) times the shaft rate (9 balls); alert at 2×, alarm at 4× the baseline;
   cure = −O/E × trial (6.0∠40°, 4.0∠100°, 10 g: 15 g ∠120°); shim = offset + slope × distance (0.10 + 0.30 = 0.40 mm);
   growth 12 millionths × height × warming (300 mm, 80 K: 0.29 mm); iron 20 → 45 mg/kg in 176 kg of oil: 4400 mg; a rise at part
   load scaled by the square of the current share (11 K at 0.6). Ball counts, r, shares and angles are cases.
   No link: the outline technique (keep a band, fold, smooth) works on a signal's shape, and its lines are only the fault rate's
   multiples; the balance grade's 9549 is 60,000/2π, not exact. */
//@nl
const W_r32inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* analyser-window: samples a record = 2.56 × top rate × record = 2.56 × lines */
nl('32·inde.samples',{cite:'the analyser-window technique',mk:()=>({}),
  say:(p,x,nm)=>'an analyser is set to show '+nm+' hundred lines up to its top rate; it samples at 2.56 times the top rate and records for one over the line spacing; give how many samples one record holds',
  f:x=>{ const n=wh(x); if(!n||n<=0||n>3) return null; return Q(256*n); },
  w:x=>{ const n=wh(x); return W_r32inde(Q(256*n),[['each line is taken as one sample',Q(100*n)],['the sampling is taken at twice the top rate',Q(200*n)],['the 2.56 is used on the hundreds alone',n===1?null:Q(256)],['the lines are taken to need a sample on each side',Q(400*n)]]); },
  ln:(x,p,r)=>'2.56 × top rate × lines/top rate = 2.56 × '+qs(x)+'00 = '+r});
/* arrow-balance: the cure's angle, 180° + the reading's angle − the trial effect's angle */
nl('32·inde.angle',{cite:'the arrow-balance technique',mk:()=>({e:pick([60,100,150,200,300])}),
  say:(p,x,nm)=>'a rotor’s 1× reading points at '+nm+' degrees from the mark on the shaft, and a trial weight at 0 degrees changes it by an arrow at '+p.e+' degrees; the cure is minus the reading over that change: give the cure’s angle in degrees, from 0 up to 360',
  f:(x,p)=>{ const a=wh(x); if(!a||a<=0||a>=360) return null; const r=((180+a-p.e)%360+360)%360; return r>0?Q(r):null; },
  w:(x,p)=>{ const a=wh(x), m=v=>((v%360)+360)%360; return W_r32inde(Q(m(180+a-p.e)),[['the minus sign is forgotten',Q(m(a-p.e))],['the angles are subtracted the wrong way',Q(m(180+p.e-a))],['the angles are added, as for multiplying',Q(m(180+a+p.e))],['the trial’s change is taken as the cure',Q(p.e)]]); },
  ln:(x,p,r)=>'180 + '+qs(x)+' − '+p.e+' = '+r});
/* trend: a reading k times the baseline is so many doublings, each about 6 dB */
nl('32·inde.doublings',{cite:'the trend technique',mk:()=>({}),
  say:(p,x,nm)=>'a fault line now reads '+nm+' times its machine’s baseline; give how many doublings of the baseline that is, each about 6 dB',
  f:x=>{ let n=wh(x); if(!n||n<2) return null; let k=0; while(n>1){ if(n%2) return null; n/=2; k++; } return Q(k); },
  w:x=>{ const n=wh(x); let k=Math.round(Math.log2(n)); return W_r32inde(Q(k),[['the reading is halved, not its doublings counted',Q(n/2)],['the times are counted, not the doublings',Q(n)],['one doubling too many is counted',Q(k+1)]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
/* running-line: a foot's shim = the offset at the coupling + the slope × the foot's distance back */
nl('32·inde.shim',{cite:'the running-line technique',mk:()=>({s:pick([5,10,20]),D:pick([300,500,700])}),
  say:(p,x,nm)=>'a motor shaft sits '+nm+' hundredths of a millimetre low at the coupling and falls '+p.s+' hundredths more for every 100 mm back; give the shim, in hundredths of a millimetre, under a foot '+p.D+' mm back',
  f:(x,p)=>{ const a=wh(x); if(!a||a<=0) return null; const r=Q(a+p.s*p.D/100); return r.p<=999?r:null; },
  w:(x,p)=>{ const a=wh(x); return W_r32inde(Q(a+p.s*p.D/100),[['the offset at the coupling is left out',Q(p.s*p.D/100)],['the slope is not scaled by the distance',Q(a+p.s)],['the offset is taken as the whole rim swing, not half of it',Q(2*a+p.s*p.D/100)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.s+' × '+p.D+'/100 = '+r});
/* oil-reading: each step up in a cleanliness code is twice as many particles */
nl('32·inde.code',{cite:'the oil-reading technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'oil holds '+nm+' particles in each millilitre at or above one size, and its code for that size rises by '+p.k+' step'+(p.k===1?'':'s')+'; each step is twice as many particles: give the particles now',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=0) return null; const r=Q(n*Math.pow(2,p.k)); return r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r32inde(Q(n*Math.pow(2,p.k)),[['each step is taken to add one particle',Q(n+p.k)],['the steps are taken to double once in all',Q(2*n)],['each step is taken as ten times as many',p.k===1?Q(10*n):Q(n*Math.pow(10,p.k))]]); },
  ln:(x,p,r)=>qs(x)+' × 2'+['','','²','³'][p.k]+' = '+r});
sd('32·inde.seed','32·inde','lines, angles, readings and counts',()=>pick([pick([25,50,100,200,300]),pick([1,2,3]),pick([20,40,90,130,200,250]),pick([2,4,8,16]),pick([5,10,15,30,40])]));
//@st
const DV_r32inde=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false;
  const BA={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)(.*)$/.exec(String(u||'')); let P=null; if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BA[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000;
  if(!isFinite(v.p/v.q)) return false; const B=BigInt; for(let E=BA[P.b][1];E>=BA[P.b][0];E-=3){ const k=P.e-E+1; let n=B(Math.round(v.p)), d=B(v.q); if(k>=0) n*=B(10)**B(k); else d*=B(10)**B(-k); if(n%d===B(0)){ const t=n/d; if(t>=B(10)&&t<B(10000)) return true; } } return false; };
const V_r32inde=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32inde(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* analyser-window: a top rate to the record length, lines over top rate */
const RC_r32inde=(x,N)=>V_r32inde(qd(Q(N),x),'seconds',[[qd(x,Q(N)),'the line spacing is given as the record'],[qd(Q(N),qm(x,Q(64,25))),'the record is taken as the lines over the samples a second'],[qd(Q(N*64,25),x),'the lines are multiplied by 2.56 first'],[qd(Q(N),qm(x,Q(2))),'the lines are taken to run to twice the top rate'],[qd(Q(2*N),x),'the lines are counted on both sides of nought']]);
T('32·inde.record','32·inde','hertz','seconds','the analyser-window technique',
  (q,c)=>{ if(qf(q.v)<50||qf(q.v)>40000) return null; const N=pk([400,800,1600,3200].filter(N=>DV_r32inde(qd(Q(N),q.v),'seconds')&&RC_r32inde(q.v,N).length===3)); return N?{N}:null; },
  p=>'that is the top rate an analyser is set to show, with '+p.N.toLocaleString('en-US')+' lines from nought to it; the lines are one over the record length apart: find how long each record lasts, in seconds',
  (p,x)=>qd(Q(p.N),x),
  (p,x)=>RC_r32inde(x,p.N));
/* turning-multiple: a shaft's turns a minute to its gear's mesh rate, teeth × turning rate */
const MS_r32inde=(x,z)=>V_r32inde(qd(qm(x,Q(z)),Q(60)),'hertz',[[qd(x,Q(60)),'the shaft’s own rate, 1×, is given'],[qm(x,Q(z)),'the turns a minute are not changed to turns a second'],[qd(x,Q(60*z)),'the turning rate is divided by the teeth'],[qd(qm(x,Q(z)),Q(30)),'each tooth is taken to meet twice a turn'],[qd(qm(x,Q(z+1)),Q(60)),'one tooth too many is counted']]);
T('32·inde.mesh','32·inde','turns a minute','hertz','the turning-multiple technique',
  q=>{ if(qf(q.v)<100||qf(q.v)>20000) return null; const z=pk([12,15,17,20,23,24,29,30,37,41].filter(z=>DV_r32inde(qd(qm(q.v,Q(z)),Q(60)),'hertz')&&MS_r32inde(q.v,z).length===3)); return z?{z}:null; },
  p=>'that is how fast a shaft turns that carries a pinion of '+p.z+' teeth; the mesh rate is the teeth meeting each second, teeth times the turning rate: find it in hertz',
  (p,x)=>qd(qm(x,Q(p.z)),Q(60)),
  (p,x)=>MS_r32inde(x,p.z));
/* turning-multiple: a mesh rate to the side line set by a cracked tooth on a shaft turning s times a second */
const SD_r32inde=(x,s,g)=>V_r32inde(qa(x,Q(g*s)),'hertz',[[qa(x,Q(-g*s)),'the side line on the other side is given'],[qa(x,Q(2*g*s)),'the side line is taken twice the shaft’s rate away'],[qa(x,Q(g*(s===25?10:25))),'the other shaft’s rate is used']]);
T('32·inde.side','32·inde','hertz','hertz','the turning-multiple technique',
  (q,c)=>{ if(qf(q.v)<200||qf(q.v)>5000) return null; const o=[]; for(const s of [10,25]) for(const g of [1,-1]) if(DV_r32inde(qa(q.v,Q(g*s)),'hertz')&&SD_r32inde(q.v,s,g).length===3) o.push([s,g]); const k=pk(o); return k?{s:k[0],g:k[1]}:null; },
  p=>'that is the mesh rate of a gearbox whose '+(p.s===10?'wheel':'pinion')+' turns '+p.s+' times a second and carries a cracked tooth, so the mesh tone swells and fades once a turn of it: find the '+(p.g>0?'upper':'lower')+' side line in hertz',
  (p,x)=>qa(x,Q(p.g*p.s)),
  (p,x)=>SD_r32inde(x,p.s,p.g),{par:1});
/* bearing-rate: a shaft rate to a ball bearing's outer- or inner-track rate, (n/2)(1 ∓ r) times it */
const BR_r32inde=(x,n,r,o)=>{ const k=o?qm(Q(n,2),qsb_r32inde(Q(1),r)):qm(Q(n,2),qa(Q(1),r)), kk=o?qm(Q(n,2),qa(Q(1),r)):qm(Q(n,2),qsb_r32inde(Q(1),r));
  return V_r32inde(qm(x,k),'hertz',[[qm(x,qm(k,Q(2))),'the half is forgotten: the balls are taken to pass at the full ring speed'],[qm(x,kk),'the other track’s rule is used'],[qm(x,Q(n,2)),'the ball size is left out']]); };
const qsb_r32inde=(a,b)=>qa(a,qn(b));
T('32·inde.track','32·inde','hertz','hertz','the bearing-rate technique',
  q=>{ if(qf(q.v)<5||qf(q.v)>200) return null; const o=[]; for(const n of [8,9,10,12]) for(const r of [[1,5],[1,4],[1,6]]) for(const t of [1,0]){ const R=Q(r[0],r[1]), k=t?qm(Q(n,2),qsb_r32inde(Q(1),R)):qm(Q(n,2),qa(Q(1),R)); if(DV_r32inde(qm(q.v,k),'hertz')&&BR_r32inde(q.v,n,R,t).length===3) o.push([n,r,t]); } const c=pk(o); return c?{n:c[0],a:c[1][0],b:c[1][1],t:c[2]}:null; },
  p=>'that is the turning rate of a shaft on a ball bearing of '+p.n+' balls, the ball width '+qs(Q(p.a,p.b))+' of the width of their centre circle, outer ring still; balls pass a point of the '+(p.t?'outer track at (n/2)(1 − r)':'inner track at (n/2)(1 + r)')+' times the shaft rate: find that fault rate in hertz',
  (p,x)=>qm(x,p.t?qm(Q(p.n,2),qsb_r32inde(Q(1),Q(p.a,p.b))):qm(Q(p.n,2),qa(Q(1),Q(p.a,p.b)))),
  (p,x)=>BR_r32inde(x,p.n,Q(p.a,p.b),p.t));
/* arrow-balance: a trial weight to the cure's weight, trial × |O| ÷ |E| */
const BL_r32inde=(x,O,E)=>V_r32inde(qm(x,Q(O,E)),'grams',[[qm(x,Q(E,O)),'the reading and the trial’s change are swapped'],[x,'the trial weight is taken as the cure'],[qm(x,Q(O)),'the reading in mm/s is taken as grams for each gram of trial']]);
T('32·inde.cure','32·inde','grams','grams','the arrow-balance technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>200) return null; const c=pk([[6,4],[3,2],[9,6],[4,8],[5,10],[8,5]].filter(([O,E])=>DV_r32inde(qm(q.v,Q(O,E)),'grams')&&BL_r32inde(q.v,O,E).length===3)); return c?{O:c[0],E:c[1]}:null; },
  p=>'that is a trial weight fitted to a fan wheel that shook at '+p.O+' mm/s once a turn; the trial changed the reading by an arrow '+p.E+' mm/s long, and the cure is minus the reading over that change, times the trial: find the cure’s weight in grams',
  (p,x)=>qm(x,Q(p.O,p.E)),
  (p,x)=>BL_r32inde(x,p.O,p.E));
/* running-line: a machine's warming to its shaft centre's rise, 12 millionths × height × warming */
const GR_r32inde=(x,h)=>V_r32inde(qm(x,Q(12*h,1000000)),'millimetres',[[qm(x,Q(12*h,1000)),'the growth figure is read as thousandths, not millionths'],[qm(x,Q(12,1000000)),'the shaft’s height is left out'],[qm(x,Q(6*h,1000000)),'the rise is halved, as if only the top half grew']]);
T('32·inde.growth','32·inde','kelvin','millimetres','the running-line technique',
  q=>{ if(qf(q.v)<5||qf(q.v)>300) return null; const h=pk([200,250,300,400,500].filter(h=>DV_r32inde(qm(q.v,Q(12*h,1000000)),'millimetres')&&GR_r32inde(q.v,h).length===3)); return h?{h}:null; },
  p=>'that is how much a pump’s body warms when running; its shaft centre is '+p.h+' mm above its feet, and steel grows by 12 millionths of its length for each degree: find how far the shaft centre rises, in millimetres',
  (p,x)=>qm(x,Q(12*p.h,1000000)),
  (p,x)=>GR_r32inde(x,p.h));
/* oil-reading: kilograms of oil to the milligrams of iron shed, mass × the rise in mg/kg */
const OL_r32inde=(x,a,b)=>V_r32inde(qm(x,Q(b-a)),'milligrams',[[qm(x,Q(b)),'the level is used, not the rise'],[qm(x,Q(a+b)),'the two readings are added'],[qd(x,Q(b-a)),'the mass is divided by the rise']]);
T('32·inde.oil','32·inde','kilograms','milligrams','the oil-reading technique',
  q=>{ if(qf(q.v)<5||qf(q.v)>2000) return null; const c=pk([[20,45],[10,30],[5,25],[30,40],[15,35]].filter(([a,b])=>DV_r32inde(qm(q.v,Q(b-a)),'milligrams')&&OL_r32inde(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the mass of oil in a gearbox, nothing added; its iron reading rose from '+p.a+' to '+p.b+' mg a kilogram since the last bottle: find the iron shed in milligrams',
  (p,x)=>qm(x,Q(p.b-p.a)),
  (p,x)=>OL_r32inde(x,p.a,p.b));
/* like-with-like: a joint's rise over its like neighbour at part load to the rise at full current, ÷ share² */
const LL_r32inde=(x,s)=>V_r32inde(qd(x,qm(s,s)),'kelvin',[[qd(x,s),'the current share is not squared'],[qm(x,qm(s,s)),'the rise is multiplied by the square, not divided'],[qm(x,s),'the rise is multiplied by the share']]);
T('32·inde.load','32·inde','kelvin','kelvin','the like-with-like technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>60) return null; const s=pk([[1,2],[2,3],[3,4]].filter(s=>DV_r32inde(qd(q.v,qm(Q(s[0],s[1]),Q(s[0],s[1]))),'kelvin')&&LL_r32inde(q.v,Q(s[0],s[1])).length===3)); return s?{a:s[0],b:s[1]}:null; },
  p=>'that is how far a bolted joint reads above its like neighbour while the feeder carries '+qs(Q(p.a,p.b))+' of its full current; heat in a joint grows as the current squared: find the rise at full current in kelvin',
  (p,x)=>qd(x,qm(Q(p.a,p.b),Q(p.a,p.b))),
  (p,x)=>LL_r32inde(x,Q(p.a,p.b)));
//@src
S('32·inde.s_top','32·inde','hertz','an analyser’s top rate',()=>{ const n=pk([500,1000,2000,5000]), w=pk(WHO); return {v:Q(n),story:w+' sets the top rate of a vibration analyser on a pump at '+AT()+': '+n.toLocaleString('en-US')+' hertz.'}; });
S('32·inde.s_motor','32·inde','turns a minute','a motor on a route',()=>{ const n=pk([600,900,1200,1500,1800,3000,3600]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate of a mixer motor on a monthly route at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('32·inde.s_oil','32·inde','kilograms','oil in a gearbox',()=>{ const n=pk([40,60,80,100,120,176,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the oil charge of a kiln gearbox at '+AT()+': '+n+' kilograms.'}; });
S('32·inde.s_trial','32·inde','grams','a trial weight',()=>{ const n=pk([5,10,12,20,30]), w=pk(WHO); return {v:Q(n),story:w+' clips a trial weight to a fan wheel at '+AT()+': '+n+' grams.'}; });
S('32·inde.s_warm','32·inde','kelvin','a pump warming',()=>{ const n=pk([20,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' finds that a hot-water pump at '+AT()+' warms by '+n+' K when running.'}; });
