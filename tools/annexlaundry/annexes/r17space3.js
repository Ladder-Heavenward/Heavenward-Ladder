/* 17·space3 How Does a Nozzle Make Thrust? (spacecraft, rung 17). Techniques: thrust, chamber-pressure, narrow-then-wide, expansion,
   matched-exit, height-matching. Numbers only from the page: F = ṁv_e + (p_e − p_a)A_e (300 kg/s at 2,995 m/s, p_e 67.7 kPa,
   A_e 0.851 m²); with γ = 1.2 the throat is at T_c/1.1; F = C_F p_c A_t, C_F about 1.80 in vacuum and 1.64 at sea level;
   dA/A = (M² − 1) dv/v; the exit's width goes as the square root of the expansion ratio. Other flows, speeds, areas, pressures
   and chamber temperatures are cases.
   No link: matched-exit (a log of a pressure ratio with H = 7.5 km, never exact), the exhaust speed from the heat drop (a square root,
   rarely exact), and height-matching (choices of nozzle, not amounts). */
//@nl
const W3_r17space3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* narrow-then-wide: past the speed of sound the area must widen by M² − 1 per cent for each per cent of speed */
nl('17·space3.widen',{cite:'the narrow-then-wide technique',mk:()=>({}),
  say:(p,x,nm)=>'gas in a rocket’s bell is moving at '+nm+' times the speed of sound; along a nozzle the change in area over the area is (M² − 1) times the change in speed over the speed: give how many per cent the passage must widen for the gas to gain one per cent in speed',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(7))?qsub(qm(x,x),Q(1)):null,
  w:x=>W3_r17space3(qsub(qm(x,x),Q(1)),[['the one is not taken off the square',qm(x,x)],['the speed ratio is not squared',qsub(x,Q(1))],['the square is doubled instead of taken',qsub(qm(x,Q(2)),Q(1))],['the one is added, not taken off',qa(qm(x,x),Q(1))]]),
  ln:(x,p,r)=>qs(x)+'² − 1 = '+r});
/* expansion: the exit's width over the throat's is the square root of the expansion ratio */
nl('17·space3.width',{cite:'the expansion technique',mk:()=>({}),
  say:(p,x,nm)=>'a bell has an expansion ratio of '+nm+', its exit’s area over its throat’s; both are round: give how many times as wide as the throat the exit is',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?Q(s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W3_r17space3(Q(s),[['the width is taken to grow as the area',n],['the ratio is halved, not square-rooted',n%2===0?n/2:null],['the width is taken as the square of the ratio’s root times two, the area of a circle mixed up',2*s],['the root is taken twice',Math.round(Math.sqrt(s))*Math.round(Math.sqrt(s))===s&&s>1?Math.round(Math.sqrt(s)):null]]); },
  ln:(x,p,r)=>'width ratio = √'+qs(x)+' = '+r});
sd('17·space3.ratios','17·space3','speed ratios and expansion ratios',()=>pick([2,3,Q(3,2),Q(5,2),Q(5,4),4,16,64,100,144,36]));
//@st
const OK_r17space3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)||v.p/v.q>99999) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  let n=BigInt(v.p); const d=BigInt(v.q); for(let i=0;i<=4;i++){ if(n%d===BigInt(0)){ let t=n/d; while(t>BigInt(0)&&t%T===BigInt(0)) t/=T; return t<BigInt(10000); } n*=T; } return false; };
const V_r17space3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17space3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r17space3=(r,u,c)=>OK_r17space3(r,u)&&V_r17space3(r,u,c).length===3;
/* thrust: metres a second of exhaust speed to the momentum part of the thrust, ṁv_e */
T('17·space3.mom','17·space3','metres a second','kilonewtons','the thrust technique',
  q=>{ const m=pk([300,200,250,400,150].filter(m=>qf(q.v)>=500&&qf(q.v)<=5000&&C_r17space3(qm(q.v,Q(m,1000)),'kilonewtons',[[qm(q.v,Q(m,2000)),''],[qd(q.v,Q(m)),''],[qm(q.v,Q(m,100)),''],[qm(q.v,Q(m+9,1000)),'']]))); return m?{m}:null; },
  p=>'that is the speed of the exhaust leaving a rocket’s nozzle, carrying out '+p.m+' kg of gas a second: find the momentum it carries out each second, the momentum part of the thrust, in kilonewtons',
  (p,x)=>qm(x,Q(p.m,1000)),
  (p,x)=>V_r17space3(qm(x,Q(p.m,1000)),'kilonewtons',[[qm(x,Q(p.m,2000)),'a half is put in, as in a moving body’s energy'],[qd(x,Q(p.m)),'the speed is divided by the flow, not multiplied'],[qm(x,Q(p.m,100)),'newtons are turned to kilonewtons by 100, not 1,000']]));
