/* 26·elec4 Why Does a Capacitor Pass What a Coil Blocks? (electrical engineering, rung 26). Techniques: dropper, self-pace, trap,
   tag, line-filter, ballast, complex-bridge, ferro-jump. Numbers only from the page: the capacitor's and the load's voltages add as
   the sides of a right triangle (228.8² + 23.7² ≈ 230²); 2 A of ripple through 0.05 Ω makes 0.2 W; above its corner a coil and
   capacitor cut by 1/(1 − (f/f_c)²), 1/38 at 150 kHz on a 24 kHz corner; a coil of 1.65 H cutting 0.6 A in about 0.001 s kicks
   about 1 000 V; at balance R_x = R₂R₃/R₄ (1 kΩ × 1 kΩ / 20 kΩ = 50 Ω). Other loads, wastes, coils, paces and arms are made-up cases.
   No link: tag and trap paces need 2π and a root of LC; the ferro-jump is read where a line crosses a measured curve, not computed. */
//@nl
const W_r26elec4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* line-filter: at k times the corner the coil and capacitor cut the noise by |1 − k²| = k² − 1 */
nl('26·elec4.cut',{cite:'the line-filter technique',mk:()=>({}),
  say:(p,x,nm)=>'a mains filter’s coil and capacitor pass a share 1/(1 − ω²LC) of the noise, and the noise is at '+nm+' times the filter’s corner; give how many times smaller the noise comes out',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=31?Q(k*k-1):null; },
  w:x=>{ const k=wh(x); return W_r26elec4(Q(k*k-1),[['the far-above shortcut, the square alone, is used this near the corner',k*k],['the pace over the corner is not squared',k],['the 1 is added, not taken away',k*k+1]]); },
  ln:(x,p,r)=>qs(x)+'² − 1 = '+r});
sd('26·elec4.paces','26·elec4','paces as multiples of a filter’s corner',()=>pick([2,3,4,5,6,8,10]));
//@st
const SI_r26elec4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26elec4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec4(v);
const V_r26elec4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26elec4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r26elec4=(a,b)=>qa(a,qn(b));
/* dropper: the supply voltage to the dropping capacitor's voltage, the other side of a right triangle with the load's */
T('26·elec4.drop','26·elec4','volts','volts','the dropper technique',
  (q,c)=>{ const t=pk([[3,4,5],[4,3,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]].filter(([a,b,z])=>qf(q.v)<=1000&&OK_r26elec4(qm(q.v,Q(b,z)))&&OK_r26elec4(qm(q.v,Q(a,z))))); return t?{b:t[1],z:t[2],R:qm(q.v,Q(t[0],t[2]))}:null; },
  p=>'that is the swinging supply across a dropping capacitor in a row with a small load; the load takes '+qs(p.R)+' volts, in step with the current, and the capacitor’s voltage runs a quarter turn from the load’s: find the capacitor’s voltage in volts',
  (p,x)=>qm(x,Q(p.b,p.z)),
  (p,x)=>V_r26elec4(qm(x,Q(p.b,p.z)),[[SUB_r26elec4(x,p.R),'the two voltages are taken to add as plain numbers'],[p.R,'the load’s voltage is given'],[qm(x,Q(p.b*p.b,p.z*p.z)),'the root is not taken']]));
/* self-pace: the ripple current through a capacitor's waste to the heat made, I²R */
T('26·elec4.ripple','26·elec4','amps','watts','the self-pace technique',
  (q,c)=>{ const R=pk([Q(1,20),Q(1,10),Q(1,50),Q(1,5)].filter(R=>qf(q.v)<=40&&OK_r26elec4(qm(qm(q.v,q.v),R)))); return R?{R}:null; },
  p=>'that is the ripple current, as a steady stand-in, through a smoothing capacitor whose waste is '+qs(p.R)+' ohms in a row with it: find the heat made inside it, in watts',
  (p,x)=>qm(qm(x,x),p.R),
  (p,x)=>V_r26elec4(qm(qm(x,x),p.R),[[qm(x,p.R),'the current is not squared'],[qd(qm(x,x),p.R),'the square is divided by the waste'],[qm(qm(x,x),qd(p.R,Q(2))),'two capacitors side by side are taken, halving the waste']]));
/* ballast: the lamp current cut by the starter to the coil's kick, L times the rate of fall */
T('26·elec4.kick','26·elec4','amps','volts','the ballast technique',
  q=>{ const o=pk([[Q(1),1],[Q(3,2),1],[Q(2),1],[Q(2),2],[Q(1,2),1]].filter(([L,t])=>qf(q.v)<=20&&OK_r26elec4(qm(q.v,qm(L,Q(1000,t)))))); return o?{L:o[0],t:o[1]}:null; },
  p=>'that is the current through a tube lamp’s coil of '+qs(p.L)+(qe(p.L,Q(1))?' henry':' henries')+' when the starter opens and cuts it to nothing in about '+(p.t===1?'one thousandth':'two thousandths')+' of a second; the coil answers the cut with L times the rate of fall: find the size of the kick in volts',
  (p,x)=>qm(x,qm(p.L,Q(1000,p.t))),
  (p,x)=>V_r26elec4(qm(x,qm(p.L,Q(1000,p.t))),[[qm(x,p.L),'the time is left out'],[qm(x,qd(Q(1000,p.t),p.L)),'the current’s fall is divided by the coil'],[qm(x,qm(p.L,Q(p.t,1000))),'the current is multiplied by the time, not divided']]));
/* complex-bridge: R₄ in kilohms to the coil's waste R_x = R₂R₃/R₄ in ohms */
T('26·elec4.bridge','26·elec4','kilohms','ohms','the complex-bridge technique',
  (q,c)=>{ const o=pk([[1,1],[1,2],[2,2],[2,5]].filter(([a,b])=>qf(q.v)>=1&&qf(q.v)<=200&&OK_r26elec4(qd(Q(a*b*1000),q.v)))); return o?{a:o[0],b:o[1]}:null; },
  p=>'that is R₄, set side by side with the capacitor in the fourth arm of a bridge balanced on an unmarked coil; the arm beside the coil is '+p.a+' kΩ and the arm across from it '+p.b+' kΩ, and the floor parts of Z_x Z₄ = Z₂Z₃ give R_x = R₂R₃/R₄: find the coil’s waste R_x in ohms',
  (p,x)=>qd(Q(p.a*p.b*1000),x),
  (p,x)=>V_r26elec4(qd(Q(p.a*p.b*1000),x),[[qm(x,Q(1000,p.a*p.b)),'R₄ is put on top'],[qd(Q(p.a*p.b),x),'the answer is left in kilohms'],[qd(Q((p.a+p.b)*1000),x),'R₂ and R₃ are added, not multiplied']]));
//@src
S('26·elec4.s_ripple','26·elec4','amps','a ripple current',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' measures the ripple through a supply’s smoothing capacitor at '+AT()+': '+n+' amp'+(n===1?'':'s')+' as a steady stand-in.'}; });
S('26·elec4.s_arm','26·elec4','kilohms','a bridge’s fourth arm',()=>{ const n=pk([10,20,25,40,50]), w=pk(WHO); return {v:Q(n),story:w+' balances a bridge on an unmarked coil at '+AT()+' with its fourth-arm resistor at '+n+' kΩ.'}; });
