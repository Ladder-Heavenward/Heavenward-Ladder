/* 26·strc How Does a Building Ride Out an Earthquake? (structural engineering, rung 26). One technique: detuning.
   The live web already holds 26·strc.step (the in-step ratio 1/(2ζ)), the seed 26·strc.nums and the circuit ckt.quake; these add the
   frequency ratio r from two periods, the fast-shaking ratio about 1/r², and a station on the push per kilogram the columns feel.
   Numbers from the page: ζ about 0.05 (0.1 on bearings), the ratio 1/|1 − r² + 2iζr|, 1/(2ζ) = 10 in step, about 1/r² far above;
   periods 0.3 s fixed and 2.5 s on bearings, r = 2.5/0.3; ω_n²|X|/A, the columns' push over the ground's. No new unit: the push
   rides on kilonewtons ('newtons a kilogram' has no web station in or out). */
//@nl
const W_r26strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* detuning: r = ω/ω_n = T_n/T, the building's own period over the shaking's */
nl('26·strc.ratio',{cite:'the detuning technique',mk:()=>pick([{T:Q(3,10),t:'0.3'},{T:Q(1,4),t:'0.25'},{T:Q(1,2),t:'0.5'},{T:Q(1,5),t:'0.2'},{T:Q(2,5),t:'0.4'}]),
  say:(p,x,nm)=>'a building set on bearings has an own period of '+nm+' seconds, and the ground near the fault shakes with a period of '+p.t+' s; give r, the shaking’s frequency over the building’s own',
  f:(x,p)=>qpos(x)&&qlt(p.T,x)?qd(x,p.T):null,
  w:(x,p)=>W_r26strc(qd(x,p.T),[['the periods are put the wrong way up, as if they were frequencies',qd(p.T,x)],['the periods are multiplied',qm(x,p.T)],['the periods are subtracted',qsub(x,p.T)]]),
  ln:(x,p,r)=>'r = ω/ω_n = T_n/T = '+qs(x)+' ÷ '+p.t+' = '+r});
/* detuning: shaking far faster than the building's own frequency is multiplied by about 1/r² */
nl('26·strc.far',{cite:'the detuning technique',mk:()=>({z:pick([[Q(1,20),'0.05'],[Q(1,10),'0.1']])}),
  say:(p,x,nm)=>'a building with damping share '+p.z[1]+' is shaken at '+nm+' times its own frequency, far above it; the ratio 1/|1 − r² + 2iζr| is then about 1/r²: give about how many hundredths of the ground’s shaking it feels',
  f:x=>{ const r=wh(x); return r&&r>=4&&r<=30?Q(100,r*r):null; },
  w:(x,p)=>W_r26strc(Q(100,x.p*x.p),[['r is not squared',Q(100,x.p)],['only the damping term 2ζr is kept in the bottom',qd(Q(100),qm(Q(2*x.p),p.z[0]))],['the in-step rule 1/(2ζ) is used',qd(Q(100),qm(Q(2),p.z[0]))]]),
  ln:(x,p,r)=>'about 1/r² = 1/'+qs(x)+'² = '+r+' hundredths'});
sd('26·strc.periods','26·strc','periods and frequency ratios',()=>pick([Q(5,2),2,3,Q(3,2),4,5,6,8,10]));
//@st
const SI_r26strc=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26strc=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26strc(v);
const V_r26strc=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26strc(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* detuning: the ground's push on the floors to the push the columns feel, in step (1/(2ζ)) or far above (about 1/r²) */
const CS_r26strc=[
  {k:Q(10),s:'damping share 0.05, shaken in step with its own sway, so the ratio is 1/(2ζ)',w:[[Q(20),'the 2 is left off, 1/ζ'],[Q(1,10),'the ratio is turned over, 2ζ'],[Q(1),'the building is taken to ride along']]},
  {k:Q(5),s:'damping share 0.1, shaken in step with its own sway, so the ratio is 1/(2ζ)',w:[[Q(10),'the 2 is left off, 1/ζ'],[Q(1,5),'the ratio is turned over, 2ζ'],[Q(1),'the building is taken to ride along']]},
  {k:Q(5,2),s:'damping share 0.2, shaken in step with its own sway, so the ratio is 1/(2ζ)',w:[[Q(5),'the 2 is left off, 1/ζ'],[Q(2,5),'the ratio is turned over, 2ζ'],[Q(1),'the building is taken to ride along']]},
  {k:Q(1,25),s:'damping share 0.05, shaken at 5 times its own frequency, far above it, so the ratio is about 1/r²',w:[[Q(1,5),'r is not squared'],[Q(10),'the in-step rule 1/(2ζ) is used'],[Q(25),'the ratio is turned over']]},
  {k:Q(1,100),s:'damping share 0.1, shaken at 10 times its own frequency, far above it, so the ratio is about 1/r²',w:[[Q(1,10),'r is not squared'],[Q(5),'the in-step rule 1/(2ζ) is used'],[Q(100),'the ratio is turned over']]}];
const WP_r26strc=(x,c)=>V_r26strc(qm(x,c.k),c.w.map(([k,why])=>[qm(x,k),why]));
T('26·strc.push','26·strc','kilonewtons','kilonewtons','the detuning technique',
  q=>{ const v=qf(q.v); if(v<1||v>9999) return null; const c=pk(CS_r26strc.filter(c=>OK_r26strc(qm(q.v,c.k))&&WP_r26strc(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the push the shaking ground gives a building’s floors, their mass times the ground’s acceleration; the building, a mass on a spring with damping, has '+p.c.s+', the ratio of the columns’ push to the ground’s: find the push the columns feel, in kilonewtons',
  (p,x)=>qm(x,p.c.k),
  (p,x)=>WP_r26strc(x,p.c));
//@src
S('26·strc.s_quake','26·strc','kilonewtons','ground shaking under a building',()=>{ const n=pk([20,50,100,200,300,500]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that the strongest shaking expected near the fault pushes a building’s floors with '+n+' kilonewtons.'}; });