/* thrust: kilopascals at the exit to the pressure part of the thrust, (p_e − p_a)A_e */
T('17·space3.press','17·space3','kilopascals','kilonewtons','the thrust technique',
  (q,c)=>{ if(qf(q.v)>400) return null; const C=pk([[0,Q(17,20)],[0,Q(1)],[0,Q(2)],[20,Q(1)],[20,Q(1,2)],[50,Q(2)],[0,Q(1,2)],[30,Q(3,2)]].filter(([a,A])=>qf(q.v)>a+5&&C_r17space3(qm(qa(q.v,Q(-a)),A),'kilonewtons',[[qm(q.v,A),''],[qm(qa(q.v,Q(a)),A),''],[qd(qa(q.v,Q(-a)),A),''],[qa(q.v,Q(-a)),''],[qm(qa(q.v,Q(-101)),A),'']]))); return C?{a:C[0],A:C[1]}:null; },
  p=>'that is the pressure of the gas across a nozzle’s exit of '+qs(p.A)+(qe(p.A,Q(1))?' square metre':' square metres')+', '+(p.a?'where the thin air outside presses at '+p.a+' kPa':'in the vacuum of space')+'; the air’s pressure all round cancels except over the exit: find the pressure part of the thrust, in kilonewtons',
  (p,x)=>qm(qa(x,Q(-p.a)),p.A),
  (p,x)=>V_r17space3(qm(qa(x,Q(-p.a)),p.A),'kilonewtons',[[qm(x,p.A),'the air outside is left out'],[qm(qa(x,Q(p.a)),p.A),'the air’s pressure is added, not taken off'],[qd(qa(x,Q(-p.a)),p.A),'the pressure is divided by the area, not multiplied'],[qa(x,Q(-p.a)),'the exit’s area is left out'],[qm(qa(x,Q(-101)),p.A),'sea level’s air is taken, not the air where the engine is']]));
/* chamber-pressure: megapascals in the chamber to thrust, C_F p_c A_t */
T('17·space3.chamber','17·space3','megapascals','kilonewtons','the chamber-pressure technique',
  (q,c)=>{ if(qf(q.v)>40) return null; const C=pk([[Q(9,5),'vacuum',Q(1,20)],[Q(41,25),'sea level',Q(1,20)],[Q(9,5),'vacuum',Q(1,25)],[Q(41,25),'sea level',Q(1,25)],[Q(9,5),'vacuum',Q(1,10)],[Q(41,25),'sea level',Q(1,10)]].filter(([f,w,A])=>C_r17space3(qm(qm(q.v,Q(1000)),qm(f,A)),'kilonewtons',[[qm(qm(q.v,Q(1000)),A),''],[qd(qm(qm(q.v,Q(1000)),A),f),''],[qm(q.v,qm(f,A)),''],[qm(qm(q.v,Q(1000)),qm(w==='vacuum'?Q(41,25):Q(9,5),A)),'']]))); return C?{f:C[0],w:C[1],A:C[2]}:null; },
  p=>'that is the pressure in a rocket engine’s chamber; its throat’s area is '+qs(p.A)+' of a square metre, and its nozzle figure, the thrust over the chamber pressure times the throat, is '+(p.w==='vacuum'?'1.80':'1.64')+(p.w==='vacuum'?' in vacuum':' at sea level')+': find its thrust, in kilonewtons',
  (p,x)=>qm(qm(x,Q(1000)),qm(p.f,p.A)),
  (p,x)=>V_r17space3(qm(qm(x,Q(1000)),qm(p.f,p.A)),'kilonewtons',[[qm(qm(x,Q(1000)),p.A),'the nozzle figure is left out, as if the throat alone gave the thrust'],[qd(qm(qm(x,Q(1000)),p.A),p.f),'the nozzle figure is divided, not multiplied'],[qm(qm(x,Q(1000)),qm(p.w==='vacuum'?Q(41,25):Q(9,5),p.A)),'the figure for '+(p.w==='vacuum'?'sea level':'vacuum')+' is used'],[qm(x,qm(p.f,p.A)),'megapascals are taken as kilopascals']]));
