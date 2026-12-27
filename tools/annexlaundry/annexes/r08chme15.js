/* 8·chme15 How Are Oil, Gas, Water and Salt Parted at the Wellhead and Refinery Gate? (chemical engineering, rung 8; square roots
   from 8f). Techniques: gas-room, settle, heated-drum, salt-wash, rise-area, tube-filter. Numbers only from the page: lift limit
   0.07 m/s × √((liquid − gas) ÷ gas), liquid 800 kg/m³, factor 0.07 m/s = 70 mm/s (gas at 16, 80, 160 kg/m³, giving whole roots 7, 3, 2, are cases); a speed of 0.305
   m/s (0.2 to 0.5 are cases); oil layer 0.6 m, drops sinking at 0.5 mm/s, twice as wide 20 ÷ 4; warming 10 kg/s by 40 degrees at
   2 kJ/kg a degree (5 and 20 kg/s are cases); brine 0.2%, wash 5%, 0.1% water left, 1/52; oil drops rising 1 mm/s, 0.05 m³/s,
   50 m² (read here the other way, a top area to the flow it can clean, m² × mm/s = litres a second), a plate box a twentieth; filter tubes 5 m³ an hour each (4 and 6 are cases), 60 m³ an hour, 12 tubes, two pots.
   All techniques linked. */
//@nl
const W_r08chme15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* gas-room: the lift limit in mm/s, the drum type's factor × √((800 − gas) ÷ gas), gas densities giving whole roots as cases */
nl('8·chme15.lift',{cite:'the gas-room technique',mk:()=>pick([{g:16,k:7},{g:80,k:3},{g:160,k:2}]),
  say:(p,x,nm)=>'tests give a drum type’s factor as '+nm+' millimetres a second; the drum holds liquid at 800 kilograms a cubic metre under gas at '+p.g+' kilograms a cubic metre, and its lift limit is the factor times the square root of the liquid’s density less the gas’s, over the gas’s density: give the limit in millimetres a second',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r08chme15(qm(x,Q(p.k)),[['the square root is left out',qm(x,Q(p.k*p.k))],['the densities are turned round, gas over liquid',qd(x,Q(p.k))],['the root is added to the factor, not multiplied',qa(x,Q(p.k))],['the liquid’s density alone is put over the gas’s, with no root',qm(x,Q(800/p.g))],['the factor is left out, the root alone given',Q(p.k)]]),
  ln:(x,p,r)=>qs(x)+' × √((800 − '+p.g+') ÷ '+p.g+') = '+qs(x)+' × √'+(p.k*p.k)+' = '+qs(x)+' × '+p.k+' = '+r});
/* settle: drops k times as wide sink k² times as fast, so the time to sink is divided by k² */
nl('8·chme15.wider',{cite:'the settle technique',mk:()=>({k:pick([2,3,Q(1,2)])}),
  say:(p,x,nm)=>'the smallest water drop to catch takes '+nm+' minutes to sink through a drum’s oil layer; drops '+(p.k===2?'twice':p.k===3?'three times':'half')+' as wide sink faster or slower as the square of the width: give the minutes they take',
  f:(x,p)=>{ const k=typeof p.k==='number'?Q(p.k):p.k; return qpos(x)?qd(x,qm(k,k)):null; },
  w:(x,p)=>{ const k=typeof p.k==='number'?Q(p.k):p.k; return W_r08chme15(qd(x,qm(k,k)),[['the speed is taken to grow in step with the width',qd(x,k)],['the time is multiplied by the square, not divided',qm(x,qm(k,k))],['the time is taken to grow with the width',qm(x,k)]]); },
  ln:(x,p,r)=>{ const k=typeof p.k==='number'?Q(p.k):p.k; return qs(x)+' ÷ '+qs(k)+'² = '+r; }});
