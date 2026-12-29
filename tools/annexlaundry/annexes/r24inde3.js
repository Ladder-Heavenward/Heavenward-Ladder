/* 24·inde3 How Long Must a Kiln or Oven Be for the Line Speed? (industrial engineering, rung 24). Techniques: ware-lag,
   kiln-length, cure, recuperator. Numbers only from the page: closing time 10 min, climb 100 °C an hour, lag ≈ 17 °C; cars 3 m
   every 45 min, 4 m an hour, 24 hours, 96 m; a rise of 1000 °C over 30 m, 133 °C an hour felt; fuel 50 MJ a kg, flue
   18.2 MJ, kept 31.8, air 17 kg × 1.0 × 380 ≈ 6.5 MJ, saved 1 − 31.8 ÷ 38.3. Other climbs, cars and heats are made-up cases.
   No link: the cure technique's time to temperature, τ ln(180 ÷ 20), is not exact, and its oven length is the paint-shop's
   speed-times-time step already linked on 24·inde2. */
//@nl
const W_r24inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* kiln-length: the climb a car feels, rise a metre times the train's speed */
nl('24·inde3.climb',{cite:'the kiln-length technique',mk:()=>({c:pick([[1000,30],[900,30],[800,40],[1200,40],[600,20]])}),
  say:(p,x,nm)=>'a tunnel kiln’s heating zone rises '+p.c[0]+' °C over '+p.c[1]+' m, and the train of cars moves at '+nm+' m an hour; give the climb a car feels, in °C an hour',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(Q(p.c[0],p.c[1]),x); return r.p<=999?r:null; },
  w:(x,p)=>W_r24inde3(qm(Q(p.c[0],p.c[1]),x),[['the rise a metre is given',Q(p.c[0],p.c[1])],['the speed is divided by the rise a metre',qd(x,Q(p.c[0],p.c[1]))],['the whole rise is taken a metre',qm(Q(p.c[0]),x)]]),
  ln:(x,p,r)=>p.c[0]+' ÷ '+p.c[1]+' × '+qs(x)+' = '+r});
/* recuperator: kept heat K, air hands back a: fuel saved 1 − K ÷ (K + a), as a percent */
nl('24·inde3.saved',{cite:'the recuperator technique',mk:()=>({a:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a kiln keeps '+nm+' MJ of each kilogram of fuel burned, and a recuperator hands '+p.a+' MJ more back in the burners’ air; the kiln needs a fixed heat, so give the percent of fuel saved',
  f:(x,p)=>qpos(x)&&x.p<=60?qd(Q(100*p.a),qa(x,Q(p.a))):null,
  w:(x,p)=>W_r24inde3(qd(Q(100*p.a),qa(x,Q(p.a))),[['the air’s heat is put over the fuel’s 50 MJ',Q(2*p.a)],['the air’s heat is put over the old kept heat',qd(Q(100*p.a),x)],['the kept share is given',qd(qm(x,Q(100)),qa(x,Q(p.a)))]]),
  ln:(x,p,r)=>'100 × (1 − '+qs(x)+' ÷ ('+qs(x)+' + '+p.a+')) = 100 × '+p.a+' ÷ '+qs(qa(x,Q(p.a)))+' = '+r});
sd('24·inde3.counts','24·inde3','train speeds in m an hour and kept heats in MJ a kilogram',()=>pick([pick([2,3,4,5,6]),pick([20,24,30,32,36,40])]));
//@st
const SI_r24inde3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24inde3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24inde3(v)&&qf(v)<=99999;
const V_r24inde3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24inde3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ware-lag: degrees an hour of climb to degrees of lag, climb times closing time */
T('24·inde3.lag','24·inde3','degrees an hour','degrees','the ware-lag technique',
  q=>{ const t=pk([6,10,12,15,20,30].filter(t=>qf(q.v)<=600&&OK_r24inde3(qm(q.v,Q(t,60))))); return t?{t}:null; },
  p=>'that is how fast a kiln’s air climbs, and the ware in it has a closing time of '+p.t+' minutes, its mass times its heat per degree over the coefficient times its area: find how many degrees the ware settles behind the air',
  (p,x)=>qm(x,Q(p.t,60)),
  (p,x)=>V_r24inde3(qm(x,Q(p.t,60)),[[qm(x,Q(p.t)),'the closing time is left in minutes against a climb an hour'],[x,'an hour’s climb is taken as the lag'],[qm(x,Q(60,p.t)),'the climb is divided by the closing time']]));
/* kiln-length: hours of firing to metres of kiln, the train's speed times the firing time */
T('24·inde3.length','24·inde3','hours','metres','the kiln-length technique',
  q=>{ const c=pk([[3,45],[2,30],[3,60],[2,40],[4,60]].filter(([l,i])=>qf(q.v)<=60&&OK_r24inde3(qm(q.v,Q(60*l,i))))); return c?{l:c[0],i:c[1]}:null; },
  p=>'that is the firing time, cold to cold, of a tunnel kiln whose cars are '+p.l+' m long and are pushed in one car length every '+p.i+' minutes: find the kiln’s length in metres',
  (p,x)=>qm(x,Q(60*p.l,p.i)),
  (p,x)=>V_r24inde3(qm(x,Q(60*p.l,p.i)),[[qm(x,Q(p.l)),'one car length an hour is taken as the speed'],[qm(x,Q(60,p.i)),'the cars inside are counted, not the metres'],[qm(x,Q(p.l*p.i,60)),'the push interval multiplies instead of divides']]));
/* recuperator: degrees of air rise to megajoules handed back for each kilogram of fuel, m × 1.0 kJ a kg a degree */
T('24·inde3.recup','24·inde3','degrees','megajoules','the recuperator technique',
  q=>{ const m=pk([15,17,18,20].filter(m=>qf(q.v)<=800&&OK_r24inde3(qm(q.v,Q(m,1000))))); return m?{m}:null; },
  p=>'that is how far a recuperator warms the burners’ air, of which '+p.m+' kg goes with each kilogram of gas burned, at 1.0 kJ a kilogram a degree: find the heat handed back for each kilogram of gas, in megajoules',
  (p,x)=>qm(x,Q(p.m,1000)),
  (p,x)=>V_r24inde3(qm(x,Q(p.m,1000)),[[qm(x,Q(p.m*23,20000)),'the flue gas’s 1.15 is used for the air'],[qd(x,Q(1000)),'the air’s mass is left out'],[qm(x,Q(p.m,100)),'kilojoules are turned to megajoules with 100']]));
//@src
S('24·inde3.s_kiln','24·inde3','degrees an hour','a kiln’s climb',()=>{ const n=pk([60,90,100,120,150]), w=pk(WHO); return {v:Q(n),story:w+' sets a kiln controller at '+AT()+' to climb '+n+' degrees an hour.'}; });
