/* 17·chme8 How Much Work Does It Take to Squeeze and Store a Gas? (chemical engineering, rung 17). Techniques: compressor-choice,
   squeeze-work, staging, storage-choice, station, pipeline. Numbers only from the page: equal stage ratios r^(1/n) (35 in three
   stages); hydrogen at about 24 kg a cubic metre at 350 bar, 40 at 700 bar, 71 as liquid; 33 kWh a kilogram held; a liquefier 10 to
   13 kWh a kilogram, real stations 2 to 4; a closed tank filled fast warms by c_p/c_v ≈ 1.41; 10.8 MJ a cubic metre for hydrogen,
   35.8 for methane. Stage ratios that are exact powers (27, 64, 16 ...) and the gas temperatures are cases.
   No link: the compressor-choice technique picks a kind of machine, not an amount; the squeeze-work figures need r to the 0.29 and
   ln r, never exact; the pipeline's square-root speed rule is not exact. */
//@nl
const W_r17chme8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r17chme8=(n,k)=>{ const r=Math.round(Math.pow(n,1/k)); return Math.pow(r,k)===n?r:null; };
/* staging: an overall ratio split into n stages of equal ratio, each the nth root */
nl('17·chme8.stage',{cite:'the staging technique',mk:()=>({n:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a squeeze of overall ratio '+nm+' is split into '+p.n+' stages of equal ratio with a cooler after each; give the ratio of each stage',
  f:(x,p)=>{ const v=wh(x); if(!v||v<4||v>100000) return null; const r=RT_r17chme8(v,p.n); return r&&r>=2?Q(r):null; },
  w:(x,p)=>{ const v=wh(x), r=RT_r17chme8(v,p.n); return W_r17chme8(Q(r),[['the ratio is shared out by dividing, not by a root',qd(x,Q(p.n))],['one stage is taken to do it all',x],['the square root is taken whatever the stages',RT_r17chme8(v,2)],['the root is taken for one stage too few',p.n>2?RT_r17chme8(v,p.n-1):null],['the root is taken for one stage too many',RT_r17chme8(v,p.n+1)],['the ratio is squared, as if each stage squeezed twice',r*r]]); },
  ln:(x,p,r)=>(p.n===2?'√':p.n===3?'∛':p.n===4?'∜':'sixth root of ')+qs(x)+' = '+r+', since '+r+(p.n===2?'²':p.n===3?'³':p.n===4?'⁴':'⁶')+' = '+qs(x)});
/* staging: the fewest stages for an overall ratio when no stage may squeeze more than c times: log to base c, rounded up */
nl('17·chme8.stages',{cite:'the staging technique',mk:()=>({c:pick([2,3,4])}),
  say:(p,x,nm)=>'a squeeze has overall ratio '+nm+', and no stage may squeeze more than '+p.c+' times or the gas leaves too hot; give the fewest stages, of equal ratio, that will do',
  f:(x,p)=>{ const v=wh(x); if(!v||v<p.c+1||v>100000) return null; let k=0, t=1; while(t<v){ t*=p.c; k++; } return k>=2&&k<=12?Q(k):null; },
  w:(x,p)=>{ const v=wh(x); let k=0, t=1; while(t<v){ t*=p.c; k++; } let k2=0, t2=1; while(t2*2<=v){ t2*=2; k2++; } return W_r17chme8(Q(k),[['the stages are found by dividing the ratio by the limit',Math.ceil(v/p.c)],['the log is rounded down, leaving the last stage over the limit',k-1],['the log is taken to base 2 whatever the limit',p.c===2?null:k2],['a stage too many is added for the cooler',k+1]]); },
  ln:(x,p,r)=>p.c+' to the power '+r+' is the first at or over '+qs(x)+': '+r+' stages'});
sd('17·chme8.ratios','17·chme8','overall ratios',()=>pick([8,16,27,64,81,125,256,729,4096,35,100,9,1000]));
//@st
const SI_r17chme8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme8=v=>nice(v)&&v.p<=99999*v.q&&SI_r17chme8(v);
const V_r17chme8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme8(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* storage-choice: kilograms of hydrogen to the cubic metres they take, by how densely each way keeps it */
T('17·chme8.tank','17·chme8','kilograms','cubic metres','the storage-choice technique',
  q=>{ if(!(qf(q.v)<=50000)) return null; const c=pk([[24,'squeezed gas at 350 bar'],[40,'squeezed gas at 700 bar'],[71,'liquid hydrogen']].filter(c=>OK_r17chme8(qd(q.v,Q(c[0]))))); return c?{d:c[0],s:c[1]}:null; },
  p=>'that is hydrogen kept as '+p.s+', which holds about '+p.d+' kg a cubic metre'+(p.d===40?', not the 56 the gas law would say':'')+': find the room it takes, in cubic metres',
  (p,x)=>qd(x,Q(p.d)),
  (p,x)=>V_r17chme8(qd(x,Q(p.d)),[[qm(x,Q(p.d)),'the mass is multiplied by the density'],[qd(x,Q(56)),'the gas law’s 56 kg a cubic metre at 700 bar is used'],[qd(x,Q(p.d*2)),'the density is doubled, as if the pressure were'],[qd(x,Q(p.d===40?24:40)),'the density of the other pressure is used'],[qd(x,Q(1000)),'water’s density is used']]));
/* storage-choice: kilograms of hydrogen to the energy they hold, 33 kWh a kilogram */
T('17·chme8.held','17·chme8','kilograms','kilowatt-hours','the storage-choice technique',
  q=>{ const v=qm(q.v,Q(33)); return qf(q.v)<=20000&&OK_r17chme8(v)?{}:null; },
  ()=>'that is hydrogen to be kept, and each kilogram gives about 33 kWh when it burns or runs a fuel cell: find the energy it holds, in kilowatt-hours',
  (p,x)=>qm(x,Q(33)),
  (p,x)=>V_r17chme8(qm(x,Q(33)),[[qd(x,Q(33)),'the mass is divided by the energy a kilogram'],[qm(x,Q(11)),'a third of the energy, the liquefier’s cost, is given'],[qm(x,Q(330)),'the 33 is read as 330'],[qm(x,Q(66)),'two atoms a molecule are counted twice']]));
/* storage-choice: kilograms of hydrogen to the energy spent keeping them, by the way kept */
T('17·chme8.cost','17·chme8','kilograms','kilowatt-hours','the storage-choice technique',
  q=>{ if(!(qf(q.v)<=20000)) return null; const c=pk([[Q(12),'made liquid in a liquefier using 12'],[Q(10),'made liquid in a liquefier using 10'],[Q(13),'made liquid in a liquefier using 13'],[Q(3),'squeezed into a 700 bar store by a station using 3'],[Q(2),'squeezed by a station using 2']].filter(c=>OK_r17chme8(qm(q.v,c[0])))); return c?{k:c[0],s:c[1]}:null; },
  p=>'that is hydrogen '+p.s+' kWh for each kilogram: find the energy the keeping costs, in kilowatt-hours',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chme8(qm(x,p.k),[[qm(x,Q(33)),'the energy the hydrogen holds is given, not the cost'],[qd(x,p.k),'the mass is divided by the energy a kilogram'],[qm(x,qd(p.k,Q(33))),'the share of the held energy is given, as if a kilogram held one'],[qm(x,qa(Q(33),p.k)),'the cost is added to the energy held']]));
/* station: the gas's temperature at the nozzle to the tank's worst-case temperature, times c_p/c_v ≈ 1.41 */
T('17·chme8.fill','17·chme8','kelvin','kelvin','the station technique',
  q=>{ const t=qf(q.v); if(!(t>=150&&t<=350)) return null; const v=qm(q.v,Q(141,100)); return OK_r17chme8(v)?{}:null; },
  ()=>'that is the temperature of hydrogen entering a closed tank filled fast; the heat content pushed in becomes stored energy, so in the worst case the tank reaches c_p over c_v, about 1.41, times the temperature in: find that temperature, in kelvin',
  (p,x)=>qm(x,Q(141,100)),
  (p,x)=>V_r17chme8(qm(x,Q(141,100)),[[x,'the gas is taken to keep its temperature'],[qd(x,Q(141,100)),'the ratio is turned over, c_v over c_p'],[qa(x,Q(141)),'1.41 is read as degrees added'],[qm(x,Q(29,100)),'the power R over c_p is used as the factor'],[qm(x,Q(129,100)),'the ratio is taken as 1 plus 0.29']]));
/* pipeline: cubic metres of blended town gas to the megajoules it gives, each gas's energy a cubic metre weighted by its share */
T('17·chme8.blend','17·chme8','cubic metres','megajoules','the pipeline technique',
  q=>{ if(!(qf(q.v)<=100000)) return null; const s=pk([Q(1,5),Q(1,10),Q(1,2),Q(1,4)].filter(s=>OK_r17chme8(qm(q.v,qa(qm(s,Q(54,5)),qm(qa(Q(1),qn(s)),Q(179,5))))))); return s?{s}:null; },
  p=>'that is a volume of town gas, at the open air’s pressure and 0 °C, that is '+qs(p.s)+' hydrogen and the rest methane by volume; hydrogen gives 10.8 MJ a cubic metre and methane 35.8: find the energy it gives, in megajoules',
  (p,x)=>qm(x,qa(qm(p.s,Q(54,5)),qm(qa(Q(1),qn(p.s)),Q(179,5)))),
  (p,x)=>V_r17chme8(qm(x,qa(qm(p.s,Q(54,5)),qm(qa(Q(1),qn(p.s)),Q(179,5)))),[[qm(x,Q(179,5)),'the gas is taken as all methane'],[qm(x,qa(qm(qa(Q(1),qn(p.s)),Q(54,5)),qm(p.s,Q(179,5)))),'the shares are swapped'],[qm(x,qm(qa(Q(1),qn(p.s)),Q(179,5))),'the hydrogen’s energy is left out'],[qm(x,Q(233,10)),'the two energies are averaged, as if half and half'],[qm(x,Q(54,5)),'the gas is taken as all hydrogen']]));
//@src
S('17·chme8.s_car','17·chme8','kilograms','hydrogen for a car',()=>{ const n=pk([5,4,6,10,2,8]), w=pk(WHO); return {v:Q(n),story:w+' plans the hydrogen a car needs for a long day’s driving at '+AT()+': '+n+' kilograms.'}; });
S('17·chme8.s_gas','17·chme8','kelvin','gas at a filling nozzle',()=>{ const n=pk([300,250,240,260,280,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the gas at the nozzle of a hydrogen station at '+AT()+': '+n+' kelvin.'}; });
S('17·chme8.s_grid','17·chme8','cubic metres','gas through a town meter',()=>{ const n=pk([100,500,1000,200,50]), w=pk(WHO); return {v:Q(n),story:w+' reads a town gas meter at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres passed.'}; });
