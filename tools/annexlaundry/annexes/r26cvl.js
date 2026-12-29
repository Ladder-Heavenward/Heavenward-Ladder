/* 26·cvl How Do Waves Carry Energy, and What If a Load Outruns Them? (civil engineering, rung 26). Techniques: design-height,
   wind-wave, run-up, along-shore, stone-weight, outline-speed, drink-width, ground-speed, catch-up. Numbers only from the page:
   height as the root of the run and period as its cube root; run-up ξH with ξ = tan α/√(H/L₀) (smooth face); sand flow as
   H_b^(5/2); stone mass as H³; outline speed half the crest speed on deep water; shear wave √(G/ρ), clay 2 MPa and 1250 kg/m³,
   surface wave 0.95 of it; dip magnified by 1/√(1 − v²/c²). Other slopes, lengths, densities and speeds are made-up cases.
   No link: the design-height law e^(−2(H/H_s)²) and √(ln N/2) give no exact values; drink width λ/(2π) and the energy flow
   0.49H²T carry π or a rounded constant. */
//@nl
const W_r26cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r26cvl=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* wind-wave: the design height grows as the root of the run */
nl('26·cvl.fetch',{cite:'the wind-wave technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a wind grows waves of design height '+nm+' m across a run of open water, short of full grown; give the design height, in metres, from the same wind across a run '+(p.k*p.k)+' times as long',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k)); return OK_r26cvl(r)?r:null; },
  w:(x,p)=>W_r26cvl(qm(x,Q(p.k)),[['the height is taken to grow in step with the run',qm(x,Q(p.k*p.k))],['the height is taken to grow as the run squared',qm(x,Q(Math.pow(p.k,4)))],['the run is taken to make no difference',x]]),
  ln:(x,p,r)=>'H_s ∝ √F: '+qs(x)+' × √'+(p.k*p.k)+' = '+r});
/* wind-wave: the commonest period grows as the cube root of the run */
nl('26·cvl.period',{cite:'the wind-wave technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a wind grows waves whose commonest period is '+nm+' seconds across a run of open water, short of full grown; give the period, in seconds, from the same wind across a run '+(p.k*p.k*p.k)+' times as long',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k)); return OK_r26cvl(r)?r:null; },
  w:(x,p)=>W_r26cvl(qm(x,Q(p.k)),[['the period is taken to grow in step with the run',qm(x,Q(p.k*p.k*p.k))],['the cube root is taken as a third',qm(x,Q(p.k*p.k*p.k,3))],['the square root is taken, as for the height',p.k===4?qm(x,Q(8)):null],['the root is taken twice over',p.k===4?qm(x,Q(2)):null],['the run is taken to make no difference',x]]),
  ln:(x,p,r)=>'T_p ∝ ∛F: '+qs(x)+' × ∛'+(p.k*p.k*p.k)+' = '+r});
/* along-shore: the sand carried grows as the breaking height to the power 5/2 */
nl('26·cvl.sand',{cite:'the along-shore technique',mk:()=>pick([{r:4,k:32,s:'4 times'},{r:9,k:243,s:'9 times'},{r:Q(1,4),k:Q(1,32),s:'a quarter of'}]),
  say:(p,x,nm)=>'waves breaking at a slant on a beach carry '+nm+' cubic metres of sand along it an hour; give the cubic metres an hour for waves at the same slant breaking '+p.s+' as high',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k)); return OK_r26cvl(r)?r:null; },
  w:(x,p)=>{ const r=Q(p.r); return W_r26cvl(qm(x,Q(p.k)),[['the energy alone, the height squared, is used',qm(x,qm(r,r))],['the sand is taken to grow in step with the height',qm(x,r)],['the height is cubed',qm(x,qm(r,qm(r,r)))]]); },
  ln:(x,p,r)=>'Q ∝ H_b^(5/2): '+qs(x)+' × '+qs(Q(p.k))+' = '+r});
