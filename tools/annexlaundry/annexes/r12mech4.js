/* 12·mech4 How Does a Counterweight or Lever Balance a Heavy Load? (mechanical engineering, rung 12). Techniques: levers-in-a-row,
   counterweight, lift-span, boat-lift. Numbers only from the page: levers of 10, 10 and a steelyard of 20 multiply to 2,000; 1 mm at
   the deck is 2 m at the poise; a leaf of 3,000 kN with its balance point 9 m out, the block 4 m behind; wind 300 N a square metre on
   a raised leaf 20 m by 10 m, as if at half its height; gears of one five-hundredth; ropes of 8,000 N a metre over a lift of 35 m,
   leftover w × (lift − 2 × height); a chamber 100 m by 12 m; 5 cm more in the upper tank; a cubic metre of water about 10,000 N.
   Other arms, lifts and gears are made-up cases, said as such.
   Every technique linked. */
//@nl
const W3_r12mech4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* levers-in-a-row: the mechanical advantages of levers that each work the next multiply */
nl('12·mech4.row',{cite:'the levers-in-a-row technique',mk:()=>({a:pick([5,10,4]),b:pick([10,20,5])}),
  say:(p,x,nm)=>'a lever of mechanical advantage '+nm+' works a second lever of advantage '+p.a+', which works a steelyard whose poise sits '+p.b+' times farther out than its hook; give the whole advantage',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.a*p.b<=999?Q(n*p.a*p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r12mech4(Q(n*p.a*p.b),[['the advantages in a row are added',Q(n+p.a+p.b)],['the steelyard is left out',Q(n*p.a)],['only the last two are multiplied and the first added',Q(n+p.a*p.b)]]); },
  ln:(x,p,r)=>'whole advantage = '+qs(x)+' × '+p.a+' × '+p.b+' = '+r});
/* lift-span: the rope left over on the span's side at height h, as a count of metres of rope, lift − 2h */
nl('12·mech4.rope',{cite:'the lift-span technique',mk:()=>({h:pick([5,10,15,3,8])}),
  say:(p,x,nm)=>'a lift span hung against counterweights of its own weight lifts '+nm+' m in all and has risen '+p.h+' m; give how many metres more rope hang on the span’s side than on the counterweights’',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.h&&n<=999?Q(n-2*p.h):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r12mech4(Q(n-2*p.h),[['the rope that passed over is taken off only once',Q(n-p.h)],['the whole lift is taken, as at the start',Q(n)],['the height risen is given',Q(p.h)]]); },
  ln:(x,p,r)=>'rope left over = '+qs(x)+' − 2 × '+p.h+' = '+r});
sd('12·mech4.counts','12·mech4','lever advantages and lifts in metres',()=>pick([pick([2,4,5,10]),pick([30,35,40,50,60])]));
//@st
const OK_r12mech4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12mech4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12mech4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* levers-in-a-row: a lorry's mass on a weighbridge to the poise that balances it, ÷ the whole advantage */
T('12·mech4.poise','12·mech4','kilograms','kilograms','the levers-in-a-row technique',
  q=>{ const c=pk([[10,10,20],[10,10,10],[5,10,20],[4,10,25]].filter(([a,b,s])=>qf(q.v)>=1000&&OK_r12mech4(qd(q.v,Q(a*b*s)),'kilograms'))); return c?{a:c[0],b:c[1],s:c[2]}:null; },
  p=>'that is the mass of a loaded lorry on a weighbridge deck; the deck rests on a lever of '+p.a+' to 1, which works a second of '+p.b+' to 1, which pulls the hook of a steelyard whose poise sits '+p.s+' times farther out than the hook: find the poise that balances it, in kilograms',
  (p,x)=>qd(x,Q(p.a*p.b*p.s)),
  (p,x)=>V_r12mech4(qd(x,Q(p.a*p.b*p.s)),'kilograms',[[qd(x,Q(p.a+p.b+p.s)),'the advantages in a row are added, not multiplied'],[qd(x,Q(p.a*p.b)),'the steelyard is left out'],[qd(x,Q(p.s)),'only the steelyard is counted']]));
