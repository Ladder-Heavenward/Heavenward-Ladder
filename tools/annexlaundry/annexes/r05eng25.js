/* 5·eng25 How Does a Small Test Predict a Large Machine? (engineering, rung 5). Techniques: size-factor, unit-free,
   equivalent-number, ratio-range.
   Numbers only from the page: every length 4 times, wall area 16 times, volume 64 times, 1/4 the wall a litre; a beam 10 times,
   10 times the load a cm²; a ship 100 m at 10 m/s against a model 4 m at 2 m/s, 25 times smaller and 5 times slower, v² ÷ (gL)
   = 1/10 with g about 10; a bank model 1/50 spun at 50 times gravity; pressure 9/10 of standard, 288 over 320 kelvin = 9/10, density
   81/100; ranges 1, 2, 4, 8, 16, four steps sixteenfold. Other factors, temperatures, ratios and steps are stated cases.
   No link: the whirling arm's factor is the model's scale itself, so a link would hand its input back; the preferred sizes 1.6
   apart are rounded, not exact. */
//@nl
const W3_r05eng25=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* size-factor: every length k times, the weight k³ times */
nl('5·eng25.cube',{cite:'the size-factor technique',mk:()=>({}),
  say:(p,x,nm)=>'every length of a design is made '+nm+' times longer, its shape kept; give how many times its weight grows',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(k*k*k):null; },
  w:x=>{ const k=wh(x); return W3_r05eng25(Q(k*k*k),[['the weight is taken to grow as an area, k²',Q(k*k)],['the weight is taken to grow as the length',Q(k)],['the size factor is multiplied by three, not cubed',Q(3*k)],['the weight is taken to grow as k to the fourth',Q(k*k*k*k)]]); },
  ln:(x,p,r)=>'weight grows k³ = '+qs(x)+' × '+qs(x)+' × '+qs(x)+' = '+r});
/* equivalent-number: pressure and temperature fold into one density share, p/p₀ × T₀/T */
nl('5·eng25.density',{cite:'the equivalent-number technique',mk:()=>pick([{T:320,s:'9/10',k:Q(9,10)},{T:360,s:'4/5',k:Q(4,5)},{T:240,s:'6/5',k:Q(6,5)},{T:256,s:'9/8',k:Q(9,8)}]),
  say:(p,x,nm)=>'air’s pressure is '+nm+' of the standard, and its temperature is '+p.T+' kelvin against the standard 288; density goes with pressure and inversely with temperature in kelvin, so give its density as a share of standard',
  f:(x,p)=>qpos(x)&&qlt(x,Q(2))?qm(x,p.k):null,
  w:(x,p)=>W3_r05eng25(qm(x,p.k),[['the temperature is left out',x],['the temperature share is turned over, '+p.T+' over 288',qd(x,p.k)],['the two shares are added, not multiplied',qa(x,p.k)],['only the temperature share is given',p.k]]),
  ln:(x,p,r)=>'ρ/ρ₀ = p/p₀ × T₀/T = '+qs(x)+' × 288/'+p.T+' = '+qs(x)+' × '+p.s+' = '+r});
/* ratio-range: each step the one before times r, so n steps span r to the n */
nl('5·eng25.range',{cite:'the ratio-range technique',mk:()=>({n:pick([2,3,4])}),
  say:(p,x,nm)=>'a range of sizes makes each the one before times '+nm+'; give how many times the first the range spans after '+p.n+' steps',
  f:(x,p)=>{ const r=wh(x); return r&&r>=2&&Math.pow(r,p.n)<=999?Q(Math.pow(r,p.n)):null; },
  w:(x,p)=>{ const r=wh(x); return W3_r05eng25(Q(Math.pow(r,p.n)),[['the steps are taken to add, ratio times steps',Q(r*p.n)],['one step too few is counted',Q(Math.pow(r,p.n-1))],['one step too many is counted',Q(Math.pow(r,p.n+1))],['the steps are added to the ratio',Q(r+p.n)]]); },
  ln:(x,p,r)=>'span = r to the '+p.n+' = '+Array(p.n).fill(qs(x)).join(' × ')+' = '+r});
sd('5·eng25.factors','5·eng25','size factors, step ratios and pressure shares',()=>pick([2,3,4,5,Q(9,10),Q(4,5),Q(3,4),Q(1,1)]));
//@st
const V_r05eng25=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* size-factor: a small copy's surface to the large one's, every length k times, the area k² times */
T('5·eng25.area','5·eng25','square metres','square metres','the size-factor technique',
  q=>{ const k=pk([2,3,4,5,10].filter(k=>qf(q.v)<=500&&nice(qm(q.v,Q(k*k))))); return k?{k}:null; },
  p=>'that is the wall area of a small test pot, and a vat of the same shape is made with every length '+p.k+' times longer: find the vat’s wall area, in square metres',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>V_r05eng25(qm(x,Q(p.k*p.k)),[[qm(x,Q(p.k)),'the area is taken to grow as the length'],[qm(x,Q(p.k*p.k*p.k)),'the area is taken to grow as the volume, k³'],[qm(x,Q(2*p.k)),'the size factor is doubled, not squared']]));
/* unit-free: a ship's speed to its model's towing speed, the same v² ÷ (gL), so a model n times smaller runs √n times slower */
T('5·eng25.model','5·eng25','metres a second','metres a second','the unit-free technique',
  q=>{ const k=pk([2,3,4,5,10].filter(k=>qf(q.v)<=60&&nice(qd(q.v,Q(k))))); return k?{k,n:k*k}:null; },
  p=>'that is the speed of a ship whose waves are to be tried on a model '+p.n+' times smaller, towed at the same speed squared over gravity times length, the unit-free number that rules waves: find the model’s towing speed, in metres a second',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r05eng25(qd(x,Q(p.k)),[[qd(x,Q(p.n)),'the speed is scaled down as the length'],[x,'the model is towed at full speed'],[qm(x,Q(p.k)),'the model is taken to run faster, not slower'],[qd(x,Q(2*p.k)),'the speed is halved again for the squared speed']]));
//@src
S('5·eng25.s_pot','5·eng25','square metres','the wall of a test pot',()=>{ const [v,s]=pk([[Q(1,2),'1/2'],[Q(1),'1'],[Q(3,4),'3/4'],[Q(2),'2']]), w=pk(WHO); return {v,story:w+' measures the wall of a small brewing pot at '+AT()+': its area is '+s+' square metre'+(s==='1'||s==='1/2'||s==='3/4'?'':'s')+'.'}; });
S('5·eng25.s_ship','5·eng25','metres a second','a ship’s speed',()=>{ const n=pk([5,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the design speed of a ship from its plans at '+AT()+': '+n+' metres a second.'}; });
