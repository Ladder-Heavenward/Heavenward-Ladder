/* 17·aero6 How Does a Helicopter Hover? (aircraft, rung 17). Techniques: disc-loading, hover-power, ground-cushion, ring-settling,
   self-turning, stored-spin. Numbers only from the page: disc loading = weight ÷ disc area (10,000 N over 78 m², about 128 N/m²);
   through-speed = √(disc loading ÷ 2ρ), air at 1.2 kg/m³; hover power = weight × through-speed ÷ hover share (0.7), and it grows
   as the weight to the power three halves; push near the ground ÷ far = 1/(1 − (R/4z)²); ring settling starts near ¼ of the
   through-speed and ends near 1.5 times it; with the engine out the sink is at least the power needed (0.6 of hover) over the
   weight; blades store a third of ½mv_t², and slowing to a share s of rotor speed spends 1 − s² of it (0.85: 0.28).
   Other weights, areas, speeds and shares are cases.
   No link: the hover ceiling, 2H ln(P_eng/P₀), is not exact for the page's ratio (130 over 104) or any power ratio a helicopter has. */
//@nl
const W3_r17aero6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r17aero6=n=>{ if(!(n>0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const QR_r17aero6=x=>{ if(!x||!(x.p>0)) return null; const a=RT_r17aero6(x.p), b=RT_r17aero6(x.q); return a&&b?Q(a,b):null; };
/* hover-power: the hover power grows as the weight to the power three halves */
nl('17·aero6.three',{cite:'the hover-power technique',mk:()=>({}),
  say:(p,x,nm)=>'a hovering helicopter is loaded to '+nm+' times its weight, with the same rotor in the same air; the hover power grows as the weight to the power three halves: give how many times the power it needs',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))) return null; const r=QR_r17aero6(x); return r?qm(x,r):null; },
  w:x=>{ const r=QR_r17aero6(x); return W3_r17aero6(r?qm(x,r):null,[['the power is taken to grow in step with the weight',x],['the power is taken to grow as the weight squared',qm(x,x)],['the power is taken to grow as the square root of the weight',r],['the power is taken to grow as the weight cubed',qm(x,qm(x,x))]]); },
  ln:(x,p,r)=>qs(x)+' × '+(x.q===1?'√'+qs(x):'√('+qs(x)+')')+' = '+qs(x)+' × '+qs(QR_r17aero6(x))+' = '+r});
