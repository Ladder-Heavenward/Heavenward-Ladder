/* 17·nav How Much Fuel Does a Rocket Need? (navigation, rung 17). Techniques: exhaust-speed, bulk, feed, settling, carried-start,
   single-stage, plan, refill, light-exhaust. Numbers only from the page: u goes as √(T/M); a gas-pushed tank's mass 3/2 × ρ/σ × pV with
   2800 kg/m³ and 2 × 10⁸ Pa (pV 2.5 × 10⁷ J gives 525 kg); pump power = pressure × flow (20 MPa × 0.3 m³/s = 6 MW); settling time
   √(2d/a) at 0.02 m/s²; a plan run backwards leg by leg, each leg's mass ratio multiplying; payload share = 1/ratio less the share of
   tanks and engines (11.8 less 10 per cent); boil-off creeping to a ceiling of one load over the share lost between flights (100 t over
   0.049). Mass ratios, quotients, flows, tank lengths and pushes in the links are made-up cases, picked so roots come out exact.
   No link: e^(Δv/u) itself is never exact, so speed budgets are not turned into ratios (the plan link takes the ratio as given); the bulk
   technique weighs tank space against handling, a choice with no single sum; the light-exhaust technique's e^0.1 is not exact. */
//@nl
const W_r17nav=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R2_r17nav=x=>{ if(!x||!(x.p>0)) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* exhaust-speed: exhaust speed goes as √(T/M), so a quotient k times as large gives √k times the speed */
nl('17·nav.exhaust',{cite:'the exhaust-speed technique',mk:()=>({}),
  say:(p,x,nm)=>'a propellant’s flame temperature over the mean mass of its exhaust molecules is '+nm+' times that of the yardstick; give how many times the yardstick’s exhaust speed it gives',
  f:x=>{ const r=R2_r17nav(x); return r&&!qe(r,Q(1))?r:null; },
  w:x=>W_r17nav(R2_r17nav(x),[['the quotient itself is taken as the speed ratio, with no root',x],['the quotient is halved instead of rooted',qd(x,Q(2))],['the root is turned upside down',qd(Q(1),R2_r17nav(x)||Q(1))],['the quotient is squared',qm(x,x)]]),
  ln:(x,p,r)=>'u goes as √(T/M): √'+qs(x)+' = '+r});
const PC_r17nav=(x,p)=>[['the ratios are added, as speeds are',qa(x,p.r)],['the earlier leg’s ratio is divided out',qd(x,p.r)],['only the propellant shares are multiplied, each ratio less one',qm(qsub(x,Q(1)),qsub(p.r,Q(1)))],['the earlier leg is counted twice',qm(x,qm(p.r,p.r))]];
/* plan: a trip run backwards leg by leg; the mass ratios of the legs multiply */
nl('17·nav.plan',{cite:'the plan technique',mk:()=>({r:pick([Q(3,2),Q(2),Q(3),Q(4),Q(5,4),Q(4,3)])}),
  say:(p,x,nm)=>'a trip’s last legs ask a mass ratio of '+nm+' of everything carried through them, and the leg before them asks '+qs(p.r)+'; give the mass ratio from the start of that leg to the end of the trip',
  f:(x,p)=>{ const r=qm(x,p.r); return qpos(x)&&qlt(Q(1),x)&&sm(r)&&W_r17nav(r,PC_r17nav(x,p)).length>=3?r:null; },
  w:(x,p)=>W_r17nav(qm(x,p.r),PC_r17nav(x,p)),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.r)+' = '+r});
