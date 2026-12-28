/* 17·bio17 How Do Heart and Lungs Move Oxygen? (animals, rung 17). Techniques: first-second, travelling-air, sac-oxygen, transfer,
   two-colour, flow-bookkeeping, leaky-store. Numbers only from the page: 4.0 of 5.0 litres in the first second, a share of 0.8; a breath of
   500 mL, carbon dioxide 40 mmHg at the end of a breath and 28 in the mixed bag, 150 mL travelling; 21 percent oxygen, 47 mmHg of water
   vapour, a swap ratio of 0.8 (sea 100, hut 45, breathing hard 58); stages in a row add their inverses; relative absorbances red 0.1 and
   0.8, infrared 0.3 and 0.2, so the dip ratio R gives S = (8 − 2R)/(7 + R) (0.5 gives 0.93); 70 beats a minute of 70 mL, 4.9 litres a
   minute; a swing of 120 over 80, mean a third of the way up, 93; a leaky store falling by equal factors in equal times. Other lungfuls,
   breaths, pressures, transfer numbers, stroke volumes and the bench store's halving time are made-up cases.
   Not linked by its own rate: the emptying time scale 1/ln 5 and the transfer number's ln 1.6 never come out exact, so the first-second
   and transfer links use the share and the inverses only. */
//@nl
const W_r17bio17=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* transfer: two stages in a row, the wall and the blood, add their inverses */
nl('17·bio17.transfer',{cite:'the transfer technique',mk:()=>({b:pick([40,60,30,120,24,80,20])}),
  say:(p,x,nm)=>'a lung’s wall has a transfer number of '+nm+' mL a minute for each mmHg, and the blood beyond it '+p.b+'; the gas crosses both in a row: give the transfer number of the whole lung',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qd(qm(x,Q(p.b)),qa(x,Q(p.b))):null,
  w:(x,p)=>W_r17bio17(qd(qm(x,Q(p.b)),qa(x,Q(p.b))),[['the two transfer numbers are added, not their inverses',qa(x,Q(p.b))],['the two are averaged',qd(qa(x,Q(p.b)),Q(2))],['the smaller stage is taken as the whole',qlt(x,Q(p.b))?x:Q(p.b)],['the inverses are added and not turned back',qd(qa(x,Q(p.b)),qm(x,Q(p.b)))]]),
  ln:(x,p,r)=>'1/D = 1/'+qs(x)+' + 1/'+p.b+', so D = '+qs(x)+' × '+p.b+' ÷ ('+qs(x)+' + '+p.b+') = '+r});
/* two-colour: the dip ratio R to the oxygen-rich share, (0.8 − 0.7S)/(0.2 + 0.1S) = R */
nl('17·bio17.colour',{cite:'the two-colour technique',mk:()=>({}),
  say:(p,x,nm)=>'a finger light reads a dip ratio, red’s pulse dip over infrared’s, of '+nm+'; with relative absorbances red 0.1 for oxygen-rich and 0.8 for oxygen-poor blood, infrared 0.3 and 0.2, give the oxygen-rich share',
  f:x=>qpos(x)&&qlt(x,Q(4))?qd(qsub(Q(8),qm(Q(2),x)),qa(Q(7),x)):null,
  w:x=>{ const S=qd(qsub(Q(8),qm(Q(2),x)),qa(Q(7),x)); return W_r17bio17(S,[['the oxygen-poor share is given',qsub(Q(1),S)],['the infrared’s 0.1 S is left out of the bottom',qd(qsub(Q(8),qm(Q(2),x)),Q(7))],['the dip ratio is read as the share',x],['red alone is used, 0.8 − 0.7S taken as the ratio',qlt(x,Q(4,5))?qd(qsub(Q(4,5),x),Q(7,10)):null]]); },
  ln:(x,p,r)=>'(0.8 − 0.7S) = '+qs(x)+'(0.2 + 0.1S), so S = (8 − 2 × '+qs(x)+') ÷ (7 + '+qs(x)+') = '+r});