/* chamber-pressure: kelvin in the chamber to kelvin at the throat, where M = 1: T_c over the ram-rise factor, 1.1 for rocket gas (γ 1.2), 1.2 for air (γ 1.4) */
T('17·space3.throat','17·space3','kelvin','kelvin','the chamber-pressure technique',
  q=>{ if(!(qf(q.v)>=250&&qf(q.v)<=4000)) return null; const C=pk([[Q(10,11),'hot rocket gas, with γ near 1.2, whose ram-rise factor 1 + 0.1M² is 1.1 there',Q(9,10)],[Q(5,6),'air, with γ 1.4, as in a cold test run, whose ram-rise factor 1 + 0.2M² is 1.2 there',Q(4,5)]].filter(([k,s,b])=>qf(q.v)>=(qe(k,Q(5,6))?250:1000)&&C_r17space3(qm(q.v,k),'kelvin',[[qd(q.v,k),''],[q.v,''],[qm(q.v,qe(k,Q(5,6))?Q(10,11):Q(5,6)),''],[qm(q.v,b),''],[qm(q.v,qe(k,Q(5,6))?Q(5,7):Q(5,6)),'']]))); return C?{k:C[0],s:C[1],b:C[2]}:null; },
  p=>'that is the temperature of the gas held still in a nozzle’s chamber; the gas is '+p.s+', and it reaches the speed of sound at the throat: find its temperature at the throat, in kelvin',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17space3(qm(x,p.k),'kelvin',[[qd(x,p.k),'the factor is multiplied, as if the gas warmed on speeding up'],[x,'the gas is taken to be as hot at the throat as in the chamber, where it stood still'],[qm(x,qe(p.k,Q(5,6))?Q(10,11):Q(5,6)),qe(p.k,Q(5,6))?'rocket gas’s factor of 1.1 is used for air':'air’s factor of 1.2 is used for rocket gas'],[qm(x,p.b),'the '+(qe(p.k,Q(5,6))?'0.2':'0.1')+' is taken off as a share, not divided out'],[qm(x,qe(p.k,Q(5,6))?Q(5,7):Q(5,6)),qe(p.k,Q(5,6))?'γ itself, 1.4, is used as the factor':'γ itself, 1.2, is used as the factor']]));
//@src
S('17·space3.s_exit','17·space3','kilopascals','a nozzle’s exit on a test stand',()=>{ const n=pk([40,50,60,70,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the gas pressure at a nozzle’s exit on a test stand at '+AT()+': '+n+' kPa.'}; });
S('17·space3.s_chamber','17·space3','megapascals','a rocket chamber',()=>{ const n=pk([10,20,30,12,15]), w=pk(WHO); return {v:Q(n),story:w+' reads a rocket engine’s chamber pressure at '+AT()+': '+n+' MPa.'}; });
S('17·space3.s_jet','17·space3','metres a second','an exhaust speed on a test stand',()=>{ const n=pk([2500,2900,3000,3200,3400]), w=pk(WHO); return {v:Q(n),story:w+' works out an engine’s exhaust speed from a test firing at '+AT()+': '+n.toLocaleString('en-US')+' m/s.'}; });
S('17·space3.s_flame','17·space3','kelvin','a rocket flame',()=>{ const n=pk([3300,3520,3410,3080,2970]), w=pk(WHO); return {v:Q(n),story:w+' works out the temperature of the gas in a rocket chamber at '+AT()+': '+n.toLocaleString('en-US')+' K.'}; });