sd('26·cvl.amounts','26·cvl','heights, periods and flows',()=>pick([pick([1,2,3,4,5]),pick([4,5,6,7,8]),pick([10,20,30,64,96,128])]));
//@st
const SI_r26cvl=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r26cvl=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26cvl(v);
const V_r26cvl=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r26cvl(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26cvl=v=>v.p/v.q;
const RS_r26cvl=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* run-up: metres of wave height to metres of run-up on a smooth slope, ξH = tan α √(H L₀) */
const RU_r26cvl=[];
[[Q(1,2),'1 in 2'],[Q(1,3),'1 in 3'],[Q(1,4),'1 in 4']].forEach(([t,s])=>[25,36,48,49,50,64,72,75,81,98,100,108,128,144].forEach(L=>RU_r26cvl.push({t,s,L})));
const RR_r26cvl=(x,c)=>{ const r=RS_r26cvl(qm(x,Q(c.L))); return r?qm(c.t,r):null; };
const RW_r26cvl=(x,c)=>{ const R=RR_r26cvl(x,c); if(!R) return []; return V_r26cvl(R,[[qd(R,x),'ξ itself is given, not ξ times the height'],[qm(c.t,Q(c.L)),'the root of the steepness is not taken'],[qm(c.t,x),'the slope is multiplied by the height, with no ξ'],[qd(R,Q(2)),'the half for a rough face is taken on a smooth one']]); };
T('26·cvl.runup','26·cvl','metres','metres','the run-up technique',
  (q,c)=>{ if(F_r26cvl(q.v)>12) return null; const m=pk(RU_r26cvl.filter(m=>{ const R=RR_r26cvl(q.v,m); return R&&OKS_r26cvl(R)&&F_r26cvl(R)<=30&&RW_r26cvl(q.v,m).length===3; })); return m?{c:m}:null; },
  p=>'that is the height of waves whose deep-water length is '+p.c.L+' m, breaking on a smooth sloping face of slope '+p.c.s+'; ξ is the slope over the root of the steepness H/L₀, and the run-up is about ξH: find the run-up in metres',
  (p,x)=>RR_r26cvl(x,p.c),
  (p,x)=>RW_r26cvl(x,p.c));
/* stone-weight: tonnes of stone for one design wave to tonnes for a wave k times as tall, as H³ */
const SK_r26cvl=[Q(2),Q(3,2),Q(1,2),Q(4,3)];
const SW_r26cvl=(x,k)=>V_r26cvl(qm(x,qpw3_r26cvl(k)),[[qm(x,k),'the mass is taken to grow in step with the height'],[qm(x,qm(k,k)),'the height is squared, not cubed'],[qd(x,qpw3_r26cvl(k)),'the cube is taken the wrong way round']]);
function qpw3_r26cvl(k){ return qm(k,qm(k,k)); }
T('26·cvl.stone','26·cvl','tonnes','tonnes','the stone-weight technique',
  q=>{ if(F_r26cvl(q.v)>50) return null; const k=pk(SK_r26cvl.filter(k=>OKS_r26cvl(qm(q.v,qpw3_r26cvl(k)))&&F_r26cvl(qm(q.v,qpw3_r26cvl(k)))<=100&&SW_r26cvl(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the mass of each stone on the sloping face of a breakwater; the same face built for a design wave '+(qe(p.k,Q(2))?'twice':qe(p.k,Q(1,2))?'half':qe(p.k,Q(3,2))?'one and a half times':'four thirds')+' as tall, the slope, stone and grip number unchanged, needs stones heavier by the height cubed: find their mass in tonnes',
  (p,x)=>qm(x,qpw3_r26cvl(p.k)),
  (p,x)=>SW_r26cvl(x,p.k));
/* outline-speed: metres a second of crest speed to the outline speed, half of it on deep water */
T('26·cvl.group','26·cvl','metres a second','metres a second','the outline-speed technique',
  q=>{ const v=qd(q.v,Q(2)); return F_r26cvl(q.v)<=60&&OKS_r26cvl(v)?{}:null; },
  ()=>'that is the speed of the crests of swell on deep water, and the energy travels with the outline of each group, at dω/dk: find the outline speed in metres a second',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r26cvl(qd(x,Q(2)),[[x,'the shallow-water rule, outline speed equal to crest speed, is used'],[qm(x,Q(2)),'the outline is taken to run twice as fast as the crests'],[qd(x,Q(4)),'the half is taken twice']]));
/* ground-speed: megapascals of shear stiffness to the surface wave speed, 0.95 √(G/ρ) */
const RHO_r26cvl=[1000,1250,1500,1600,1800,2000,2500];
const GS_r26cvl=(x,r)=>RS_r26cvl(qd(qm(x,Q(1000000)),Q(r)));
const GW_r26cvl=(x,r)=>{ const s=GS_r26cvl(x,r); if(!s) return []; return V_r26cvl(qm(s,Q(19,20)),[[s,'the shear wave is given, not the surface wave'],[qm(qm(s,s),Q(19,20)),'the root is not taken'],[qm(s,Q(21,20)),'the surface wave is taken a twentieth faster than the shear wave, not slower']]); };
T('26·cvl.ground','26·cvl','megapascals','metres a second','the ground-speed technique',
  (q,c)=>{ if(F_r26cvl(q.v)>400) return null; const r=pk(RHO_r26cvl.filter(r=>{ const s=GS_r26cvl(q.v,r); return s&&OKS_r26cvl(qm(s,Q(19,20)))&&GW_r26cvl(q.v,r).length===3; })); return r?{r}:null; },
  p=>'that is the stiffness against shear of ground of density '+p.r.toLocaleString('en-US')+' kilograms a cubic metre; a shear wave runs at √(G/ρ) and the surface wave at about 0.95 of that: find the surface wave’s speed in metres a second',
  (p,x)=>qm(GS_r26cvl(x,p.r),Q(19,20)),
  (p,x)=>GW_r26cvl(x,p.r));
/* catch-up: millimetres of still dip to millimetres of dip under a moving load, times 1/√(1 − v²/c²) */
const CU_r26cvl=[[Q(3,5),Q(5,4),Q(25,16),Q(5,2),Q(4,5)],[Q(4,5),Q(5,3),Q(25,9),Q(5),Q(3,5)],[Q(5,13),Q(13,12),Q(169,144),Q(13,8),Q(12,13)],[Q(12,13),Q(13,5),Q(169,25),Q(13),Q(5,13)],[Q(8,17),Q(17,15),Q(289,225),Q(17,9),Q(15,17)]];
const CW_r26cvl=(x,c)=>V_r26cvl(qm(x,c[1]),[[qm(x,c[2]),'the root is not taken'],[qm(x,c[3]),'v/c is not squared'],[qm(x,c[4]),'the dip is multiplied by the root, not divided']]);
T('26·cvl.dip','26·cvl','millimetres','millimetres','the catch-up technique',
  q=>{ if(F_r26cvl(q.v)>100) return null; const c=pk(CU_r26cvl.filter(c=>OKS_r26cvl(qm(q.v,c[1]))&&CW_r26cvl(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the dip of a track on soft ground under a load standing still; the load now moves at '+qs(p.c[0])+' of the speed of the waves the ground carries, and the dip grows by 1/√(1 − v²/c²): find the dip in millimetres',
  (p,x)=>qm(x,p.c[1]),
  (p,x)=>CW_r26cvl(x,p.c));
//@src
S('26·cvl.s_wave','26·cvl','metres','a storm sea',()=>{ const n=pk([1,2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' reads a wave buoy in a storm off '+AT()+': the design height is '+n+' metres.'}; });
S('26·cvl.s_ground','26·cvl','megapascals','soft ground under a railway',()=>{ const n=pk([2,4,5,8,10,16,20]), w=pk(WHO); return {v:Q(n),story:w+' times a shake between two holes near '+AT()+' and finds the ground’s stiffness against shear: '+n+' megapascals.'}; });
