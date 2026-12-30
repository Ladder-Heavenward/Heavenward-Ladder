/* 38·mech Why Does a Rocket Nozzle Widen? (engines). Techniques: same-mass flow, thinning, the area rule, throat, thrust.
   The live web already holds 38·mech.area (the throat technique, a number link) and the source 38·mech.engine; this file adds the rest.
   Numbers only from the page: ρAv the same at every section; dρ/ρ = −M² dv/v; dA/A = (M² − 1) dv/v; F = ṁv_e + (p_e − p_a)A_e,
   250 kg/s at 3,000 m/s giving 750 kN. Densities, areas, exit speeds and pressure excesses below are dealt cases.
   No new units. */
//@nl
const W_r38mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* thinning: speeding up by a small share thins the gas by M² times that share */
const C_r38mech_thin=(x,M)=>{ const m2=qm(M,M), d=qsub(m2,Q(1)); return [['the gas is taken to thin the same at any speed',x],['M is not squared',qm(x,M)],['the area’s rule, M² − 1, is used for the density',qm(x,d.p<0?qn(d):d)],['M² is divided, not multiplied',qd(x,m2)]]; };
nl('38·mech.thin',{cite:'the thinning technique',mk:()=>({M:pick([Q(1,2),Q(3,2),Q(2),Q(3)])}),
  say:(p,x,nm)=>'gas moving at Mach '+qs(p.M)+' speeds up by '+nm+' percent over a short stretch, and dρ/ρ = −M² dv/v; give by how many percent its density falls',
  f:(x,p)=>{ if(!(x&&x.p>0)) return null; const r=qm(x,qm(p.M,p.M)); return r.q<=12&&r.p<=999&&W_r38mech(r,C_r38mech_thin(x,p.M)).length===3?r:null; },
  w:(x,p)=>W_r38mech(qm(x,qm(p.M,p.M)),C_r38mech_thin(x,p.M)),
  ln:(x,p,r)=>'density falls by M² × the speed’s rise = '+qs(qm(p.M,p.M))+' × '+qs(x)+' = '+r});
/* the area rule: dA/A = (M² − 1) dv/v, a narrowing below Mach 1 and a widening above */
const C_r38mech_area=(x,M)=>{ const m2=qm(M,M); return [['only the thinning, M², is counted',qm(x,m2)],['the area is taken to change as the speed does, as for water in a hose',x],['the two parts are added, M² + 1',qm(x,qa(m2,Q(1)))],['M is not squared',qm(x,qsub(M,Q(1)).p<0?qsub(Q(1),M):qsub(M,Q(1)))]]; };
nl('38·mech.widen',{cite:'the area rule, dA/A = (M² − 1) dv/v',mk:()=>({M:pick([Q(1,2),Q(3,2),Q(2),Q(3)])}),
  say:(p,x,nm)=>'to speed gas moving at Mach '+qs(p.M)+' up by '+nm+' percent over a short stretch, by how many percent must the passage '+(p.M.p<p.M.q?'narrow':'widen')+'? use dA/A = (M² − 1) dv/v',
  f:(x,p)=>{ if(!(x&&x.p>0)) return null; const d=qsub(qm(p.M,p.M),Q(1)), r=qm(x,d.p<0?qn(d):d); return r.q<=12&&r.p<=999&&W_r38mech(r,C_r38mech_area(x,p.M)).length===3?r:null; },
  w:(x,p)=>{ const d=qsub(qm(p.M,p.M),Q(1)); return W_r38mech(qm(x,d.p<0?qn(d):d),C_r38mech_area(x,p.M)); },
  ln:(x,p,r)=>{ const d=qsub(qm(p.M,p.M),Q(1)); return 'M² − 1 = '+qs(d)+', so the area changes by '+qs(d.p<0?qn(d):d)+' × '+qs(x)+' = '+r; }});