/* salt-wash: brine 0.2%, wash w%, 0.1% water left: the salt left is 0.1 ÷ (0.2 + w), one part in 2 + 10w */
nl('8·chme15.salt',{cite:'the salt-wash technique',mk:()=>({}),
  say:(p,x,nm)=>'crude carrying 0.2% brine is stirred with fresh water, '+nm+' per cent of its volume, and settles to 0.1% water left; the salt left is the water left over the brine at first, times the thinning: give the number n for which the salt left is one part in n',
  f:x=>qpos(x)&&qlt(x,Q(90))?qa(Q(2),qm(x,Q(10))):null,
  w:x=>W_r08chme15(qa(Q(2),qm(x,Q(10))),[['the water left after settling is forgotten, so only the thinning counts',qa(Q(1),qm(x,Q(5)))],['the brine is left out of the mix',qm(x,Q(10))],['the brine is left out of the mix and the settling forgotten',qm(x,Q(5))]]),
  ln:(x,p,r)=>'(0.2 + '+qs(x)+') ÷ 0.2 × 0.2 ÷ 0.1 = (0.2 + '+qs(x)+') × 10 = '+r});
/* tube-filter: tubes = the flow over each tube's rate, rounded up */
nl('8·chme15.tubes',{cite:'the tube-filter technique',mk:()=>({r:pick([4,5,6])}),
  say:(p,x,nm)=>'a pot of throwaway filter tubes, each passing about '+p.r+' cubic metres an hour, must pass '+nm+' cubic metres an hour; give the tubes it needs',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(p.r))?Q(Math.ceil(x.p/(x.q*p.r)-1e-9)):null,
  w:(x,p)=>{ const v=x.p/(x.q*p.r), c=Math.ceil(v-1e-9); return W_r08chme15(Q(c),[['the count is rounded down',Math.floor(v+1e-9)],['the share is not rounded up',qd(x,Q(p.r))],['a spare tube is counted as needed',c+1],['the flow is multiplied by the rate',qm(x,Q(p.r))],['both pots are counted, though only one runs',2*c]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.r+', rounded up = '+r});
sd('8·chme15.counts','8·chme15','drum factors, minutes, washes and flows',()=>pick([70,pick([20,10,5,3,4]),pick([60,45,22,30,50])]));
//@st
const V_r08chme15=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qf(v)>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* gas-room: cubic metres of gas a second to the drum's cross-section, flow over the lift limit */
T('8·chme15.room','8·chme15','cubic metres a second','square metres','the gas-room technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>9999) return null; const v=pk([[1,4,'0.25'],[1,5,'0.2'],[3,10,'0.3'],[1,2,'0.5']].filter(([a,b])=>{ const r=qm(q.v,Q(b,a)); return nice(r)&&qf(r)<=9999; })); return v?{a:v[0],b:v[1],s:v[2]}:null; },
  p=>'that is the gas rising through a drum at a wellhead, measured as it is in the drum; its lift limit, the fastest it may rise without carrying oil drops up, works out at '+p.s+' metres a second: find the drum’s cross-section, in square metres',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V_r08chme15(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.a,p.b)),'the flow is multiplied by the speed'],[qd(Q(p.a,p.b),x),'the speed is divided by the flow'],[x,'the flow is taken as the area'],[qm(x,Q(100,7)),'the factor 0.07 is used as the speed']]));
/* settle: metres of oil layer to the seconds the smallest drop takes to sink through it */
T('8·chme15.sink','8·chme15','metres','seconds','the settle technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5) return null; const s=pk([[1,2,'0.5'],[1,1,'1'],[2,1,'2']].filter(([a,b])=>{ const r=qm(q.v,Q(1000*b,a)); return nice(r)&&qf(r)<=99999; })); return s?{a:s[0],b:s[1],s:s[2]}:null; },
  p=>'that is the depth of the oil layer in a three-way drum, and the smallest water drop to catch sinks through oil at '+p.s+(p.s==='1'?' millimetre':' millimetres')+' a second; the oil must be held at least as long as that drop takes to sink through the whole layer: find that time in seconds',
  (p,x)=>qm(x,Q(1000*p.b,p.a)),
  (p,x)=>V_r08chme15(qm(x,Q(1000*p.b,p.a)),[[qm(x,Q(p.b,p.a)),'the metres are not turned to millimetres'],[qm(x,Q(1000*p.a,p.b)),'the depth is multiplied by the speed'],[qm(x,Q(1000*p.b,60*p.a)),'the time is given in minutes'],[qm(x,Q(p.a,1000*p.b)),'the speed is divided by the depth']]));
