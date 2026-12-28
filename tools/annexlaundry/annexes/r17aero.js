/* 17·aero How Do Engines Breathe Thin Air? (aircraft, rung 17). Techniques: thin-air, full-boost, squeeze-heat, charge-cooling,
   fuel-cap, air-split. Numbers only from the page: e-fold height about 8,400 m, half the pressure at about 5,800 m; top ratio 2 gives
   about 5,800 m; a real compressor's rise is the ideal rise over its efficiency (0.7); density gain is r times T₁ over T₂;
   a cooler takes back its effectiveness (0.7) times the gap to the cooling air (329 K to 274 K with air at 250 K); about 18 g of water
   per kilogram of air cools a charge 40 K; kerosene burns completely with about 14.7 kg of air a kilogram; the burning zone takes about
   a third of the air and T₄ ≈ b·T_b + (1 − b)·T₃ (1600 K cap, 800 K from the compressor). Other temperatures, ratios and shares are cases.
   Logs only where exact: the full-boost height is counted in halvings of pressure (top ratios that are powers of 2).
   No link: the fuel-cap balance f = c_p(T₄ − T₃)/(ηQ − c_pT₄) does not come out exact with the page's numbers (0.0226), and
   e to a height over H is never rational, so the thin-air link uses the page's halving height instead. */
