/* 23·mech What Makes an Engine Powerful? (mechanical engineering, rung 23). Techniques: turn-work, turn-power, 5252, gear-trade,
   road-push, two-peaks, power-peak, fuel-rate. The live web already holds 23·mech.torque, .shaft, .awork, .apush (turn-power),
   .road, .wheels (road-push), the law 23·mech.power and the source 23·mech.spin; this file adds the rest.
   Numbers only from the page: τ_out = τ_in/k for an output k times as fast; a wheel nut about 136 N·m; hp = lb-ft × rpm/5252, the
   curves crossing at 5252 rpm; the power peak at N₀ + (N₀/3)(√(1 + 3T₀/(cN₀²)) − 1); 250 g of fuel a kWh, 44 MJ a kg, efficiency
   3.6 MJ over the fuel's heat for a kWh. Fuels of 40, 45 and 48 MJ a kg and fuel rates other than 250 g are made-up cases.
   No link: the turn-work technique's 2πτ a turn is never exact (the live 23·mech.awork works per radian); the standard-air correction
   holds a square root of a temperature ratio; two-peaks only says the power is still climbing at the torque peak (P′ = T/5252 > 0),
   no amount to find. */
//@nl
const W_r23mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r23mech=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
const RT_r23mech=n=>{ const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
/* 5252: horsepower is lb-ft times rpm over 5252, so at a share of 5252 rpm the horsepower is that share of the lb-ft */
nl('23·mech.cross',{cite:'the 5252 technique',mk:()=>pick([{n:'1313',k:Q(1,4)},{n:'2626',k:Q(1,2)},{n:'7878',k:Q(3,2)},{n:'10,504',k:Q(2)}]),
  say:(p,x,nm)=>'an engine gives a turning push of '+nm+' lb-ft at '+p.n+' rpm, and horsepower is lb-ft times rpm over 5252: give its horsepower there',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qm(x,p.k); return OK_r23mech(v)?v:null; },
  w:(x,p)=>W_r23mech(qm(x,p.k),[['the curves are taken to cross at every speed, horsepower equal to lb-ft',x],['the share of 5252 is turned over',qd(x,p.k)],['the push is taken as the power over the rpm the wrong way, doubled',qm(x,qm(p.k,Q(2)))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.n+' ÷ 5252 = '+qs(x)+' × '+qs(p.k)+' = '+r});
/* power-peak: N₁/N₀ = 1 + (√(1 + s) − 1)/3 with s = 3T₀/(cN₀²) */
nl('23·mech.peak',{cite:'the power-peak technique',mk:()=>({}),
  say:(p,x,nm)=>'a torque curve bends as T₀ − c(N − N₀)² near its peak at N₀, and 3T₀/(cN₀²) is '+nm+'; give the rpm of the most power as a multiple of N₀, 1 + (√(1 + 3T₀/(cN₀²)) − 1)/3',
  f:x=>{ const s=wh(x); if(!s||s<3||s>440) return null; const t=RT_r23mech(1+s); return t?qa(Q(1),Q(t-1,3)):null; },
  w:x=>{ const s=wh(x), t=RT_r23mech(1+s); return t?W_r23mech(qa(Q(1),Q(t-1,3)),[['the N₀ in front is left out, only (√(1 + s) − 1)/3',Q(t-1,3)],['the 3 below is left off',Q(t)],['the 1 under the root is taken off as well, 1 + √(1 + s)/3',qa(Q(1),Q(t,3))],['the most power is put at the torque peak',Q(1)]]):[]; },
  ln:(x,p,r)=>{ const t=RT_r23mech(1+wh(x)); return '1 + (√'+(1+wh(x))+' − 1) ÷ 3 = 1 + '+(t-1)+'/3 = '+r; }});
/* fuel-rate: efficiency is 3.6 MJ over the fuel burned for a kWh times its heat a kilogram */
nl('23·mech.eff',{cite:'the fuel-rate technique',mk:()=>({H:pick([40,45,48])}),
  say:(p,x,nm)=>'an engine burns '+nm+' grams of fuel for each kilowatt-hour of work, a fuel giving '+p.H+' MJ a kilogram; a kilowatt-hour is 3.6 MJ: give the share of the fuel’s heat that becomes work, in percent',
  f:(x,p)=>{ const g=wh(x); if(!g||g<100||g>999) return null; const v=Q(360000,g*p.H); return OK_r23mech(v)&&v.p<100*v.q?v:null; },
  w:(x,p)=>{ const g=wh(x); return W_r23mech(Q(360000,g*p.H),[['the 3.6 is left out, as if a kilowatt-hour were 1 MJ',Q(100000,g*p.H)],['the page’s 44 MJ a kilogram is used, not this fuel’s',Q(360000,g*44)],['the fuel burned is taken as one kilogram, the grams left out',Q(360,p.H)],['the share is left as a share, not made a percent',Q(3600,g*p.H)]]); },
  ln:(x,p,r)=>'3.6 ÷ ('+(wh(x)/1000)+' × '+p.H+') × 100 = '+r});
sd('23·mech.counts','23·mech','engine figures',()=>pick([pick([100,120,150,180,200,240,300]),pick([3,8,15,24,35,48]),pick([200,225,240,250,300,360])]));
//@st
const SI_r23mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r23mech=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23mech(v);
const V_r23mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r23mech(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* gear-trade: a turning push into a gear pair to the turning push out, τ_out = τ_in/k */
T('23·mech.gear','23·mech','newton metres of turning push','newton metres of turning push','the gear-trade technique',
  q=>{ const c=pk([[Q(1,2),'half as fast as'],[Q(1,3),'a third as fast as'],[Q(1,4),'a quarter as fast as'],[Q(2),'twice as fast as'],[Q(3),'three times as fast as']].filter(([k])=>{ const v=qd(q.v,k); return OKS_r23mech(v)&&qf(v)<=20000; })); return c?{k:c[0],w:c[1]}:null; },
  p=>'that turning push goes into a gear pair that turns its output shaft '+p.w+' its input; power in is power out, leaving the rubbing aside: find the turning push on the output shaft',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r23mech(qd(x,p.k),[[qm(x,p.k),'the turning push is taken to follow the speed'],[x,'the gears are taken to pass the turning push through unchanged'],[qd(x,qm(p.k,p.k)),'the ratio is used twice, as if the power changed too']]));
/* fuel-rate: kilowatt-hours of work to grams of fuel burned, at a fuel rate in grams a kilowatt-hour */
T('23·mech.fuel','23·mech','kilowatt-hours','grams','the fuel-rate technique',
  q=>{ const g=pk([200,250,300].filter(g=>OKS_r23mech(qm(q.v,Q(g))))); return g?{g}:null; },
  p=>'that is the work an engine does, and it burns '+p.g+' grams of fuel for each kilowatt-hour: find the fuel burned in grams',
  (p,x)=>qm(x,Q(p.g)),
  (p,x)=>V_r23mech(qm(x,Q(p.g)),[[qd(qm(x,Q(1000)),Q(p.g)),'the kilowatt-hours are divided by the fuel rate'],[qm(x,Q(p.g*36,10)),'the kilowatt-hours are turned into megajoules first and multiplied by the rate as well'],[qd(qm(x,Q(p.g)),Q(1000)),'the answer is given in kilograms but called grams']]));
//@src
S('23·mech.s_nut','23·mech','newton metres of turning push','a wheel nut',()=>{ const n=pk([100,120,136,140,160]), w=pk(WHO); return {v:Q(n),story:w+' tightens the wheel nuts of a family car at '+AT()+' to '+n+' newton metres.'}; });
S('23·mech.s_kwh','23·mech','kilowatt-hours','an engine on a test stand',()=>{ const n=pk([4,6,8,10,12,20,40]), w=pk(WHO); return {v:Q(n),story:w+' runs an engine on a test stand at '+AT()+' until it has done '+n+' kilowatt-hours of work.'}; });
