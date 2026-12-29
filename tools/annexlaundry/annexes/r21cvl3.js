/* 21·cvl3 How Do You Keep a Well Under Control? (civil engineering, rung 21). Techniques: balance, schedule, limit, bottle, fall,
   acid, plug, lifting. Numbers only from the page: drill-pipe gauge 3 MPa on a column of mud; pump start 3 + 4 = 7 MPa falling in a
   straight line to the bit; 9 litres a metre, 20 litres a stroke (1350 strokes); a test at 9 MPa below the lining, the limit being what
   the rock bears less today's column; bottles of 40 L filled at 70 bar, squeezed to 210, used down to 84 (20 L each); 120 L to close,
   half as much again in reserve, so 9 bottles; output kept the same share each year; split = pore + 0.4 × (weight − pore);
   CaCO₃ + 2HCl, limestone 100 grams a mole; plug curve 3, 8, 12, 17 °C, seabed 4 °C, 3 degrees margin; lifting speed as the fourth
   root of the surface pull over the root of the gas's density. Other pressures, bottles, shares and grip numbers are made-up cases.
   No link: balancing-mud density and the limit as a density carry g = 9.81 and never come out exact; the total until a lower rate
   is the drop over the fall rate D = ln(100/70), a logarithm that is not exact; the plug rule's 1297 and 32 give no exact shares;
   the lifting speed itself needs fourth roots of measured numbers. */
//@nl
const W3_r21cvl3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21cvl3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* schedule: the pipe's litres over the litres a stroke give the strokes until the new mud reaches the bit */
const L_r21cvl3=x=>{ const n=wh(x); return n&&n>0?[20,25,10,12,8,6,5,4].find(L=>n%L===0&&n/L>=2&&n/L<=999)||null:null; };
nl('21·cvl3.strokes',{cite:'the schedule technique',mk:()=>({}),
  say:(p,x,nm)=>'the drill pipe of a shut well holds '+nm+' litres in all, and the pump moves '+(L_r21cvl3(x)||20)+' litres a stroke; give the strokes until the balancing mud reaches the bit',
  f:x=>{ const L=L_r21cvl3(x); return L?Q(x.p/L):null; },
  w:x=>{ const L=L_r21cvl3(x); return W3_r21cvl3(qd(x,Q(L)),[['each litre is taken as a stroke',x],['the trip back up the ring is counted too',qd(x,Q(L/2))],['the litres are multiplied by the stroke, not divided',qm(x,Q(L))],['one stroke too few is counted, the first left out',qsub(qd(x,Q(L)),Q(1))]]); },
  ln:(x,p,r)=>'strokes = '+qs(x)+' ÷ '+L_r21cvl3(x)+' = '+r});
