/* 13·inde4 How Are Cartons Packed and Pallets Wrapped at the End of a Line? (industrial engineering, rung 13). Techniques: index,
   continuous, layer, pre-stretch, shrink. Numbers only from the page: x = h(3u² − 2u³), peak acceleration 6h/T², a 0.2 m pitch,
   40 kg, 4.8 m/s² and 192 N at T = 0.5 s; a 0.25 m pitch at 300 a minute, 75 m a minute; 10 cases a layer at 40 a minute, 15 s;
   rollers in a ratio of 3.5 (250%), 4.4 m a turn at 12 turns a minute; a 0.5 m band over 0.2 m of the last, 0.3 m a turn; 30 packs
   a minute on a 0.4 m pitch, 0.2 m/s, 12 s dwell, 2.4 m; a sleeve 74 mm across shrunk to a 30 mm neck. Other pitches, masses, ratios,
   rates and widths are cases. Units: seconds, metres a second each second, newtons, metres, metres a minute, metres a second, all of the live web; no new unit. All techniques linked. */
//@nl
const W3_r13inde4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* layer: the seconds a palletiser has for one layer, the cases in it over the line's rate */
nl('13·inde4.layer',{cite:'the layer technique',mk:()=>({r:pick([20,30,40,60])}),
  say:(p,x,nm)=>'a palletiser builds layers of '+nm+' cases from a line that sends '+p.r+' cases a minute; give the seconds it has to build and drop one layer',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=40?Q(60*n,p.r):null; },
  w:(x,p)=>W3_r13inde4(Q(60*wh(x),p.r),[['the minutes are given as seconds',Q(wh(x),p.r)],['the rate is put over the cases',Q(60*p.r,wh(x))],['the cases are multiplied by the rate',wh(x)*p.r]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.r+' × 60 = '+r});
/* shrink: the share of its way round a sleeve must lose to grip a neck; π cancels, so it is one less the widths' ratio */
nl('13·inde4.sleeve',{cite:'the shrink technique',mk:()=>({d:pick([20,24,30,36,40])}),
  say:(p,x,nm)=>'a printed sleeve is cut '+nm+' mm across, just over a bottle’s widest part, and must shrink to grip a neck '+p.d+' mm across; give the share of its way round it must lose',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d&&n<=200?qsub(Q(1),Q(p.d,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r13inde4(qsub(Q(1),Q(p.d,n)),[['the share it keeps is given, not the share it loses',Q(p.d,n)],['the millimetres lost across are given, not a share',n-p.d],['the widths’ ratio is turned over',Q(n,p.d)]]); },
  ln:(x,p,r)=>'1 − '+p.d+' ÷ '+qs(x)+' = '+r});
sd('13·inde4.sizes','13·inde4','cases a layer and sleeve widths',()=>pick([pick([8,10,12,16,20]),pick([48,60,72,80,90,96,120])]));
//@st
const SI_r13inde4=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13inde4=(v,u)=>u?SI_r13inde4(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13inde4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13inde4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r13inde4=[0,-9,3], N_r13inde4=[0,-6,9];
/* index: the index time to the peak acceleration 6h/T² of a cubic index curve over a pitch h */
T('13·inde4.index','13·inde4','seconds','metres a second each second','the index technique',
  (q,c)=>{ const h=pk([Q(1,5),Q(1,4),Q(1,10),Q(3,20)].filter(h=>qf(q.v)<=2&&OK_r13inde4(qd(qm(Q(6),h),qm(q.v,q.v)),M_r13inde4))); return h?{h}:null; },
  p=>'that is the index time of a cartoner’s chain, which moves one pitch of '+qf(p.h)+' m from rest to rest along the curve h(3u² − 2u³), u being the share of the index gone; its acceleration is the second slope over T squared, most at the start, 6h/T²: find that peak, in m/s²',
  (p,x)=>qd(qm(Q(6),p.h),qm(x,x)),
  (p,x)=>V3_r13inde4(qd(qm(Q(6),p.h),qm(x,x)),[[qd(qm(Q(6),p.h),x),'the index time is not squared'],[qd(p.h,qm(x,x)),'the 6 is left off'],[qd(qm(Q(3,2),p.h),x),'the top speed, 1.5h/T, is given instead']],M_r13inde4));
/* index: the peak acceleration to the drive force, mass × acceleration, for chain, buckets and cartons of m kg */
T('13·inde4.force','13·inde4','metres a second each second','newtons','the index technique',
  q=>{ const m=pk([25,30,40,60].filter(m=>qf(q.v)<=100&&OK_r13inde4(qm(q.v,Q(m)),N_r13inde4))); return m?{m}:null; },
  p=>'that is the peak acceleration of a cartoner’s chain at the start of each index, and the chain, buckets and cartons weigh '+p.m+' kg together; the chain runs level: find the drive force, mass times acceleration, in newtons',
  (p,x)=>qm(x,Q(p.m)),
  (p,x)=>V3_r13inde4(qm(x,Q(p.m)),[[qd(x,Q(p.m)),'the acceleration is divided by the mass'],[qm(qa(x,Q(49,5)),Q(p.m)),'the weight is added, though the chain runs level'],[qm(x,Q(p.m,2)),'half the mass is taken, as if only the cartons moved']],N_r13inde4));
/* continuous: a pitch to the chain's steady speed, the pitch times the rate */
T('13·inde4.chain','13·inde4','metres','metres a minute','the continuous technique',
  q=>{ const r=pk([60,100,120,200,240,300].filter(r=>qf(q.v)<=1&&OK_r13inde4(qm(q.v,Q(r)),M_r13inde4))); return r?{r}:null; },
  p=>'that is the pitch of a cartoner whose chain never stops, carrying '+p.r+' cartons a minute with one carton to each pitch; its steady speed is the pitch times the rate: find it, in metres a minute',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V3_r13inde4(qm(x,Q(p.r)),[[qd(Q(p.r),x),'the rate is divided by the pitch'],[qm(x,Q(p.r,60)),'the speed is given in metres a second'],[qm(x,Q(2*p.r)),'each carton is taken to need two pitches']],M_r13inde4));
/* pre-stretch: film laid on the load to film taken off the roll, divided by the rollers' ratio r */
T('13·inde4.film','13·inde4','metres','metres','the pre-stretch technique',
  (q,c)=>{ const r=pk([Q(7,2),Q(5,2),Q(3),Q(2)].filter(r=>qf(q.v)<=2000&&OK_r13inde4(qd(q.v,r),M_r13inde4))); return r?{r}:null; },
  p=>'that is the stretched film a wrapper lays on a pallet; the film passes between two rollers whose surface speeds are in a ratio of '+qf(p.r)+', which makes it '+qf(p.r)+' times longer, a pre-stretch of '+Math.round((qf(p.r)-1)*100)+'%: find the film taken off the roll, in metres',
  (p,x)=>qd(x,p.r),
  (p,x)=>V3_r13inde4(qd(x,p.r),[[qm(x,p.r),'the ratio is multiplied, not divided'],[x,'the film off the roll is taken as the film on the load'],[qd(x,qa(p.r,Q(-1))),'the pre-stretch is used in place of the ratio']],M_r13inde4));
/* pre-stretch: the seconds for one turn of the table to the carriage's climb, (band width − overlap) each turn */
T('13·inde4.climb','13·inde4','seconds','metres a second','the pre-stretch technique',
  (q,c)=>{ const k=pk([[Q(1,2),Q(1,5)],[Q(1,2),Q(1,4)],[Q(3,4),Q(1,4)]].filter(([w,o])=>qf(q.v)>=2&&qf(q.v)<=30&&OK_r13inde4(qd(qa(w,qn(o)),q.v),M_r13inde4))); return k?{w:k[0],o:k[1]}:null; },
  p=>'that is the time a pallet takes to go once round on a stretch wrapper, whose film is a band '+qf(p.w)+' m wide; each turn must lay the band over '+qf(p.o)+' m of the last: find how fast the carriage climbs, in metres a second',
  (p,x)=>qd(qa(p.w,qn(p.o)),x),
  (p,x)=>V3_r13inde4(qd(qa(p.w,qn(p.o)),x),[[qd(p.w,x),'the overlap is forgotten'],[qd(p.o,x),'the overlap is taken as the climb'],[qm(qa(p.w,qn(p.o)),x),'the climb a turn is multiplied by the time, not divided']],M_r13inde4));
/* shrink: the belt's speed to the heated length a tunnel needs, speed × dwell time */
T('13·inde4.tunnel','13·inde4','metres a second','metres','the shrink technique',
  q=>{ const d=pk([8,10,12,15].filter(d=>qf(q.v)<=2&&OK_r13inde4(qm(q.v,Q(d)),M_r13inde4))); return d?{d}:null; },
  p=>'that is the speed of a mesh belt carrying film-wrapped packs through a shrink tunnel, and the film needs '+p.d+' seconds in the heat: find the tunnel’s heated length, in metres',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>V3_r13inde4(qm(x,Q(p.d)),[[qd(x,Q(p.d)),'the speed is divided by the dwell time'],[qd(Q(p.d),x),'the dwell time is divided by the speed'],[qm(x,Q(60*p.d)),'the dwell time is taken in minutes']],M_r13inde4));
//@src
S('13·inde4.s_table','13·inde4','seconds','a stretch wrapper’s table',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' times a stretch wrapper at '+AT()+': its table takes '+n+' seconds to turn a pallet once round.'}; });
S('13·inde4.s_belt','13·inde4','metres a second','a shrink tunnel’s belt',()=>{ const c=pk([[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(3,10),'0.3'],[Q(2,5),'0.4']]), w=pk(WHO); return {v:c[0],story:w+' clocks the belt of a shrink tunnel at '+AT()+': it runs at '+c[1]+' metres a second.'}; });