const YC_r17nav=(x,p)=>{ const n=x.p; return [['the tanks and engines are forgotten',Q(100/n)],['the tanks and engines are added, not taken off',Q(100/n+p.s)],['the share left is read as the ratio itself',x.p>p.s?Q(x.p-p.s):null],['the propellant’s share is taken for the share left',100-100/n-p.s>0?Q(100-100/n-p.s):null],['the tanks and engines are taken as a share of what is left',qm(Q(100,n),Q(100-p.s,100))]]; };
/* single-stage: the share left after the propellant is 1 over the mass ratio; tanks and engines take s per cent of it */
nl('17·nav.payload',{cite:'the single-stage technique',mk:()=>({s:pick([2,3,4,5,8,10])}),
  say:(p,x,nm)=>'a single stage must reach a mass ratio of '+nm+' with one set of tanks, and its tanks and engines take '+p.s+' per cent of its starting mass; give its payload, in per cent of the starting mass',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||100%n) return null; const r=100/n-p.s; return r>0&&W_r17nav(Q(r),YC_r17nav(x,p)).length>=3?Q(r):null; },
  w:(x,p)=>W_r17nav(Q(100/x.p-p.s),YC_r17nav(x,p)),
  ln:(x,p,r)=>'100 ÷ '+qs(x)+' − '+p.s+' = '+r});