sd('17·bio17.counts','17·bio17','transfer numbers and dip ratios',()=>pick([pick([40,60,30,24,120]),pick([Q(1,2),Q(1),Q(2),Q(5,4),Q(3),Q(1,3)])]));
//@st
const F_r17bio17=a=>a.p/a.q;
const SI_r17bio17=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17bio17=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17bio17(v);
const V_r17bio17=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17bio17(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r17bio17=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const M_r17bio17=(a,b)=>qa(a,qm(b,Q(-1))), L_r17bio17=(a,b)=>a.p*b.q<b.p*a.q, qsub0_r17bio17=n=>Q(Math.pow(2,n)-1,Math.pow(2,n));
const T0_r17bio17=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17bio17(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* first-second: the litres blown out in the first second to their share of the lungful, in percent */
T('17·bio17.first','17·bio17','litres','percent','the first-second technique',
  (q,c)=>{ if(!OK_r17bio17(q.v)||F_r17bio17(q.v)>7) return null; const V=pk([Q(4),Q(9,2),Q(5),Q(11,2),Q(6),Q(5,2),Q(3),Q(7),Q(8),Q(13,2),Q(15,2)].filter(V=>L_r17bio17(q.v,V)&&OK_r17bio17(qd(qm(q.v,Q(100)),V)))); return V?{V}:null; },
  p=>'that is the air blown out in the first second after the deepest breath, from a lungful of '+D_r17bio17(p.V)+' litres in all: find the first-second share, in percent',
  (p,x)=>qd(qm(x,Q(100)),p.V),
  (p,x)=>V_r17bio17(qd(qm(x,Q(100)),p.V),[[qd(qm(M_r17bio17(p.V,x),Q(100)),p.V),'the share left in the lungs is given'],[qd(qm(p.V,Q(100)),x),'the share is turned over'],[qm(x,Q(20)),'an ordinary lungful of 5 litres is used, not this one'],[qd(qm(x,Q(100)),qa(p.V,x)),'the first second is counted twice in the lungful']]));
/* travelling-air: a breath to the part that only fills the pipes, (end-breath CO₂ − mixed CO₂)/end-breath CO₂ of it */
T('17·bio17.dead','17·bio17','millilitres','millilitres','the travelling-air technique',
  (q,c)=>{ if(!OK_r17bio17(q.v)||F_r17bio17(q.v)<100||F_r17bio17(q.v)>2000) return null; const m=pk([28,30,32,36,34,24,20].filter(m=>OK_r17bio17(qd(qm(q.v,Q(40-m)),Q(40))))); return m?{m}:null; },
  p=>'that is one quiet breath; carbon dioxide is at 40 mmHg in the air at the very end of a breath out, which is sac air, and at '+p.m+' mmHg in all the breath out mixed in a bag, and only sac air carries it: find the travelling air, the part that only fills the pipes, in millilitres',
  (p,x)=>qd(qm(x,Q(40-p.m)),Q(40)),
  (p,x)=>V_r17bio17(qd(qm(x,Q(40-p.m)),Q(40)),[[qd(qm(x,Q(p.m)),Q(40)),'the sac part is given, not the travelling part'],[qd(qm(x,Q(40-p.m)),Q(p.m)),'the gap is divided by the mixed level, not the sac level'],[x,'all the breath is taken to reach the sacs, and is counted whole'],[qd(qm(x,Q(40-p.m)),Q(100)),'the gap is taken as a percentage']]));
/* sac-oxygen: the wetted breathed air's pressure to the oxygen pressure in the air sacs, 0.21 of it less CO₂ over 0.8 */
T('17·bio17.sac','17·bio17','millimetres of mercury','millimetres of mercury','the sac-oxygen technique',
  (q,c)=>{ if(!OK_r17bio17(q.v)||F_r17bio17(q.v)<300||F_r17bio17(q.v)>800) return null; const m=pk([40,36,32,30,24,28].filter(m=>{ const r=M_r17bio17(qm(q.v,Q(21,100)),Q(5*m,4)); return OK_r17bio17(r)&&F_r17bio17(r)>=20; })); return m?{m}:null; },
  p=>'that is the pressure of breathed air once warmed and wetted in the lungs, the 47 mmHg of water vapour already taken off; the air is 21 percent oxygen, the carbon dioxide in the air sacs is at '+p.m+' mmHg, and the swap ratio is 0.8: find the oxygen pressure in the air sacs',
  (p,x)=>M_r17bio17(qm(x,Q(21,100)),Q(5*p.m,4)),
  (p,x)=>V_r17bio17(M_r17bio17(qm(x,Q(21,100)),Q(5*p.m,4)),[[qm(x,Q(21,100)),'the oxygen taken by the blood is not taken off'],[M_r17bio17(qm(x,Q(21,100)),Q(p.m)),'the swap ratio is left out'],[M_r17bio17(qm(x,Q(21,100)),Q(4*p.m,5)),'the carbon dioxide is multiplied by the swap ratio, not divided'],[M_r17bio17(qm(M_r17bio17(x,Q(47)),Q(21,100)),Q(5*p.m,4)),'the water vapour is taken off a second time']]));
/* flow-bookkeeping: a stroke volume to the flow, beats a minute times the stroke, in litres a minute */
T('17·bio17.flow','17·bio17','millilitres','litres a minute','the flow-bookkeeping technique',
  (q,c)=>{ if(!OK_r17bio17(q.v)||F_r17bio17(q.v)<20||F_r17bio17(q.v)>200) return null; const b=pk([60,70,72,75,80,90,50].filter(b=>OK_r17bio17(qd(qm(q.v,Q(b)),Q(1000))))); return b?{b}:null; },
  p=>'that is the blood a heart pushes out with each beat, and it beats '+p.b+' times a minute: find the flow, in litres a minute',
  (p,x)=>qd(qm(x,Q(p.b)),Q(1000)),
  (p,x)=>V_r17bio17(qd(qm(x,Q(p.b)),Q(1000)),[[qd(qm(x,Q(p.b)),Q(100)),'the millilitres are turned into litres by a hundred'],[qd(qm(x,Q(p.b*60)),Q(1000)),'the beats a minute are taken as beats a second'],[qm(x,Q(p.b)),'the millilitres are not turned into litres'],[qd(qa(x,Q(p.b)),Q(1000)),'the beats are added to the stroke']]));
/* flow-bookkeeping: the bottom of the pressure swing to the mean, a third of the way up, the time average */
T('17·bio17.mean','17·bio17','millimetres of mercury','millimetres of mercury','the flow-bookkeeping technique',
  (q,c)=>{ if(!OK_r17bio17(q.v)||F_r17bio17(q.v)<30||F_r17bio17(q.v)>200) return null; const s=pk([30,36,39,45,60,40,42].filter(s=>OK_r17bio17(qa(q.v,Q(s,3))))); return s?{s}:null; },
  p=>'that is the bottom of an artery’s pressure swing, which climbs '+p.s+' mmHg above it with each beat; the pressure stays near the bottom for most of each beat, so the mean, its time average, sits a third of the way up: find the mean pressure, in mmHg',
  (p,x)=>qa(x,Q(p.s,3)),
  (p,x)=>V_r17bio17(qa(x,Q(p.s,3)),[[qa(x,Q(p.s,2)),'the midpoint of the swing is taken'],[qa(x,Q(2*p.s,3)),'the mean is put two thirds of the way up'],[Q(p.s,3),'the bottom of the swing is left off'],[qa(x,Q(p.s)),'the top of the swing is taken']]));
/* flow-bookkeeping: a flow to the pressure across the vessels, flow times their hold-up */
T('17·bio17.press','17·bio17','litres a minute','millimetres of mercury','the flow-bookkeeping technique',
  (q,c)=>{ if(!OK_r17bio17(q.v)||F_r17bio17(q.v)>60) return null; const R=pk([15,16,18,19,20,24,12,10,25,30].filter(R=>{ const v=qm(q.v,Q(R)); return OK_r17bio17(v)&&F_r17bio17(v)>=20&&F_r17bio17(v)<=300; })); return R?{R}:null; },
  p=>'that is the blood flowing through the body’s vessels each minute, and their hold-up, the pressure across them over the flow through them, is '+p.R+' mmHg for each litre a minute: find the pressure across the vessels, in mmHg',
  (p,x)=>qm(x,Q(p.R)),
  (p,x)=>V_r17bio17(qm(x,Q(p.R)),[[qd(x,Q(p.R)),'the flow is divided by the hold-up'],[qd(Q(p.R),x),'the hold-up is divided by the flow'],[qd(qm(x,Q(p.R)),Q(60)),'the minute is turned into seconds'],[qa(x,Q(p.R)),'the hold-up is added to the flow']]));
/* leaky-store: a store's starting pressure to the seconds it takes to fall to 1/2ⁿ of it, equal factors in equal times */
T('17·bio17.leak','17·bio17','millimetres of mercury','seconds','the leaky-store technique',
  (q,c)=>{ if(!OK_r17bio17(q.v)||F_r17bio17(q.v)>400) return null; const m=pk([[1,2],[1,3],[2,2],[2,3],[3,2],[1,4],[4,2]].filter(([h,n])=>{ const e=qd(q.v,Q(Math.pow(2,n))); return e.p*10%e.q===0&&F_r17bio17(e)>=1; })); return m?{h:m[0],n:m[1],e:qd(q.v,Q(Math.pow(2,m[1])))}:null; },
  p=>'that is the starting pressure in a stretchy store on a bench rig, draining through a fixed narrow tube so that its pressure halves every '+(p.h===1?'second':p.h+' seconds')+': find how long it takes to fall to '+D_r17bio17(p.e)+' mmHg, in seconds',
  (p,x)=>Q(p.h*p.n),
  (p,x)=>V_r17bio17(Q(p.h*p.n),[[Q(p.h*Math.pow(2,p.n)),'the fall factor is used, not its log'],[qm(Q(2*p.h),qsub0_r17bio17(p.n)),'the pressure is taken to fall in a straight line at its first rate'],[Q(p.h),'one halving is taken'],[Q(p.h*(p.n+1)),'one halving too many is counted']]));
}
//@src
S('17·bio17.s_blow','17·bio17','litres','a hard breath out',()=>{ const n=pk([4,5,6,7,8,9]), w=pk(WHO); return {v:Q(n,2),story:w+' blows the deepest breath as hard as possible into a meter at '+AT()+': '+String(n/2)+' litres come out in the first second.'}; });
S('17·bio17.s_cuff','17·bio17','millimetres of mercury','the bottom of a pressure swing',()=>{ const n=pk([60,70,75,80,85,90]), w=pk(WHO); return {v:Q(n),story:w+' reads an arm cuff at '+AT()+': the pressure swings down to '+n+' mmHg between beats.'}; });
S('17·bio17.s_hut','17·bio17','millimetres of mercury','breathed air at a mountain hut',()=>{ const n=pk([450,500,550,600,650]), w=pk(WHO); return {v:Q(n),story:w+' works out at a mountain hut near '+AT()+' that the breathed air, warmed and wetted in the lungs, stands at '+n+' mmHg once its water vapour is taken off.'}; });
S('17·bio17.s_breath','17·bio17','millilitres','a quiet breath',()=>{ const n=pk([400,450,500,600,700]), w=pk(WHO); return {v:Q(n),story:w+' breathes quietly into a meter at '+AT()+': '+n+' millilitres a breath.'}; });
