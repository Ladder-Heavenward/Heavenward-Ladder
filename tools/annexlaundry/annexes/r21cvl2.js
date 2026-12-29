/* 21·cvl2 How Is a Well Drilled and Cased? (civil engineering, rung 21). Techniques: hook, turning-point, free-length, balance, wall,
   cement, ray. Numbers only from the page: steel of 7,850 kg a cubic metre, the mud share 1 less mud over steel; collars of 1500 N a metre;
   turning point = bit weight ÷ collars' weight in mud a metre; free length = E A × rise ÷ extra pull, E = 200 GPa, A = 3.4 × 10⁻³ m²
   (200 kN and 0.6 m give 2040 m); balance length = pressure × area ÷ weight in the fluid a metre; burst rating 2σt/D; cement = ring area ×
   height with a fifth added, ÷ the yield a sack; ray index (reading − clean) ÷ (shale − clean), clean 20 and shale 120.
   Mud densities are cases chosen so the mud share is exact (1570 gives 4/5); pipe areas, weights in fluid, ring areas, wall sizes and
   yields are cases, so g and π never enter.
   No link: the burst and crush loads with depth carry g = 9.81 in every line, so give no short exact case. */
//@nl
const W_r21cvl2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* ray: a layer's ray index, (reading − clean sand) ÷ (shale − clean sand) */
nl('21·cvl2.ray',{cite:'the ray technique',mk:()=>pick([{c:20,s:120},{c:30,s:130},{c:20,s:100},{c:20,s:80},{c:10,s:70},{c:5,s:65}]),
  say:(p,x,nm)=>'a trace of natural rays down a hole reads '+p.c+' units on clean sand and '+p.s+' on shale, and a layer reads '+nm+'; give its ray index, its share of shale by a straight-line scale',
  f:(x,p)=>qpos(x)&&qlt(Q(p.c),x)&&qlt(x,Q(p.s))?qd(qsub(x,Q(p.c)),Q(p.s-p.c)):null,
  w:(x,p)=>W_r21cvl2(qd(qsub(x,Q(p.c)),Q(p.s-p.c)),[['the clean-sand reading is not taken off',qd(x,Q(p.s))],['the clean-sand reading is taken off the top only',qd(qsub(x,Q(p.c)),Q(p.s))],['the share of clean sand is given',qd(qsub(Q(p.s),x),Q(p.s-p.c))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.c+') ÷ ('+p.s+' − '+p.c+') = '+r});
sd('21·cvl2.readings','21·cvl2','ray readings',()=>pick([30,40,45,50,60,70,80,95,110,35,65]));
//@st
const PR_r21cvl2=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21cvl2={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21cvl2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21cvl2){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21cvl2[b]) continue; const [lo,hi]=BS_r21cvl2[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21cvl2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21cvl2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* hook: kilonewtons of string weight in air to kilonewtons on the hook, times the mud share 1 − ρ_mud/ρ_steel */
T('21·cvl2.hook','21·cvl2','kilonewtons','kilonewtons','the hook technique',
  (q,c)=>{ if(qf(q.v)<10||qf(q.v)>10000) return null; const C=pk([['1,570',Q(1,5)],['1,962.5',Q(1,4)],['1,177.5',Q(3,20)]].filter(([m,r])=>OK_r21cvl2(qm(q.v,qa(Q(1),qn(r))),'kilonewtons'))); return C?{m:C[0],r:C[1]}:null; },
  p=>'that is the weight in air of a steel drill string, steel of 7,850 kg a cubic metre, hanging full of mud of '+p.m+' kg a cubic metre and in it; the mud share is 1 less the mud’s density over the steel’s: find the pull on the hook in kilonewtons, leaving out the blocks',
  (p,x)=>qm(x,qa(Q(1),qn(p.r))),
  (p,x)=>V_r21cvl2(qm(x,qa(Q(1),qn(p.r))),'kilonewtons',[[x,'the weight in air is taken, as if the mud lifted nothing'],[qm(x,p.r),'the mud’s lift is given, not what is left'],[qm(x,qa(Q(1),p.r)),'the lift is added to the weight']]));
/* turning-point: kilonewtons on the bit to metres above the bit, bit weight ÷ collars' weight in mud a metre (share 4/5) */
T('21·cvl2.turn','21·cvl2','kilonewtons','metres','the turning-point technique',
  q=>{ if(qf(q.v)<10||qf(q.v)>400) return null; const w=pk([1000,1500,2000].filter(w=>OK_r21cvl2(qd(q.v,Q(4*w,5000)),'metres')&&qf(q.v)/(0.8*w/1000)<=300)); return w?{w}:null; },
  p=>'that is the weight a drill string sets on its bit through collars weighing '+p.w.toLocaleString('en-US')+' N a metre in air, in mud of 1,570 kg a cubic metre against steel of 7,850, so a share of 4/5 of their weight is left in the mud; the string is neither pulled nor pushed at the bit weight over the collars’ weight in mud a metre: find that height above the bit in metres',
  (p,x)=>qd(x,Q(4*p.w,5000)),
  (p,x)=>V_r21cvl2(qd(x,Q(4*p.w,5000)),'metres',[[qd(x,Q(p.w,1000)),'the collars’ weight in air is used'],[qd(x,Q(p.w,5000)),'the mud’s lift is used as the weight'],[qm(x,Q(4*p.w,5000)),'the bit weight is multiplied by the weight a metre']]));
/* free-length: metres of extra rise to metres of free pipe, E A × rise ÷ extra pull (E A = 6.8 × 10⁸ N) */
T('21·cvl2.free','21·cvl2','metres','metres','the free-length technique',
  (q,c)=>{ if(qf(q.v)<0.05||qf(q.v)>3) return null; const F=pk([100,170,200,400].filter(F=>OK_r21cvl2(qm(q.v,Q(680000,F)),'metres')&&qf(q.v)*680000/F<=8000)); return F?{F}:null; },
  p=>'that is how much more the top of a stuck string of steel pipe rises when '+p.F+' kN more than its hanging weight is pulled on it; only the free pipe above the stuck place stretches, steel’s stiffness is 200 GPa and the pipe wall’s area 3,400 mm², and the free length is the stiffness times the area times the rise over the extra pull: find the free length in metres',
  (p,x)=>qm(x,Q(680000,p.F)),
  (p,x)=>{ const r=qm(x,Q(680000,p.F)); return V_r21cvl2(r,'metres',[[qd(r,Q(10)),'the area is read as 340 mm²'],[qd(r,Q(2)),'the stretch is taken to be shared with the stuck pipe below'],[qm(r,Q(2)),'the extra pull is halved, as if shared by two ends'],[qd(Q(p.F,680),x),'the sum is turned upside down']]); });
/* balance: megapascals at the surface to metres of pipe before it hangs, P A ÷ (weight − lift a metre) */
T('21·cvl2.balance','21·cvl2','megapascals','metres','the balance technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>60) return null; const C=pk([[2500,50,25],[3000,70,30],[2000,80,30],[4000,65,40]].filter(([A,w,l])=>OK_r21cvl2(qd(qm(q.v,Q(A)),Q(w-l)),'metres'))); return C?{A:C[0],w:C[1],l:C[2]}:null; },
  p=>'that is the pressure at the top of a live well into which closed, empty pipe is pushed through a seal; the pipe’s outside cross-section is '+p.A.toLocaleString('en-US')+' mm², it weighs '+p.w+' N a metre in air and the well’s fluid lifts it '+p.l+' N a metre; it is pushed out until its weight in the fluid a metre times its length equals the pressure times the area: find that length in metres',
  (p,x)=>qd(qm(x,Q(p.A)),Q(p.w-p.l)),
  (p,x)=>V_r21cvl2(qd(qm(x,Q(p.A)),Q(p.w-p.l)),'metres',[[qd(qm(x,Q(p.A)),Q(p.w)),'the fluid’s lift is left out'],[qd(qm(x,Q(p.A)),Q(p.w+p.l)),'the lift is added to the weight'],[qd(qm(x,Q(p.A)),Q(p.l)),'the weight is left out, only the lift used']]));
/* wall: megapascals of steel strength to megapascals of burst rating, 2σt/D */
T('21·cvl2.burst','21·cvl2','megapascals','megapascals','the wall technique',
  (q,c)=>{ if(qf(q.v)<100||qf(q.v)>1500) return null; const C=pk([[10,250],[12,240],[11,220],[8,200],[15,250]].filter(([t,D])=>OK_r21cvl2(qm(q.v,Q(2*t,D)),'megapascals'))); return C?{t:C[0],D:C[1]}:null; },
  p=>'that is the stress at which the steel of a lining pipe '+p.D+' mm across with walls '+p.t+' mm thick yields; cut along its middle, pressure inside pushes the halves apart over the width and two walls hold them, so the burst rating is twice the stress times the wall over the width: find it in megapascals',
  (p,x)=>qm(x,Q(2*p.t,p.D)),
  (p,x)=>V_r21cvl2(qm(x,Q(2*p.t,p.D)),'megapascals',[[qm(x,Q(p.t,p.D)),'only one wall is counted'],[qm(x,Q(4*p.t,p.D)),'the radius is used for the width'],[qm(x,Q(p.D,2*p.t)),'the width and the wall are swapped']]));
/* cement: metres of ring height to cubic metres of cement, ring area × height × 6/5 */
T('21·cvl2.ring','21·cvl2','metres','cubic metres','the cement technique',
  q=>{ if(qf(q.v)<10||qf(q.v)>3000) return null; const C=pk([[Q(3,100),'0.03'],[Q(1,40),'0.025'],[Q(1,25),'0.04'],[Q(1,20),'0.05']].filter(([A])=>OK_r21cvl2(qm(q.v,qm(A,Q(6,5))),'cubic metres'))); return C?{A:C[0],As:C[1]}:null; },
  p=>'that is the height of the ring between a lining pipe and its hole to be filled with cement; the ring is '+p.As+' square metres across, and a fifth is added for a hole wider than the bit: find the cement in cubic metres',
  (p,x)=>qm(x,qm(p.A,Q(6,5))),
  (p,x)=>V_r21cvl2(qm(x,qm(p.A,Q(6,5))),'cubic metres',[[qm(x,p.A),'the fifth for a widened hole is left out'],[qm(x,qm(p.A,Q(7,5))),'the fifth is added twice'],[qm(x,qm(p.A,Q(4,5))),'a fifth is taken off, not added']]));
/* cement: cubic metres of mix to bags, over the yield a bag */
T('21·cvl2.bags','21·cvl2','cubic metres','bags','the cement technique',
  q=>{ if(qf(q.v)<0.2||qf(q.v)>200) return null; const C=pk([[Q(1,25),'0.04'],[Q(1,20),'0.05'],[Q(1,40),'0.025']].filter(([y])=>{ const b=qd(q.v,y); return b.q===1&&b.p<=9999; })); return C?{y:C[0],ys:C[1]}:null; },
  p=>'that is the cement mix a lining needs, and one bag of cement makes '+p.ys+' cubic metres of mix, its yield: find how many bags it takes',
  (p,x)=>qd(x,p.y),
  (p,x)=>V_r21cvl2(qd(x,p.y),'bags',[[qm(x,p.y),'the volume is multiplied by the yield'],[qm(qd(x,p.y),Q(6,5)),'the fifth for a widened hole is added again'],[qm(qd(x,p.y),Q(5,6)),'the fifth for a widened hole is taken off again']]));
//@src
S('21·cvl2.s_string','21·cvl2','kilonewtons','a drill string’s weight in air',()=>{ const n=pk([400,500,800,1000,1200,1600,2000]), w=pk(WHO); return {v:Q(n),story:w+' adds up the weight in air of a drill string at '+AT()+': '+n.toLocaleString('en-US')+' kilonewtons.'}; });
S('21·cvl2.s_well','21·cvl2','megapascals','a live well’s pressure',()=>{ const n=pk([5,8,10,12,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads the pressure at the top of a live well at '+AT()+': '+n+' megapascals.'}; });
