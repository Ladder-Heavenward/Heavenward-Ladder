/* 17·auto How Do You Choose a Car's Gears and Boost? (road vehicles, rung 17). Techniques: even-step, how-many, top-gear, boost,
   charge-density, drive-choice. Numbers only from the page: band 6000 down to 4000 turns a minute, step at most 1.5; spread 3.5 ÷ 0.70
   = 5, steps the log of the spread over the log of the band (5 gears); rim 1.95 m round, 61 m/s, final gear 4.57; gauge 0.8 bar over
   an outside 1.0 bar; 298 K to 374 K, gain r × T₁/T₂; cooler 0.75 of the gap to 298 K; a flinging wheel's boost as speed squared.
   Other steps, rims, outside pressures and temperatures are cases.
   No link: the squeeze's warming r^0.286 is not exact at any ratio the page uses. */
//@nl
const W_r17auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* how-many: the fewest evenly stepped gears, one more than the steps n with band to the n at least the spread */
const N_r17auto=(x,b)=>{ let n=0; while(Math.pow(b[0],n)*x.q<x.p*Math.pow(b[1],n)&&n<40) n++; return n; };
nl('17·auto.gears',{cite:'the how-many technique',mk:()=>pick([{b:[2,1]},{b:[3,2]},{b:[3,2]},{b:[4,3]}]),
  say:(p,x,nm)=>'a gearbox’s spread, first gear’s ratio over top gear’s, is '+nm+', and the engine’s strong band runs from its top speed down to '+(p.b[1]===1?'half':p.b[1]===2?'two thirds':'three quarters')+' of it; give the fewest evenly stepped gears that keep the engine in its band',
  f:(x,p)=>qpos(x)&&x.q<=10&&qlt(Q(1),x)&&qlt(x,Q(200))?Q(N_r17auto(x,p.b)+1):null,
  w:(x,p)=>{ const n=N_r17auto(x,p.b), sb=Q(p.b[0],p.b[1]); return W_r17auto(Q(n+1),[['the spread is divided by the band, not its log by the band’s log',Math.ceil(qf(qd(x,sb))-1e-9)],['the steps are given, not the gears',n],['the steps are rounded down, so the last one leaves the band',n],['one gear too many is counted',n+2],['the first gear is not counted with the steps',n-1]]); },
  ln:(x,p,r)=>{ const n=N_r17auto(x,p.b), b=p.b[1]===1?'2':p.b[0]+'/'+p.b[1]; return 'steps n ≥ ln('+qs(x)+') ÷ ln('+b+'), so n = '+n+' ('+b+'^'+n+' ≥ '+qs(x)+'); gears = '+n+' + 1 = '+r; }});