/* heated-drum: degrees the oil is warmed to the kilowatts it takes, flow × 2 kJ/kg a degree × rise */
T('8·chme15.warm','8·chme15','degrees','kilowatts','the heated-drum technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const m=pk([5,10,20].filter(m=>{ const r=qm(q.v,Q(2*m)); return nice(r)&&qf(r)<=99999; })); return m?{m}:null; },
  p=>'that is how far a heated drum warms oil with fine water drops through it, so the oil thins and the drops sink faster; '+p.m+' kilograms of oil flow through each second, and the oil takes about 2 kilojoules a kilogram for each degree: find the heat it needs, in kilowatts',
  (p,x)=>qm(x,Q(2*p.m)),
  (p,x)=>V_r08chme15(qm(x,Q(2*p.m)),[[qm(x,Q(p.m)),'the 2 kilojoules a degree is left out'],[qm(x,Q(2)),'the flow is left out'],[qm(x,Q(p.m,2)),'the flow is divided by 2, not multiplied'],[qm(x,Q(8*p.m)),'the oil’s thinning to a quarter is put in the heat']]));
/* rise-area: square metres of top area to the most flow an oil channel can clean, area × rise speed (m² × mm/s = litres a second) */
T('8·chme15.area','8·chme15','square metres','litres a second','the rise-area technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const s=pk([[1,1,'1'],[2,1,'2'],[1,2,'0.5']].filter(([a,b])=>{ const r=qm(q.v,Q(a,b)); return nice(r)&&qf(r)>=1; })); return s?{a:s[0],b:s[1],s:s[2]}:null; },
  p=>'that is the area seen from above of an open channel that takes oil drops out of oily water, and the smallest drop to catch rises at '+p.s+(p.s==='1'?' millimetre':' millimetres')+' a second; the depth cancels, so the most flow the channel can clean is its top area times the rise speed: find that flow in litres a second',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r08chme15(qm(x,Q(p.a,p.b)),[[qd(x,Q(p.a,p.b)),'the area is divided by the speed'],[qm(x,Q(1000*p.a,p.b)),'the millimetres a second are taken as metres a second'],[qm(x,Q(20*p.a,p.b)),'the plate box’s twenty times is used for a plain channel'],[qm(x,Q(p.a,1000*p.b)),'the litres are given as cubic metres']]));
//@src
S('8·chme15.s_water','8·chme15','cubic metres a second','oily water off a refinery',()=>{ const c=pk([[Q(1,20),'0.05'],[Q(1,10),'0.1'],[Q(1,50),'0.02'],[Q(1,5),'0.2']]), w=pk(WHO); return {v:c[0],story:w+' reads the flow of oily water into a refinery’s oil channel at '+AT()+': '+c[1]+' cubic metres a second.'}; });
S('8·chme15.s_warm','8·chme15','degrees','oil warmed in a heated drum',()=>{ const n=pk([20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the thermometers on a heated drum at an oil field at '+AT()+': the oil goes in at 20 °C and leaves at '+(n+20)+' °C, '+n+' degrees warmer.'}; });
S('8·chme15.s_layer','8·chme15','metres','an oil layer in a drum',()=>{ const c=pk([[Q(3,5),'0.6'],[Q(1,2),'0.5'],[Q(4,5),'0.8'],[Q(1),'1']]), w=pk(WHO); return {v:c[0],story:w+' measures the oil layer in a three-way drum at '+AT()+': it is '+c[1]+' metres deep.'}; });