/* schedule: the pump pressure falls in a straight line in strokes from the start to the end pressure at the bit */
nl('21·cvl3.sched',{cite:'the schedule technique',mk:()=>({e:pick([3,4,5]),j:pick([Q(1,2),Q(1,4),Q(3,4),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'a pump schedule starts at '+nm+' MPa and falls in a straight line, in strokes, to '+p.e+' MPa when the balancing mud reaches the bit; give the pump pressure, in MPa, '+qs(p.j)+' of the way to the bit',
  f:(x,p)=>qpos(x)&&qlt(Q(p.e),x)?ok_r21cvl3(qsub(x,qm(qsub(x,Q(p.e)),p.j))):null,
  w:(x,p)=>W3_r21cvl3(qsub(x,qm(qsub(x,Q(p.e)),p.j)),[['the start pressure is held all the way down',x],['the line is taken to fall to nothing at the bit',qm(x,qsub(Q(1),p.j))],['the share is counted from the bit’s end',qa(Q(p.e),qm(qsub(x,Q(p.e)),p.j))],['the end pressure is taken at once',Q(p.e)]]),
  ln:(x,p,r)=>qs(x)+' − ('+qs(x)+' − '+p.e+') × '+qs(p.j)+' = '+r});
/* bottle: the fluid to close every valve, with half as much again in reserve, over one bottle's usable fluid, rounded up */
nl('21·cvl3.bottles',{cite:'the bottle technique',mk:()=>({u:pick([10,15,20,30])}),
  say:(p,x,nm)=>'the valves of a well need '+nm+' litres of fluid to close, and half as much again is kept in reserve; each bottle gives '+p.u+' litres of usable fluid; give how many bottles are needed',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=2000?Q(Math.ceil(3*n/(2*p.u))):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(3*n/(2*p.u)); return W3_r21cvl3(Q(r),[['the reserve is left out',Math.ceil(n/p.u)],['the count is rounded down, leaving the valves short',Math.floor(3*n/(2*p.u))],['the reserve is taken as the whole amount again',Math.ceil(2*n/p.u)],['the bottle’s whole volume, not its usable fluid, is counted, taken as twice it',Math.ceil(3*n/(4*p.u))]]); },
  ln:(x,p,r)=>qs(x)+' × 3/2 ÷ '+p.u+' = '+qs(qd(qm(x,Q(3,2)),Q(p.u)))+', rounded up: '+r});
/* fall: an output that halves every T years reaches a share 1/2ᵏ of its start after T × log₂ 2ᵏ = kT years */
nl('21·cvl3.fall',{cite:'the fall technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a gas well losing the same share each year has an output that halves every '+nm+' years; give the years until its output is 1/'+Math.pow(2,p.k)+' of its start',
  f:(x,p)=>qpos(x)?ok_r21cvl3(qm(x,Q(p.k))):null,
  w:(x,p)=>W3_r21cvl3(qm(x,Q(p.k)),[['the share’s bottom number is taken as the number of halvings',qm(x,Q(Math.pow(2,p.k)))],['the start is counted as the first halving',qm(x,Q(p.k-1))],['the halvings are counted, not the years',Q(p.k)],['the years are halved, not multiplied',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>'t = '+qs(x)+' × log₂ '+Math.pow(2,p.k)+' = '+qs(x)+' × '+p.k+' = '+r});
/* fall: a steady share kept each year makes the output an exponential, x · sⁿ */
nl('21·cvl3.keep',{cite:'the fall technique',mk:()=>pick([{s:Q(1,2),n:2},{s:Q(1,2),n:3},{s:Q(2,3),n:2},{s:Q(3,4),n:2},{s:Q(4,5),n:2},{s:Q(1,2),n:1}]),
  say:(p,x,nm)=>'a gas well gives '+nm+' thousand cubic metres a day, and each year it keeps '+qs(p.s)+' of the year before; give its output after '+p.n+' year'+(p.n===1?'':'s')+', in thousand cubic metres a day',
  f:(x,p)=>qpos(x)?ok_r21cvl3(qm(x,qpow(p.s,p.n))):null,
  w:(x,p)=>W3_r21cvl3(qm(x,qpow(p.s,p.n)),[['the same amount, not the same share, is taken to go each year',qsub(x,qm(qm(x,qsub(Q(1),p.s)),Q(p.n)))],['only one year’s share is applied',qm(x,p.s)],['the share lost is used in place of the share kept',qm(x,qpow(qsub(Q(1),p.s),p.n))],['the share is multiplied by the years, not raised to them',qm(x,qm(p.s,Q(p.n)))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.s)+')'+(p.n===1?'':p.n===2?'²':'³')+' = '+r});
sd('21·cvl3.counts','21·cvl3','litres, years and pressures for a well',()=>pick([pick([60,120,180,240,300,400,500]),pick([1,2,3,4,6]),pick([6,7,8,9,10,12]),pick([40,60,80,100,120])]));
//@st
const OK_r21cvl3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r21cvl3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21cvl3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r21cvl3=(a,b)=>qa(a,qn(b)), gt_r21cvl3=(a,b)=>a.p*b.q>b.p*a.q;
/* balance: the drill-pipe column plus the shut-in pipe pressure is the rock's pressure at the bottom */
T('21·cvl3.rock','21·cvl3','megapascals','megapascals','the balance technique',
  (q,c)=>{ const s=pk([2,3,4,5,6].filter(s=>gt_r21cvl3(q.v,Q(s+1))&&qf(q.v)<=200&&OK_r21cvl3(qa(q.v,Q(s)),'megapascals'))); return s?{s}:null; },
  p=>'that is the push of the mud column in the drill pipe at the bottom of a shut well, straight down; with the pumps stopped the drill-pipe gauge settles at '+p.s+' MPa, and the rock’s pressure at the bottom is the column plus that gauge: find the rock’s pressure in megapascals',
  (p,x)=>qa(x,Q(p.s)),
  (p,x)=>V_r21cvl3(qa(x,Q(p.s)),'megapascals',[[sub_r21cvl3(x,Q(p.s)),'the gauge is taken off the column, not added'],[x,'the gauge is left out, as if the column alone met the rock'],[qa(x,Q(2*p.s)),'the gauge is counted twice, once for the pipe and once for the ring'],[Q(p.s),'the gauge alone is taken as the rock’s pressure']]),{par:1});
/* limit: what the rock below the lining bore, less today's mud column to that depth, is the surface limit */
T('21·cvl3.limit','21·cvl3','megapascals','megapascals','the limit technique',
  (q,c)=>{ const k=pk([5,8,10,12,15,18,20].filter(k=>gt_r21cvl3(q.v,Q(k+1))&&qf(q.v)<=60&&OK_r21cvl3(sub_r21cvl3(q.v,Q(k)),'megapascals'))); return k?{k}:null; },
  p=>'that is the pressure the rock just below the last lining bore when it began to take mud in the test; today’s mud column down to that depth pushes '+p.k+' MPa, and the shut well may show at the top only what the rock bears less that column: find the surface limit in megapascals',
  (p,x)=>sub_r21cvl3(x,Q(p.k)),
  (p,x)=>V_r21cvl3(sub_r21cvl3(x,Q(p.k)),'megapascals',[[qa(x,Q(p.k)),'the column is added, not taken off'],[x,'the column is left out, as if the top bore all of it'],[Q(p.k),'the column itself is read as the limit']]),{par:1});
/* bottle: a bottle of volume V filled with gas at P₀ gives V P₀ (1/P_least − 1/P_full) of fluid */
T('21·cvl3.bottle','21·cvl3','litres','litres','the bottle technique',
  q=>{ const c=pk([[70,210,84],[60,240,120],[80,240,120],[100,300,150],[50,200,100],[90,270,135]].filter(([a,b,m])=>qf(q.v)<=400&&OK_r21cvl3(qm(q.v,Q(a*(b-m),b*m)),'litres'))); return c?{a:c[0],b:c[1],m:c[2],k:Q(c[0]*(c[1]-c[2]),c[1]*c[2])}:null; },
  p=>'that is the volume of a bottle for a well’s valves, first filled with gas alone at '+p.a+' bar, then pumped with fluid until the gas is squeezed to '+p.b+' bar; the valves need at least '+p.m+' bar, and by the gas law the bottle gives its volume × '+p.a+' × (1/'+p.m+' − 1/'+p.b+'): find the usable fluid in litres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21cvl3(qm(x,p.k),'litres',[[x,'the bottle is taken to give its whole volume'],[qm(x,Q(p.a,p.b)),'the gas’s volume at full charge is given, not the fluid'],[qm(x,Q(p.a,p.m)),'the gas’s volume at the least pressure is given'],[qm(x,Q(p.b-p.a,p.b)),'all the fluid pumped in is counted, though the gas keeps some of it back']]));
/* acid: the splitting pressure is the pore pressure plus the sideways share of the weight above less the pore pressure */
T('21·cvl3.split','21·cvl3','megapascals','megapascals','the acid technique',
  (q,c)=>{ const o=[]; [20,25,30].forEach(a=>[Q(2,5),Q(1,2),Q(1,3)].forEach(k=>{ if(gt_r21cvl3(q.v,Q(a+5))&&qf(q.v)<=120&&OK_r21cvl3(qa(Q(a),qm(k,sub_r21cvl3(q.v,Q(a)))),'megapascals')) o.push([a,k]); })); const z=pk(o); return z?{a:z[0],k:z[1]}:null; },
  p=>'that is the pressure of the rock’s weight above at the depth of a well’s limestone; the water in its pores is at '+p.a+' MPa, and the rock passes sideways a share '+qs(p.k)+' of the weight above less the pore pressure: find the pressure that would split the rock, in megapascals',
  (p,x)=>qa(Q(p.a),qm(p.k,sub_r21cvl3(x,Q(p.a)))),
  (p,x)=>V_r21cvl3(qa(Q(p.a),qm(p.k,sub_r21cvl3(x,Q(p.a)))),'megapascals',[[qm(p.k,x),'the pore pressure is left out'],[qa(Q(p.a),qm(p.k,x)),'the pore pressure is not taken from the weight above'],[x,'the weight above is taken as the splitting pressure'],[qm(p.k,sub_r21cvl3(x,Q(p.a))),'the pore pressure is not added back']]));
/* acid: two moles of hydrochloric acid take one of limestone, 100 grams a mole */
T('21·cvl3.dissolve','21·cvl3','moles','grams','the acid technique',
  q=>qf(q.v)<=1000&&OK_r21cvl3(qm(q.v,Q(50)),'grams')?{}:null,
  ()=>'those are moles of hydrochloric acid soaking into limestone round a well; CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, so two moles of acid take one of rock, and a mole of limestone is 100 grams: find the grams of limestone the acid dissolves',
  (p,x)=>qm(x,Q(50)),
  (p,x)=>V_r21cvl3(qm(x,Q(50)),'grams',[[qm(x,Q(100)),'the two to one of the reaction is forgotten'],[qm(x,Q(200)),'the two to one is turned over'],[qm(x,Q(73,2)),'the acid’s own 36.5 grams a mole is used']]));
/* plug: the drop needed is the plug curve's temperature less the line's coldest, with a margin */
T('21·cvl3.plug','21·cvl3','degrees','degrees','the plug technique',
  (q,c)=>{ const k=pk([2,4,6].filter(k=>gt_r21cvl3(q.v,Q(k))&&qf(q.v)<=40&&nice(qa(sub_r21cvl3(q.v,Q(k)),Q(3))))); return k?{k}:null; },
  p=>'that is the highest temperature at which the ice-like solid can form in a gas line at its pressure, read from the line’s plug curve; the line’s coldest water is at '+p.k+' °C, and the curve must be lowered past that with 3 degrees to spare: find the drop needed, in degrees',
  (p,x)=>qa(sub_r21cvl3(x,Q(p.k)),Q(3)),
  (p,x)=>V_r21cvl3(qa(sub_r21cvl3(x,Q(p.k)),Q(3)),'degrees',[[sub_r21cvl3(x,Q(p.k)),'the margin is left out'],[qa(x,Q(3)),'the line’s coldest point is ignored'],[sub_r21cvl3(x,Q(p.k+3)),'the margin is taken off, not added'],[qa(x,Q(p.k+3)),'the coldest temperature is added, not taken off']]));
/* lifting: the lifting speed goes as the fourth root of the surface pull over the root of the gas's density */
T('21·cvl3.lift','21·cvl3','metres a second','metres a second','the lifting technique',
  (q,c)=>{ const C=pk([['the gas in it is 4 times as dense',Q(1,2),[[Q(1,4),'the speed is taken to fall as the gas’s density itself'],[Q(2),'a denser gas is taken to need faster gas'],[Q(1),'the gas’s density is taken to cancel out']]],
      ['the gas in it is a quarter as dense',Q(2),[[Q(4),'the speed is taken to grow as one over the density itself'],[Q(1,2),'a lighter gas is taken to need slower gas'],[Q(1),'the gas’s density is taken to cancel out']]],
      ['foam cuts the water’s surface pull to one sixteenth',Q(1,2),[[Q(1,16),'the speed is taken to go as the surface pull itself'],[Q(1,4),'the square root is taken where the fourth root belongs'],[Q(2),'a weaker pull is taken to need faster gas']]],
      ['foam cuts the water’s surface pull to one eighty-first',Q(1,3),[[Q(1,9),'the square root is taken where the fourth root belongs'],[Q(1,81),'the speed is taken to go as the surface pull itself'],[Q(3),'a weaker pull is taken to need faster gas']]]]
      .filter(C=>qf(q.v)<=40&&OK_r21cvl3(qm(q.v,C[1]),'metres a second'))); return C?{s:C[0],k:C[1],w:C[2]}:null; },
  p=>'that is the least gas speed that carries the largest surviving water drop up a well; the lifting speed goes as the fourth root of g, the surface pull and the density difference, over the square root of the gas’s density, and now '+p.s+', all else the same: find the new lifting speed in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21cvl3(qm(x,p.k),'metres a second',p.w.map(([k,why])=>[qm(x,k),why])));
//@src
S('21·cvl3.s_column','21·cvl3','megapascals','the mud column in a shut well',()=>{ const n=pk([20,24,25,30,32,35,40]), w=pk(WHO); return {v:Q(n),story:w+' works out the push of the mud column in the drill pipe of a shut well at '+AT()+': '+n+' megapascals at the bottom.'}; });
S('21·cvl3.s_bottle','21·cvl3','litres','a bottle for a valve stack',()=>{ const n=pk([20,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' checks a gas bottle that pushes a well’s valves shut, at '+AT()+': it holds '+n+' litres.'}; });