sd('17·nav.counts','17·nav','quotients and mass ratios',()=>pick([pick([4,9,16,25,Q(9,4),Q(16,9),Q(25,16)]),pick([2,3,4,5,10,20,25])]));
//@st
const SI_r17nav=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17nav=v=>!!v&&v.p>0&&v.q>=1&&v.p/v.q<=99999&&nice(v)&&SI_r17nav(v);
const V_r17nav=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17nav(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17nav=a=>a.p/a.q;
const T0_r17nav=T;
{ /* stations dealt only when the input is positive, the answer shows in four figures and three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17nav(id,step,i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r17nav(f(p,q.v))&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r17nav(f(p,q.v))&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
const R2s_r17nav=x=>{ if(!x||!(x.p>0)) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* plan: the mass at the end of a leg to the mass at its start, times the leg's mass ratio */
T('17·nav.leg','17·nav','tonnes','tonnes','the plan technique',
  (q,c)=>{ const r=pk([Q(5,4),Q(4,3),Q(3,2),Q(2),Q(3),Q(4)].filter(r=>OK_r17nav(qm(q.v,r)))); return F_r17nav(q.v)>=1&&F_r17nav(q.v)<=5000&&r?{r}:null; },
  p=>'that is the mass of a craft at the end of a leg of its trip, and the leg asks a mass ratio of '+qs(p.r)+', start over end; running the trip backwards, find the mass at the start of the leg, in tonnes',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r17nav(qm(x,p.r),[[qd(x,p.r),'the ratio is divided, as if running the trip forwards'],[qm(x,qa(p.r,Q(-1))),'only the propellant burnt is found'],[qa(x,p.r),'the ratio is added as tonnes'],[qm(x,qm(p.r,p.r)),'the ratio is used twice']]));
/* feed: the pressure a pump adds in MPa to its power, pressure times the volume moved each second */
T('17·nav.pump','17·nav','megapascals','kilowatts','the feed technique',
  (q,c)=>{ const f=pk([Q(1,20),Q(1,10),Q(1,5),Q(3,10),Q(1,2)].filter(f=>OK_r17nav(qm(q.v,qm(f,Q(1000)))))); return F_r17nav(q.v)>=0.1&&F_r17nav(q.v)<=100&&f?{f}:null; },
  p=>'that is the pressure a pump adds to the propellant it feeds into a burning chamber, and it moves '+qs(p.f)+' cubic metres a second; its power is the pressure it adds times the volume it moves each second: find it in kilowatts',
  (p,x)=>qm(x,qm(p.f,Q(1000))),
  (p,x)=>V_r17nav(qm(x,qm(p.f,Q(1000))),[[qm(x,p.f),'the megapascals are taken as kilopascals'],[qd(qm(x,Q(1000)),p.f),'the pressure is divided by the flow'],[qm(x,qm(p.f,Q(1000000))),'the watts are not turned to kilowatts'],[qm(x,qm(p.f,Q(60000))),'the flow is taken as cubic metres a minute and multiplied by 60 again'],[qm(x,Q(1000)),'the flow is left out']]));
/* feed: a gas-pushed tank's pressure times volume in kJ to its wall mass in kg, 3/2 × 2800 ÷ (2 × 10⁸) a joule = 21/1000 kg a kJ */
T('17·nav.tank','17·nav','kilojoules','kilograms','the feed technique',
  (q,c)=>{ const v=qm(q.v,Q(21,1000)); return F_r17nav(q.v)>=100&&F_r17nav(q.v)<=99999&&OK_r17nav(v)?{}:null; },
  ()=>'that is the pressure times the volume of a round tank pushed by gas; its wall, of metal 2800 kg a cubic metre that can bear 2 × 10⁸ Pa, has a mass of 3/2 × 2800 ÷ (2 × 10⁸) kg for each joule of pressure times volume: find the wall’s mass in kilograms',
  (p,x)=>qm(x,Q(21,1000)),
  (p,x)=>V_r17nav(qm(x,Q(21,1000)),[[qm(x,Q(14,1000)),'the 3/2 from 4πr³ = 3V is left out'],[qm(x,Q(21,1000000)),'the kilojoules are not turned to joules'],[qm(x,Q(84,1000)),'the 2 under the wall’s strength is put on top'],[qm(x,Q(21)),'the kilojoules are turned to joules twice']]));
/* settling: a tank's length in metres to the settling time √(2d ÷ a) */
T('17·nav.settle','17·nav','metres','seconds','the settling technique',
  (q,c)=>{ if(F_r17nav(q.v)<0.5||F_r17nav(q.v)>60) return null; const a=pk([Q(1,50),Q(1,25),Q(1,20),Q(1,10),Q(2,25),Q(1,8),Q(1,5),Q(1,2)].filter(a=>{ const r=R2s_r17nav(qd(qm(q.v,Q(2)),a)); return r&&OK_r17nav(r); })); return a?{a,t:R2s_r17nav(qd(qm(q.v,Q(2)),a))}:null; },
  p=>'that is the length of a tank on a stage coasting in orbit, its propellant floating about; small thrusters push it at '+qs(p.a)+' m/s² so the liquid falls the tank’s length onto the outlet, in a time of the square root of twice the length over the push: find that time in seconds',
  (p,x)=>p.t,
  (p,x)=>V_r17nav(p.t,[[qd(qm(x,Q(2)),p.a),'the square root is not taken'],[R2s_r17nav(qd(x,p.a)),'the 2 is left out'],[qd(x,p.a),'the length is divided by the push, with no 2 and no root'],[R2s_r17nav(qm(qm(x,Q(2)),p.a)),'the push is put on top']]));
/* refill: one tanker load to the ceiling the fill creeps toward, the load over the share lost between flights */
T('17·nav.ceiling','17·nav','tonnes','tonnes','the refill technique',
  (q,c)=>{ const s=pk([Q(1,20),Q(1,10),Q(1,5),Q(1,4)].filter(s=>OK_r17nav(qd(q.v,s)))); return F_r17nav(q.v)>=1&&F_r17nav(q.v)<=5000&&s?{s}:null; },
  p=>'that is the propellant one tanker brings to a stage in orbit, and between flights '+qs(p.s)+' of what is in the stage boils away; the fill creeps toward a ceiling of one load over the share lost: find the ceiling in tonnes',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r17nav(qd(x,p.s),[[qm(x,p.s),'the load is multiplied by the share lost'],[qm(x,qa(Q(1),qn(p.s))),'only one load and its boil-off are counted'],[x,'the stage is taken to keep just one load'],[qd(x,qa(Q(1),qn(p.s))),'the share kept is used in place of the share lost']]));
}
//@src
S('17·nav.s_capsule','17·nav','tonnes','a capsule',()=>{ const n=pk([3,4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' finds the mass of a crew capsule on a spec sheet at '+AT()+': '+n+' tonnes.'}; });
S('17·nav.s_pump','17·nav','megapascals','a pump',()=>{ const n=pk([5,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads off a test sheet at '+AT()+' that an engine’s pump adds '+n+' MPa to its propellant.'}; });