sd('38·mech.rises','38·mech','rises in speed, in percent',()=>pick([1,2,3,4,5,6,8,10]));
//@st
const ok_r38mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r38mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r38mech(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const good_r38mech=(r,c)=>nice(r)&&ok_r38mech(r)&&V_r38mech(r,c).length===3;
/* same-mass flow: the speed at a section to the mass passing each second, ρAv */
const C_r38mech_flow=(p,x)=>[[qm(x,p.r),'the area is left out'],[qm(x,p.a),'the density is left out'],[qd(x,qm(p.r,p.a)),'the speed is divided by ρA, not multiplied']];
T('38·mech.flow','38·mech','metres a second','kilograms a second','the same-mass technique',
  q=>{ const c=pk([[Q(1,2),Q(1,10)],[Q(1,2),Q(1,5)],[Q(2),Q(1,10)],[Q(2),Q(1,5)],[Q(3),Q(1,10)],[Q(3),Q(1,2)],[Q(4),Q(1,10)],[Q(2),Q(1,2)]].filter(([r,a])=>good_r38mech(qm(q.v,qm(r,a)),C_r38mech_flow({r,a},q.v)))); return c?{r:c[0],a:c[1]}:null; },
  p=>'that is the speed of the gas through a section of a nozzle '+qs(p.a)+' square metres across, where the gas weighs '+qs(p.r)+' kilograms a cubic metre; the same mass passes every section each second, ρAv: find the mass flow in kilograms a second',
  (p,x)=>qm(x,qm(p.r,p.a)),
  (p,x)=>V_r38mech(qm(x,qm(p.r,p.a)),C_r38mech_flow(p,x)));
/* thrust: the mass flow to the momentum thrust ṁv_e, in kilonewtons */
const C_r38mech_thr=(p,x)=>[[qm(x,Q(p.v,2000)),'half is taken, as for the energy ½ṁv²'],[qd(x,Q(p.v,1000)),'the mass flow is divided by the speed'],[qm(x,Q(p.v)),'the thousand is lost: newtons are read as kilonewtons']];
T('38·mech.thrust','38·mech','kilograms a second','kilonewtons','the thrust technique',
  q=>{ const v=pk([2000,2500,3000,4000].filter(v=>good_r38mech(qm(q.v,Q(v,1000)),C_r38mech_thr({v},q.v)))); return v?{v}:null; },
  p=>'that is the mass of gas a rocket engine throws out each second, at '+p.v.toLocaleString('en-US')+' metres a second, and the momentum thrust is the momentum carried out each second, ṁv_e: find it in kilonewtons',
  (p,x)=>qm(x,Q(p.v,1000)),
  (p,x)=>V_r38mech(qm(x,Q(p.v,1000)),C_r38mech_thr(p,x)));
/* thrust: the pressure term (p_e − p_a)A_e is added to the momentum thrust */
const C_r38mech_pr=(p,x)=>{ const t=qm(Q(p.d),p.a), s=qsub_r38mech(x,t); return [[s,'the pressure term is taken off'],[x,'the thrust is taken as ṁv_e only'],[qa(x,Q(p.d)),'the exit area is left out of the pressure term']]; };
const qsub_r38mech=(a,b)=>qa(a,qn(b));
T('38·mech.press','38·mech','kilonewtons','kilonewtons','the thrust technique',
  q=>{ const c=pk([[5,Q(2)],[10,Q(1,2)],[10,Q(2)],[20,Q(1,2)],[20,Q(3,2)],[40,Q(1,2)]].filter(([d,a])=>good_r38mech(qa(q.v,qm(Q(d),a)),C_r38mech_pr({d,a},q.v)))); return c?{d:c[0],a:c[1]}:null; },
  p=>'that is the momentum thrust of an engine whose exit gas is '+p.d+' kilopascals above the outside air, across an exit of '+qs(p.a)+' square metres, and a kilopascal on a square metre is a kilonewton; the full thrust adds (p_e − p_a)A_e: find it in kilonewtons',
  (p,x)=>qa(x,qm(Q(p.d),p.a)),
  (p,x)=>V_r38mech(qa(x,qm(Q(p.d),p.a)),C_r38mech_pr(p,x)),{par:1});
//@src
S('38·mech.s_flow','38·mech','kilograms a second','an engine’s propellant flow',()=>{ const n=pk([100,150,200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' reads the propellant flow of an engine on the test stand at '+AT()+': '+n+' kilograms a second.'}; });