/* charge-density: the gain in density is the squeeze ratio times the old temperature over the new */
nl('17·auto.gain',{cite:'the charge-density technique',mk:()=>pick([{a:300,b:375},{a:300,b:360},{a:280,b:350},{a:300,b:400},{a:290,b:348}]),
  say:(p,x,nm)=>'a compressor squeezes air by a ratio of '+nm+' and warms it from '+p.a+' K to '+p.b+' K; the air an engine swallows goes as pressure over temperature: give the gain in the charge’s density',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(5))?qm(x,Q(p.a,p.b)):null,
  w:(x,p)=>W_r17auto(qm(x,Q(p.a,p.b)),[['the gain is taken as the squeeze ratio, the warming forgotten',x],['the temperatures are turned over',qm(x,Q(p.b,p.a))],['the squeeze ratio is left out',Q(p.a,p.b)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.a+'/'+p.b+' = '+r});
/* drive-choice: a flinging wheel's boost goes as the square of its speed, and its speed follows the engine's */
nl('17·auto.fling',{cite:'the drive-choice technique',mk:()=>({k:pick([Q(1,2),Q(2),Q(3,2),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'a flinging-wheel squeezer belted to the crank gives '+nm+' kilopascals of boost; its boost goes as the square of its rim speed, and that follows the engine speed: give the boost at '+qs(p.k)+' times the engine speed, in kilopascals',
  f:(x,p)=>qpos(x)?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>W_r17auto(qm(x,qm(p.k,p.k)),[['the boost is taken to follow the speed itself',qm(x,p.k)],['the square is divided, not multiplied',qd(x,qm(p.k,p.k))],['the speed is cubed',qm(x,qm(p.k,qm(p.k,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.k)+')² = '+r});
sd('17·auto.counts','17·auto','gear spreads, squeeze ratios and boosts',()=>pick([pick([3,4,5,6,8,9]),pick([Q(9,5),Q(3,2),Q(8,5),2]),pick([40,60,80,100])]));
//@st
const OK_r17auto=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
SING['bars']=SING['bars']||'bar';
const V_r17auto=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17auto(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17auto=(q,cs,F,W)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>OK_r17auto(F(p,q.v))&&W(p,q.v).length>=2); return ok.length?pk(ok):null; };
/* even-step: the engine speed at an upshift made at the top of the band to the speed it lands at, over the step */
const F_r17auto_shift=(p,x)=>qd(x,p.s),
  W_r17auto_shift=(p,x)=>V_r17auto(F_r17auto_shift(p,x),[[qm(x,p.s),'the step is taken the wrong way, as on a downshift'],[qd(x,qm(p.s,p.s)),'two steps are taken for one shift'],[qsub_r17auto(x,qd(x,p.s)),'the drop is given, not the speed landed at']]);
const qsub_r17auto=(a,b)=>qa(a,qn(b));
T('17·auto.shift','17·auto','turns a minute','turns a minute','the even-step technique',
  q=>qf(q.v)>=600&&qf(q.v)<=20000?P_r17auto(q,[Q(3,2),Q(4,3),Q(5,4),Q(6,5)].map(s=>({s})),F_r17auto_shift,W_r17auto_shift):null,
  p=>'that is the engine speed at which a driver shifts up, at the top of the engine’s strong band; the gears are evenly stepped, each the one before divided by '+qs(p.s)+', and the car’s speed hardly changes in the shift: find the engine speed it lands at, in turns a minute',
  F_r17auto_shift,W_r17auto_shift);
/* top-gear: a car's speed to its wheels' turns a minute, sixty times the speed over the rim's round */
const F_r17auto_wheel=(p,x)=>qm(x,qd(Q(60),p.c)),
  W_r17auto_wheel=(p,x)=>V_r17auto(F_r17auto_wheel(p,x),[[qd(x,p.c),'the turns a second are given, not a minute'],[qm(x,qm(Q(60),p.c)),'the speed is multiplied by the rim’s round, not divided'],[qm(x,qd(Q(3600),p.c)),'the speed is multiplied by sixty twice']]);
T('17·auto.wheel','17·auto','metres a second','turns a minute','the top-gear technique',
  q=>qf(q.v)>=2&&qf(q.v)<=80?P_r17auto(q,[Q(3,2),Q(2),Q(9,5),Q(12,5),Q(6,5)].map(c=>({c})),F_r17auto_wheel,W_r17auto_wheel):null,
  p=>'that is the speed of a car whose driven wheels’ rims are '+qs(p.c)+' m round; each turn of a wheel carries the car one round: find how many turns a minute the wheels make',
  F_r17auto_wheel,W_r17auto_wheel);
/* boost: a gauge reading to the absolute pressure the compressor gives, the gauge plus the outside pressure */
const F_r17auto_abs=(p,x)=>qa(x,p.o),
  W_r17auto_abs=(p,x)=>V_r17auto(F_r17auto_abs(p,x),[[x,'the gauge reading is taken as the absolute pressure'],[qa(x,qm(p.o,Q(2))),'the outside pressure is added twice'],[qd(qa(x,p.o),p.o),'the squeeze ratio is given, not the pressure'],[qsub_r17auto(p.o,x),'the gauge is read as below the outside air']]);
T('17·auto.abs','17·auto','bars','bars','the boost technique',
  (q,c)=>qf(q.v)<=4?P_r17auto(q,[Q(1),Q(1),Q(9,10),Q(4,5)].map(o=>({o})),F_r17auto_abs,W_r17auto_abs):null,
  p=>'that is what a boost gauge reads, how far the pressure out of a compressor is above the outside air’s, here '+qs(p.o)+' bar: find the absolute pressure the compressor gives, in bars',
  F_r17auto_abs,W_r17auto_abs,{par:1});
/* charge-density: the charge's temperature after the squeeze to its temperature after a cooler of effectiveness e */
const F_r17auto_cool=(p,x)=>qsub_r17auto(x,qm(p.e,qsub_r17auto(x,Q(p.a)))),
  W_r17auto_cool=(p,x)=>V_r17auto(F_r17auto_cool(p,x),[[qm(p.e,qsub_r17auto(x,Q(p.a))),'the cooling is given, not the temperature left'],[qsub_r17auto(x,qm(qsub_r17auto(Q(1),p.e),qsub_r17auto(x,Q(p.a)))),'the share left is taken off, not the share taken away'],[qsub_r17auto(x,qm(p.e,x)),'the share is taken of the whole temperature, not of the gap to the cooling air']]);
T('17·auto.cool','17·auto','kelvin','kelvin','the charge-density technique',
  (q,c)=>qf(q.v)<=600?P_r17auto(q,[[Q(3,4),298],[Q(1,2),300],[Q(4,5),290],[Q(3,5),300],[Q(3,4),280],[Q(2,3),310]].filter(([e,a])=>qf(q.v)>=a+20).map(([e,a])=>({e,a})),F_r17auto_cool,W_r17auto_cool):null,
  p=>'that is the temperature of a squeezed charge going into a cooler whose cooling air is at '+p.a+' K; the cooler takes away '+qs(p.e)+' of the gap between the charge and the cooling air: find the charge’s temperature leaving it, in kelvin',
  F_r17auto_cool,W_r17auto_cool,{par:1});
//@src
S('17·auto.s_gauge','17·auto','bars','a boost gauge',()=>{ const n=pk([Q(1,2),Q(3,5),Q(4,5),Q(1),Q(6,5),Q(3,2)]), w=pk(WHO); return {v:n,story:w+' reads the boost gauge of a turbocharged car at full throttle at '+AT()+': '+qs(n)+' bar.'}; });
S('17·auto.s_hot','17·auto','kelvin','a charge after the compressor',()=>{ const n=pk([350,360,374,380,400]), w=pk(WHO); return {v:Q(n),story:w+' measures the charge leaving a car’s compressor at '+AT()+': '+n+' kelvin.'}; });
