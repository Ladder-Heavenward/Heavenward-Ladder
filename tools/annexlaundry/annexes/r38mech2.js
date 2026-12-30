/* 38·mech2 When Does Flow in a Duct Choke? (pumps and fluid machines). Techniques: rubbing-length, heat-choke, pod-throat, choke-moving.
   Numbers only from the page: f = 0.02 in a pipe 0.1 m wide, L* = (f L* ÷ D) × D ÷ f, and the length between two Mach numbers is the difference
   of their rubbing lengths; T₀* = T₀ over the ratio T₀/T₀* at the inlet (300 K at Mach 0.2); a pod may take at most 25% of the tube at
   Mach 0.5 and 8.6% at Mach 0.7; the choking speed is the Mach number times the speed of sound (343 m/s); a tube pumped down to 100 Pa,
   a thousandth of the air outside, shrinks the air to be pushed in step. Rubbing numbers, ratios T₀/T₀* and widths are dealt cases.
   No new units. */
//@nl
const W_r38mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rubbing-length: between two Mach numbers, the length is the difference of their two rubbing lengths */
const C_r38mech2_btw=(x,k)=>[['the two rubbing lengths are added',qa(x,Q(k))],['the whole rubbing length of the inlet is taken',x],['the rubbing length left at the faster point is given',Q(k)]];
nl('38·mech2.between',{cite:'the rubbing-length technique',mk:()=>({k:pick([1,2,5,10,20])}),
  say:(p,x,nm)=>'air entering a pipe of fixed area with no heat in or out has a rubbing length of '+nm+' metres to Mach 1, and at a faster point further down it has '+p.k+' '+(p.k===1?'metre':'metres')+' left; give the length of pipe between the two points, in metres',
  f:(x,p)=>{ if(!(x&&x.p>0)) return null; const r=qsub(x,Q(p.k)); return r.p>0&&r.q<=12&&r.p<=999&&W_r38mech2(r,C_r38mech2_btw(x,p.k)).length===3?r:null; },
  w:(x,p)=>W_r38mech2(qsub(x,Q(p.k)),C_r38mech2_btw(x,p.k)),
  ln:(x,p,r)=>'the difference of the two rubbing lengths: '+qs(x)+' − '+p.k+' = '+r});
sd('38·mech2.lengths','38·mech2','rubbing lengths in metres',()=>pick([15,20,25,30,40,50,60,80]));
//@st
const ok_r38mech2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r38mech2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r38mech2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const good_r38mech2=(r,c)=>nice(r)&&ok_r38mech2(r)&&V_r38mech2(r,c).length===3;
const sub_r38mech2=(a,b)=>qa(a,qn(b));
/* rubbing-length: the pipe's width to the length L* that rubs the flow to Mach 1, L* = (f L* ÷ D) × D ÷ f */
const C_r38mech2_rub=(p,x)=>[[qm(qm(x,p.f),Q(p.k)),'the friction factor is multiplied, not divided'],[qd(Q(p.k),p.f),'the pipe’s width is left out'],[qm(x,Q(p.k)),'the friction factor is left out']];
T('38·mech2.rub','38·mech2','metres','metres','the rubbing-length technique',
  q=>{ if(qf(q.v)>2) return null; const c=pk([[1,Q(1,50)],[2,Q(1,50)],[4,Q(1,50)],[1,Q(1,25)],[2,Q(1,100)],[10,Q(1,50)]].filter(([k,f])=>good_r38mech2(qd(qm(q.v,Q(k)),f),C_r38mech2_rub({k,f},q.v)))); return c?{k:c[0],f:c[1]}:null; },
  p=>'that is the width of a pipe of fixed area with friction factor '+qs(p.f)+' and no heat in or out, and air enters it at a Mach number whose rubbing number fL*/D is '+p.k+'; the rub drives the air to Mach 1 in the length L*: find L* in metres',
  (p,x)=>qd(qm(x,Q(p.k)),p.f),
  (p,x)=>V_r38mech2(qd(qm(x,Q(p.k)),p.f),C_r38mech2_rub(p,x)));
/* heat-choke: the inlet's stopped temperature to the stopped temperature at Mach 1, T₀* = T₀ ÷ (T₀/T₀*) */
const C_r38mech2_heat=(p,x)=>[[qm(x,p.r),'the ratio is multiplied, not divided'],[sub_r38mech2(qd(x,p.r),x),'the rise the heat may give is found, not the cap'],[x,'the inlet’s stopped temperature is taken as the cap']];
T('38·mech2.heat','38·mech2','kelvin','kelvin','the heat-choke technique',
  q=>{ const r=pk([Q(1,2),Q(2,3),Q(3,4),Q(4,5),Q(3,5)].filter(r=>qf(q.v)>=50&&good_r38mech2(qd(q.v,r),C_r38mech2_heat({r},q.v)))); return r?{r}:null; },
  p=>'that is the stopped temperature of air entering a heated duct of fixed area, with no rub, at a Mach number where T₀/T₀* is '+qs(p.r)+'; the stopped temperature at Mach 1, T₀ over that ratio, caps the heat the flow can take: find T₀* in kelvin',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r38mech2(qd(x,p.r),C_r38mech2_heat(p,x)));