sd('17·aero6.loads','17·aero6','weight factors',()=>pick([4,9,Q(9,4),Q(4,9),Q(25,16),Q(16,9),Q(1,4)]));
//@st
const OK_r17aero6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17aero6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17aero6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sq_r17aero6=n=>{ if(!(n>0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const root_r17aero6=x=>{ if(!x||!(x.p>0)) return null; const a=sq_r17aero6(x.p), b=sq_r17aero6(x.q); return a&&b?Q(a,b):null; };
const sub_r17aero6=(a,b)=>qa(a,qn(b));
SING['newtons a square metre of disc']='newton a square metre of disc';
/* disc-loading: a helicopter's weight to its disc loading, the weight over the area its rotor sweeps */
T('17·aero6.load','17·aero6','newtons','newtons a square metre of disc','the disc-loading technique',
  q=>{ const L=[50,80,100,40,120,60,25,160,150,200,125].filter(A=>OK_r17aero6(qd(q.v,Q(A)),'newtons a square metre of disc')&&qf(qd(q.v,Q(A)))>=20&&qf(qd(q.v,Q(A)))<=1200), G=L.filter(A=>root_r17aero6(qm(qd(q.v,Q(A)),Q(5,12)))), A=pk(G.length&&Math.random()<0.8?G:L); return A?{A}:null; },
  p=>'that is the weight a hovering rotor holds up, and its disc sweeps '+p.A+' square metres; the disc loading is the weight over the disc’s area: find it, in newtons a square metre',
  (p,x)=>qd(x,Q(p.A)),
  (p,x)=>V_r17aero6(qd(x,Q(p.A)),'newtons a square metre of disc',[[qm(x,Q(p.A)),'the weight is multiplied by the area'],[qd(x,Q(2*p.A)),'the area is doubled, as if both faces of the disc pushed'],[qd(x,Q(p.A*p.A)),'the area is divided out twice'],[qd(Q(p.A),x),'the area is divided by the weight']]));
/* disc-loading: disc loading to through-speed, the square root of the loading over twice the air's density (1.2 kg a cubic metre) */
T('17·aero6.through','17·aero6','newtons a square metre of disc','metres a second','the disc-loading technique',
  (q,c)=>{ const w=root_r17aero6(qm(q.v,Q(5,12))); return w&&OK_r17aero6(w,'metres a second')?{}:null; },
  ()=>'that is a rotor’s disc loading in a hover, in air of density 1.2 kilograms a cubic metre; its push is twice the density times the area times the through-speed squared, so the through-speed is the square root of the disc loading over twice the density: find the through-speed, in metres a second',
  (p,x)=>root_r17aero6(qm(x,Q(5,12))),
  (p,x)=>V_r17aero6(root_r17aero6(qm(x,Q(5,12))),'metres a second',[[qm(x,Q(5,12)),'the square root is not taken'],[qm(x,Q(5,6)),'the root is not taken and the 2 is left out'],[qm(x,Q(12,5)),'the loading is multiplied by twice the density'],[qd(root_r17aero6(qm(x,Q(5,12))),Q(2)),'the 2 is taken outside the root']]));
/* hover-power: through-speed to the power a rotor takes, weight times through-speed over the hover share */
T('17·aero6.hover','17·aero6','metres a second','kilowatts','the hover-power technique',
  q=>{ const C=pk([[14,Q(7,10)],[21,Q(7,10)],[12,Q(3,4)],[16,Q(4,5)],[24,Q(4,5)],[10,Q(1,2)]].filter(([W,e])=>qf(q.v)<=25&&OK_r17aero6(qd(qm(q.v,Q(W)),e),'kilowatts'))); return C?{W:C[0],e:C[1]}:null; },
  p=>'that is the through-speed of a rotor holding up '+p.W+' kN in a hover; ideally it spends its push times its through-speed, and its hover share, the ideal power over the power it really takes, is '+qs(p.e)+': find the power it takes, in kilowatts',
  (p,x)=>qd(qm(x,Q(p.W)),p.e),
  (p,x)=>V_r17aero6(qd(qm(x,Q(p.W)),p.e),'kilowatts',[[qm(x,Q(p.W)),'the hover share is left out'],[qm(qm(x,Q(p.W)),p.e),'the hover share multiplies'],[qd(qm(x,Q(p.W,2)),p.e),'half is taken, as for the power left in a jet'],[qd(qm(x,Q(p.W*1000)),p.e),'the kilonewtons are counted as newtons for a power in kilowatts']]));
/* ground-cushion: the push at a height of a fraction of the radius, 1/(1 − (R/4z)²) times the push far from the ground */
T('17·aero6.cushion','17·aero6','newtons','newtons','the ground-cushion technique',
  q=>{ const C=pk([[Q(1,2),'half a radius'],[Q(1),'one radius'],[Q(3,4),'three quarters of a radius']].filter(([z])=>{ const g=qm(Q(1,4),qd(Q(1),z)); const k=qd(Q(1),sub_r17aero6(Q(1),qm(g,g))); return qf(q.v)<=60000&&OK_r17aero6(qm(q.v,k),'newtons'); })); if(!C) return null; const g=qm(Q(1,4),qd(Q(1),C[0])); return {z:C[0],s:C[1],g}; },
  p=>'that is the weight a rotor can hold up in a hover far from the ground; the same power near a flat field holds up the push far away over one less the square of the radius over four times the height, and the rotor is '+p.s+' above the field: find the weight it can hold there, in newtons',
  (p,x)=>qd(x,sub_r17aero6(Q(1),qm(p.g,p.g))),
  (p,x)=>V_r17aero6(qd(x,sub_r17aero6(Q(1),qm(p.g,p.g))),'newtons',[[qm(x,sub_r17aero6(Q(1),qm(p.g,p.g))),'the gain divides the push, as if the ground took lift away'],[qd(x,sub_r17aero6(Q(1),p.g)),'the radius over four times the height is not squared'],[qm(x,qa(Q(1),qm(p.g,p.g))),'the square is added to one, not taken from it'],[qd(x,sub_r17aero6(Q(1),qm(qm(p.g,p.g),Q(16)))),'the 4 is left out of the bottom']]));
/* ring-settling: the through-speed to the sink speed where ring settling roughly starts (a quarter) or ends (1.5 times) */
T('17·aero6.ring','17·aero6','metres a second','metres a second','the ring-settling technique',
  q=>{ const C=pk([[Q(1,4),'roughly starts'],[Q(3,2),'roughly ends, the air rising cleanly beyond it']].filter(([k])=>qf(q.v)<=30&&OK_r17aero6(qm(q.v,k),'metres a second'))); return C?{k:C[0],s:C[1]}:null; },
  p=>'that is a rotor’s through-speed in a hover; sinking nearly straight down, it starts to re-breathe its own downwash near a quarter of that speed, and the ring '+(qe(p.k,Q(1,4))?'is near its worst at the through-speed itself and ends near 1.5 times it':'is near its worst at the through-speed itself')+': find the sink speed where ring settling '+p.s+', in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17aero6(qm(x,p.k),'metres a second',qe(p.k,Q(1,4))?[[qm(x,Q(4)),'the quarter is taken as four times'],[x,'the worst point, at the through-speed, is taken as the start'],[qm(x,Q(3,2)),'the end of the band is taken as its start'],[qm(x,Q(1,2)),'half the through-speed is taken']]:[[x,'the worst point, at the through-speed, is taken as the end'],[qm(x,Q(2)),'twice the through-speed, where the flow is surely clean, is taken'],[qm(x,Q(1,4)),'the start of the band is taken as its end'],[qm(x,Q(2,3)),'the 1.5 divides']]));
/* self-turning: the hover power to the least sink with the engine out, 0.6 of it over the weight */
T('17·aero6.sink','17·aero6','kilowatts','metres a second','the self-turning technique',
  q=>{ const W=pk([10,12,8,20,6,15].filter(W=>qf(q.v)<=600&&OK_r17aero6(qm(q.v,Q(3,5*W)),'metres a second'))); return W?{W}:null; },
  p=>'that is the power a helicopter weighing '+p.W+' kN needs to hover; with the engine stopped, its falling weight must pay the rotor’s power, which at the forward speed needing least is about 0.6 of the hover power: find the least sink speed, in metres a second',
  (p,x)=>qm(x,Q(3,5*p.W)),
  (p,x)=>V_r17aero6(qm(x,Q(3,5*p.W)),'metres a second',[[qd(x,Q(p.W)),'the hover power is used, not 0.6 of it'],[qm(x,Q(5,3*p.W)),'the hover power is divided by 0.6'],[qm(x,Q(3*p.W,5)),'the weight multiplies the power'],[qm(x,Q(3,10*p.W)),'half the hover power is taken, not 0.6 of it']]));
/* stored-spin: blade mass to the spin stored, a third of ½mv_t² */
T('17·aero6.store','17·aero6','kilograms','kilojoules','the stored-spin technique',
  q=>{ const v=pk([120,150,180,210,240].filter(v=>qf(q.v)<=200&&OK_r17aero6(qm(q.v,Q(v*v,6000)),'kilojoules'))); return v?{v}:null; },
  p=>'that is the mass of a rotor’s blades, spread evenly out to tips that move at '+p.v+' m/s; the inner slices move slower, and adding them up gives a third of ½mv² for the tips: find the spin stored, in kilojoules',
  (p,x)=>qm(x,Q(p.v*p.v,6000)),
  (p,x)=>V_r17aero6(qm(x,Q(p.v*p.v,6000)),'kilojoules',[[qm(x,Q(p.v*p.v,2000)),'the third is left out, as if all the mass sat at the tips'],[qm(x,Q(p.v*p.v,3000)),'the half is left out'],[qm(x,Q(p.v*p.v,6)),'the joules are not changed to kilojoules'],[qm(x,Q(p.v*p.v,4000)),'a half is taken for the slices, not a third']]));
/* stored-spin: the spin stored to the share spent slowing the rotor to a share s of its speed, 1 − s² */
T('17·aero6.spend','17·aero6','kilojoules','kilojoules','the stored-spin technique',
  q=>{ const C=pk([[Q(9,10),'90'],[Q(4,5),'80'],[Q(17,20),'85']].filter(([s])=>qf(q.v)<=2000&&OK_r17aero6(qm(q.v,sub_r17aero6(Q(1),qm(s,s))),'kilojoules'))); return C?{s:C[0],t:C[1]}:null; },
  p=>'that is the spin stored in a rotor’s blades; the stored spin goes as the speed squared, and the blades may be slowed only to '+p.t+'% of rotor speed before they stall: find the spin spent in the last pull, in kilojoules',
  (p,x)=>qm(x,sub_r17aero6(Q(1),qm(p.s,p.s))),
  (p,x)=>V_r17aero6(qm(x,sub_r17aero6(Q(1),qm(p.s,p.s))),'kilojoules',[[qm(x,sub_r17aero6(Q(1),p.s)),'the speed share is not squared'],[qm(x,qm(p.s,p.s)),'what is kept is given, not what is spent'],[x,'all the stored spin is taken as spent'],[qm(x,qm(sub_r17aero6(Q(1),p.s),sub_r17aero6(Q(1),p.s))),'the lost share of speed is squared']]));
//@src
S('17·aero6.s_heli','17·aero6','newtons','a light helicopter’s weight',()=>{ const n=pk([10000,12000,8000,6000,9600,15000,13500,4800]), w=pk(WHO); return {v:Q(n),story:w+' weighs a loaded light helicopter at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('17·aero6.s_blades','17·aero6','kilograms','a set of rotor blades',()=>{ const n=pk([60,48,72,90,120,30]), w=pk(WHO); return {v:Q(n),story:w+' weighs a helicopter’s set of rotor blades at '+AT()+': '+n+' kilograms.'}; });