/* levers-in-a-row: the deck's sink to the poise's travel, paid in distance, × the whole advantage */
T('12·mech4.travel','12·mech4','millimetres','metres','the levers-in-a-row technique',
  q=>{ const A=pk([2000,1000,500].filter(A=>qf(q.v)<=20&&OK_r12mech4(qm(q.v,Q(A,1000)),'metres'))); return A?{A}:null; },
  p=>'that is how far the deck of a weighbridge sinks; its levers in a row have a whole mechanical advantage of '+p.A.toLocaleString('en-US')+', and what is gained in force is paid in distance: find how far the poise moves, in metres',
  (p,x)=>qm(x,Q(p.A,1000)),
  (p,x)=>V_r12mech4(qm(x,Q(p.A,1000)),'metres',[[qd(x,Q(p.A*1000)),'the distance is divided by the advantage, as the force is'],[qm(x,Q(p.A)),'the millimetres are left as millimetres but called metres'],[x,'the poise is taken to move as far as the deck']]));
/* counterweight: a leaf's weight to the block that balances it about the shaft, × leaf arm ÷ block arm */
T('12·mech4.block','12·mech4','kilonewtons','kilonewtons','the counterweight technique',
  q=>{ const c=pk([[9,4],[8,5],[10,4],[6,4],[12,5],[9,6]].filter(([a,b])=>OK_r12mech4(qm(q.v,Q(a,b)),'kilonewtons'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the weight of a bridge leaf that tips up on a shaft at the bank, with its balance point '+p.a+' m out over the river; a block sits '+p.b+' m behind the shaft (a made-up case), and the two turning effects about the shaft must cancel: find the block’s weight in kilonewtons',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r12mech4(qm(x,Q(p.a,p.b)),'kilonewtons',[[x,'the block is made as heavy as the leaf'],[qm(x,Q(p.b,p.a)),'the arms are swapped'],[qm(x,Q(p.a)),'the leaf’s turning effect is given, not the block’s weight']]));
/* counterweight: the wind on a raised leaf to its turning effect on the shaft, as if all at half the leaf's height */
T('12·mech4.wind','12·mech4','newtons','newton metres of turning push','the counterweight technique',
  q=>{ const h=pk([20,16,24,30].filter(h=>OK_r12mech4(qm(q.v,Q(h,2)),'newton metres of turning push'))); return h&&qf(q.v)<=100000?{h}:null; },
  p=>'that is the wind’s push on a balanced bridge leaf raised '+p.h+' m tall; it acts as if all at half the leaf’s height: find its turning effect on the shaft, in newton metres',
  (p,x)=>qm(x,Q(p.h,2)),
  (p,x)=>V_r12mech4(qm(x,Q(p.h,2)),'newton metres of turning push',[[qm(x,Q(p.h)),'the push is taken at the top of the leaf'],[qd(x,Q(p.h,2)),'the push is divided by the arm'],[qm(x,Q(p.h,4)),'the push is taken at a quarter of the height']]));
/* counterweight: the turning effect on the shaft to what the motor gives through gears of 1 in g */
T('12·mech4.motor','12·mech4','newton metres of turning push','newton metres of turning push','the counterweight technique',
  q=>{ const g=pk([500,250,1000,200].filter(g=>OK_r12mech4(qd(q.v,Q(g)),'newton metres of turning push')&&qd(q.v,Q(g)).p>=10)); return g?{g}:null; },
  p=>'that is the turning effect wind puts on the shaft of a balanced bridge leaf; between the motor and the shaft are gears whose ratios multiply to one '+(g=>g===500?'five-hundredth':g===250?'two-hundred-and-fiftieth':g===1000?'thousandth':'two-hundredth')(p.g)+': find the turning effect the motor must give, in newton metres',
  (p,x)=>qd(x,Q(p.g)),
  (p,x)=>V_r12mech4(qd(x,Q(p.g)),'newton metres of turning push',[[x,'the gears are left out'],[qm(x,Q(p.g)),'the gears are taken to multiply the motor’s load'],[qd(x,Q(p.g/10)),'the gear ratio is read a place short']]));
/* lift-span: the ropes' weight a metre to the push the motor must give at the start, × the lift */
T('12·mech4.ropes','12·mech4','newtons a metre','newtons','the lift-span technique',
  q=>{ const L=pk([35,30,40,25,50].filter(L=>OK_r12mech4(qm(q.v,Q(L)),'newtons'))); return L?{L}:null; },
  p=>'that is the weight of all a lift span’s ropes together for each metre they run; the counterweights equal the span, and with the span down the span’s side holds '+p.L+' m more rope than the other: find the push the motor must give at the start, in newtons',
  (p,x)=>qm(x,Q(p.L)),
  (p,x)=>V_r12mech4(qm(x,Q(p.L)),'newtons',[[qm(x,Q(2*p.L)),'the rope on both sides is added, not set against each other'],[qm(x,Q(p.L,2)),'the leftover halfway up is taken for the start'],[x,'the lift is left out']]));
/* lift-span: the leftover at the start to the leftover at height h, × (lift − 2h) ÷ lift (q,c: a share read off a line) */
T('12·mech4.part','12·mech4','newtons','newtons','the lift-span technique',
  (q,c)=>{ const k=pk([[35,10],[35,14],[40,10],[40,15],[30,10],[50,20]].filter(([L,h])=>OK_r12mech4(qm(q.v,Q(L-2*h,L)),'newtons'))); return k?{L:k[0],h:k[1]}:null; },
  p=>'that is the push the motor of a lift span gives at the start to lift the rope that hangs on the span’s side; the span lifts '+p.h+' m of its '+p.L+' m, and rope passing over the pulleys takes the leftover down in a straight line to nothing halfway up: find the push at '+p.h+' m, in newtons',
  (p,x)=>qm(x,Q(p.L-2*p.h,p.L)),
  (p,x)=>V_r12mech4(qm(x,Q(p.L-2*p.h,p.L)),'newtons',[[qm(x,Q(p.L-p.h,p.L)),'the rope passing over is counted once, not taken from one side and added to the other'],[qm(x,Q(p.h,p.L)),'the share risen is given, not the share left'],[x,'the leftover is taken to stay as at the start']]));
/* boat-lift: the height a canal climbs to the lockful a lock spends, chamber 100 m × 12 m */
T('12·mech4.lock','12·mech4','metres','cubic metres','the boat-lift technique',
  q=>qf(q.v)>=1&&qf(q.v)<=40&&OK_r12mech4(qm(q.v,Q(1200)),'cubic metres')?{}:null,
  ()=>'that is the height a canal climbs in one step; a lock would fill a chamber 100 m long and 12 m wide to the new level, then empty it downhill, while a boat lift of two tanks spends almost none: find the lockful a lock spends each boat, in cubic metres',
  (p,x)=>qm(x,Q(1200)),
  (p,x)=>V_r12mech4(qm(x,Q(1200)),'cubic metres',[[Q(1200),'the climb is left out: the chamber is taken as a metre deep'],[qm(x,Q(112)),'the length and width are added'],[qm(x,Q(600)),'the lockful is halved, as if it were shared by two boats']]));
/* boat-lift: the extra water in the upper tank to the weight that sends it down, about 10,000 N a cubic metre */
T('12·mech4.tank','12·mech4','cubic metres','newtons','the boat-lift technique',
  q=>qf(q.v)<=1000&&OK_r12mech4(qm(q.v,Q(10000)),'newtons')?{}:null,
  ()=>'that is the extra water let into the upper tank of a boat lift whose two tanks hang against each other, boat or no boat; a cubic metre of water weighs about 10,000 N: find the extra weight that beats friction and sends it down, in newtons',
  (p,x)=>qm(x,Q(10000)),
  (p,x)=>V_r12mech4(qm(x,Q(10000)),'newtons',[[qm(x,Q(1000)),'the kilograms of water are taken as newtons'],[qm(x,Q(20000)),'the extra is counted in both tanks'],[qm(x,Q(100)),'a cubic metre is taken as a hundred litres']]));
//@src
S('12·mech4.s_lorry','12·mech4','kilograms','a loaded lorry on a weighbridge',()=>{ const n=pk([10000,12000,16000,20000,24000,30000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a loaded lorry on a quarry weighbridge at '+AT()+': '+n.toLocaleString('en-US')+' kg.'}; });
S('12·mech4.s_ropes','12·mech4','newtons a metre','the ropes of a lift span',()=>{ const n=pk([2000,4000,6000,8000,10000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the ropes of a lift bridge at '+AT()+': all of them together weigh '+n.toLocaleString('en-US')+' newtons for each metre they run.'}; });