/* pod-throat: the tube's area to the largest pod that does not choke the air at Mach 0.5, a quarter of the tube */
const C_r38mech2_pod=x=>[[qm(x,Q(3,4)),'the gap is given, not the pod'],[qm(x,Q(4)),'the share is divided, not multiplied'],[qm(x,Q(1,5)),'the 25 percent is read as the pod over the gap, not over the tube']];
T('38·mech2.pod','38·mech2','square metres','square metres','the pod-throat technique',
  q=>good_r38mech2(qm(q.v,Q(1,4)),C_r38mech2_pod(q.v))?{}:null,
  ()=>'that is the area across a closed tube, and a pod running in it at Mach 0.5 chokes the air in the gap unless it takes at most 25 percent of the tube: find the largest pod’s area across, in square metres',
  (p,x)=>qm(x,Q(1,4)),
  (p,x)=>V_r38mech2(qm(x,Q(1,4)),C_r38mech2_pod(x)));
/* pod-throat: the speed of sound to the pod's choking speed, the Mach number times it */
const C_r38mech2_spd=(p,x)=>p.M===2?[[x,'the air is taken to choke only when the pod reaches the speed of sound'],[qm(x,Q(2)),'the speed of sound is divided by the Mach number'],[qm(x,Q(1,4)),'the pod’s share is taken as its Mach number']]
  :[[x,'the air is taken to choke only when the pod reaches the speed of sound'],[qm(x,Q(10,7)),'the speed of sound is divided by the Mach number'],[qm(x,Q(1,2)),'the row for a pod of 25 percent is read']];
T('38·mech2.choke','38·mech2','metres a second','metres a second','the pod-throat technique',
  q=>{ const c=pk([[2,Q(1,2),'25 percent'],[7,Q(7,10),'8.6 percent']].filter(([k,M,s])=>qf(q.v)>=100&&qf(q.v)<=2000&&good_r38mech2(qm(q.v,M),C_r38mech2_spd({M:k},q.v)))); return c?{M:c[0],m:c[1],s:c[2]}:null; },
  p=>'that is the speed of sound in the air of a closed tube, and a pod taking '+p.s+' of the tube’s area chokes the air in the gap at Mach '+qs(p.m)+', by the area ratio: find the pod’s choking speed in metres a second',
  (p,x)=>qm(x,p.m),
  (p,x)=>V_r38mech2(qm(x,p.m),C_r38mech2_spd(p,x)));
/* choke-moving: pumping the tube down to 100 Pa, a thousandth of the air outside, shrinks the mass of air to be pushed in step */
const C_r38mech2_thin=x=>[[qm(x,Q(1000)),'the thousand is used the wrong way round'],[x,'thinner air is taken to change nothing'],[qm(x,Q(1,100)),'a thousandth is taken as a hundredth']];
T('38·mech2.thin','38·mech2','kilograms a second','kilograms a second','the choke-moving technique',
  q=>good_r38mech2(qm(q.v,Q(1,1000)),C_r38mech2_thin(q.v))?{}:null,
  ()=>'that is the air a pod’s nose compressor must carry each second in a tube at the outside air’s pressure; pump the tube down to 100 pascals, a thousandth of the air outside, and the mass of air to be carried shrinks in step with the density: find the new mass flow in kilograms a second',
  (p,x)=>qm(x,Q(1,1000)),
  (p,x)=>V_r38mech2(qm(x,Q(1,1000)),C_r38mech2_thin(x)));
//@src
S('38·mech2.s_pipe','38·mech2','metres','a compressed-air line',()=>{ const n=pk([[1,10,'0.1'],[1,5,'0.2'],[1,4,'0.25'],[1,2,'0.5']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' runs a steel compressed-air line across a workshop at '+AT()+': the pipe is '+n[2]+' metres wide.'}; });
S('38·mech2.s_duct','38·mech2','kelvin','a heated drying duct',()=>{ const n=pk([280,300,320,360,400]), w=pk(WHO); return {v:Q(n),story:w+' reads the stopped temperature of the air entering a heated drying duct at '+AT()+': '+n+' kelvin.'}; });