//@nl
const W3_r17aero=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17aero=x=>{ let n=wh(x); if(!(n>1)) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1?k:null; };
/* full-boost: a top squeeze ratio that is a power of 2 holds sea-level pressure up to that many halving heights, 5.8 km each */
nl('17·aero.boost',{cite:'the full-boost technique',mk:()=>({}),
  say:(p,x,nm)=>'air at a fixed temperature halves its pressure over each climb of about 5.8 km, and a compressor’s top squeeze ratio is '+nm+'; the full-boost height is the e-fold height times the log of that ratio, so count the halvings it undoes: give the full-boost height in kilometres',
  f:x=>{ const k=L2_r17aero(x); return k&&k<=4?qm(Q(29,5),Q(k)):null; },
  w:x=>{ const k=L2_r17aero(x); return W3_r17aero(qm(Q(29,5),Q(k)),[['the height is taken as the e-fold height times the ratio, not its log',qm(Q(42,5),x)],['each halving is counted as one e-fold height, 8.4 km',qm(Q(42,5),Q(k))],['the ratio itself is counted as the halvings',qm(Q(29,5),x)],['one halving too few is counted, the first taken as free',qm(Q(29,5),Q(k-1))]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+L2_r17aero(x)+' halvings; '+L2_r17aero(x)+' × 5.8 = '+r});
/* squeeze-heat: the charge's density over the outside air's is the squeeze ratio times T₁ over T₂ */
nl('17·aero.gain',{cite:'the squeeze-heat technique',mk:()=>pick([{a:250,b:300},{a:240,b:320},{a:280,b:350},{a:250,b:375},{a:270,b:360}]),
  say:(p,x,nm)=>'air squeezed quickly by a ratio of '+nm+' warms from '+p.a+' K to '+p.b+' K; by the gas law its density is the ratio times the old temperature over the new: give the charge’s density over the outside air’s',
  f:(x,p)=>qpos(x)&&qlt(x,Q(9))?qm(x,Q(p.a,p.b)):null,
  w:(x,p)=>W3_r17aero(qm(x,Q(p.a,p.b)),[['the density gain is taken as the squeeze ratio',x],['the temperatures are turned over',qm(x,Q(p.b,p.a))],['the squeeze ratio is left out',Q(p.a,p.b)],['the warming is taken off the ratio as a share of the new temperature',qsub(x,Q(p.b-p.a,p.b))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.a+'/'+p.b+' = '+r});
/* squeeze-heat: a real compressor's rise is the ideal rise over its efficiency */
nl('17·aero.real',{cite:'the squeeze-heat technique',mk:()=>({e:pick([Q(7,10),Q(4,5),Q(3,4)])}),
  say:(p,x,nm)=>'an ideal quick squeeze warms the air by '+nm+' kelvin, and the compressor’s efficiency is '+qs(p.e)+', so part of its work turns into extra heat: give the real rise in kelvin',
  f:(x,p)=>qpos(x)&&qlt(x,Q(300))?qd(x,p.e):null,
  w:(x,p)=>W3_r17aero(qd(x,p.e),[['the rise is multiplied by the efficiency, as if the real machine warmed less',qm(x,p.e)],['the efficiency is left out',x],['only the extra heat is given, not the whole rise',qsub(qd(x,p.e),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.e)+' = '+r});
sd('17·aero.ratios','17·aero','squeeze ratios and rises',()=>pick([2,4,8,2,4,3,Q(3,2),Q(5,2),20,30,40,55,60]));
//@st
const OK_r17aero=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17aero=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17aero(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17aero=(a,b)=>qa(a,qn(b));
/* thin-air: kilopascals at one height to kilopascals n halving heights (5,800 m each) higher */
T('17·aero.thin','17·aero','kilopascals','kilopascals','the thin-air technique',
  q=>{ const n=pk([1,2,3].filter(n=>OK_r17aero(qd(q.v,Q(Math.pow(2,n))),'kilopascals')&&V_r17aero(qd(q.v,Q(Math.pow(2,n))),'kilopascals',[[qm(q.v,Q(Math.pow(2,n))),''],[qd(q.v,Q(Math.pow(2,n+1))),''],[qd(q.v,Q(2*n+1)),''],[qd(q.v,Q(n+1)),'']]).length>=3)); return n&&qf(q.v)<=200?{n}:null; },
  p=>'that is the air’s pressure at one height; at a fixed temperature the pressure falls by the same factor over every equal climb, halving over each 5,800 m, and the climb is '+(5800*p.n).toLocaleString('en-US')+' m: find the pressure there, in kilopascals',
  (p,x)=>qd(x,Q(Math.pow(2,p.n))),
  (p,x)=>V_r17aero(qd(x,Q(Math.pow(2,p.n))),'kilopascals',[[qm(x,Q(Math.pow(2,p.n))),'the pressure is taken to grow with height'],[qd(x,Q(Math.pow(2,p.n+1))),'one halving too many is counted, the ground taken as the first'],[qd(x,Q(2*p.n+1)),'the halvings are added up as equal steps, not multiplied'],[qd(x,Q(p.n+1)),'the pressure is divided by one more than the halvings, as if it fell in equal steps']]));
/* charge-cooling: a cooler takes back its effectiveness times the gap between the charge and the cooling air */
T('17·aero.cool','17·aero','kelvin','kelvin','the charge-cooling technique',
  (q,c)=>{ const C=pk([[Q(7,10),250],[Q(3,5),260],[Q(4,5),280],[Q(1,2),240],[Q(7,10),300],[Q(3,4),250]].filter(([e,t])=>qf(q.v)>=t+10&&qf(q.v)<=700&&OK_r17aero(sub_r17aero(q.v,qm(e,sub_r17aero(q.v,Q(t)))),'kelvin'))); return C?{e:C[0],t:C[1]}:null; },
  p=>'that is the temperature of the hot charge leaving a compressor; it runs through a cooler whose cooling air is at '+p.t+' K, and the cooler takes away '+qs(p.e)+' of the gap between the charge and that air: find the charge’s temperature leaving the cooler, in kelvin',
  (p,x)=>sub_r17aero(x,qm(p.e,sub_r17aero(x,Q(p.t)))),
  (p,x)=>V_r17aero(sub_r17aero(x,qm(p.e,sub_r17aero(x,Q(p.t)))),'kelvin',[[qa(Q(p.t),qm(p.e,sub_r17aero(x,Q(p.t)))),'the share taken away is kept, and the rest taken away'],[qm(x,sub_r17aero(Q(1),p.e)),'the cooling air is taken to be at the zero of temperature'],[Q(p.t),'the cooler is taken as perfect, bringing the charge right down to the cooling air'],[sub_r17aero(x,qm(p.e,Q(p.t))),'the effectiveness is taken times the cooling air, not times the gap']]),{par:1});
/* charge-cooling: kilograms of air to grams of water sprayed in to cool it 40 K, about 18 g a kilogram */
T('17·aero.spray','17·aero','kilograms','grams','the charge-cooling technique',
  q=>OK_r17aero(qm(q.v,Q(18)),'grams')&&qf(q.v)<=50?{}:null,
  ()=>'that is the air in a charge to be cooled 40 K by spraying water into it; the water takes its boiling heat from the air, so it needs the air’s heat capacity times the cooling over the boiling heat, about 18 grams of water for each kilogram of air: find the water needed, in grams',
  (p,x)=>qm(x,Q(18)),
  (p,x)=>V_r17aero(qm(x,Q(18)),'grams',[[qm(x,Q(9,20)),'the water for one kelvin of cooling, 18 ÷ 40, is used'],[qm(x,Q(720)),'the 40 K is multiplied in again'],[qd(x,Q(18)),'the air is divided by 18 instead of multiplied'],[qm(x,Q(36)),'the grams are doubled, as if the air were warmed and cooled']]));
/* fuel-cap: kilograms of kerosene to the kilograms of air that burn it completely, the full-burn share */
T('17·aero.fullburn','17·aero','kilograms','kilograms','the fuel-cap technique',
  q=>OK_r17aero(qm(q.v,Q(147,10)),'kilograms')&&qf(q.v)<=60?{}:null,
  ()=>'that is a load of kerosene, which burns completely with about 14.7 kg of air for each kilogram, its full-burn share: find the air that burns it completely, in kilograms',
  (p,x)=>qm(x,Q(147,10)),
  (p,x)=>V_r17aero(qm(x,Q(147,10)),'kilograms',[[qd(x,Q(147,10)),'the fuel is divided by 14.7 instead of multiplied'],[qm(x,Q(157,10)),'the fuel is counted in with the air'],[qm(x,Q(17,250)),'the full-burn share 0.068 is multiplied in, as if it were air a kilogram of fuel'],[qm(x,Q(147,100)),'14.7 is read as 1.47']]));
/* air-split: the turbine cap to the burning zone's temperature, T₄ = b·T_b + (1 − b)·T₃ */
T('17·aero.zone','17·aero','kelvin','kelvin','the air-split technique',
  (q,c)=>{ const C=pk([[Q(1,3),800],[Q(1,3),700],[Q(1,2),800],[Q(2,5),700],[Q(1,3),900],[Q(1,2),600]].filter(([b,t])=>qf(q.v)>=t+200&&qf(q.v)<=2000&&OK_r17aero(qd(sub_r17aero(q.v,qm(sub_r17aero(Q(1),b),Q(t))),b),'kelvin'))); return C?{b:C[0],t:C[1]}:null; },
  p=>'that is the gas temperature a turbine’s first blades allow; air leaves the compressor at '+p.t+' K, the burning zone takes '+qs(p.b)+' of the air, and the rest is mixed in after, the two mixing at their own temperatures to land on the cap: find the burning zone’s temperature, in kelvin',
  (p,x)=>qd(sub_r17aero(x,qm(sub_r17aero(Q(1),p.b),Q(p.t))),p.b),
  (p,x)=>V_r17aero(qd(sub_r17aero(x,qm(sub_r17aero(Q(1),p.b),Q(p.t))),p.b),'kelvin',[[qd(x,p.b),'the cool air mixed in after is left out'],[sub_r17aero(x,qm(sub_r17aero(Q(1),p.b),Q(p.t))),'the burning share is not divided out'],[qd(sub_r17aero(x,qm(p.b,Q(p.t))),sub_r17aero(Q(1),p.b)),'the two shares are swapped'],[qa(x,qm(sub_r17aero(Q(1),p.b),Q(p.t))),'the cool air is added, not taken off']]),{par:1});
//@src
S('17·aero.s_field','17·aero','kilopascals','the air at a field by the sea',()=>{ const n=pk([100,96,104,80,64,88]), w=pk(WHO); return {v:Q(n),story:w+' reads the air pressure at an airfield at '+AT()+': '+n+' kilopascals.'}; });
S('17·aero.s_charge','17·aero','kelvin','air leaving a compressor',()=>{ const n=pk([320,330,340,350,360,400]), w=pk(WHO); return {v:Q(n),story:w+' measures the air leaving an engine’s compressor at '+AT()+': '+n+' K.'}; });
