/* 30·nav2 How Unlikely Is Unlikely Enough? (air navigation, rung 30). Techniques: ceiling, many-looks, spread-the-looks, holding-width,
   passing-chance, keyhole. Numbers from the page: a serious accident about once in a million flight hours, a tenth to the systems, about
   a hundred failures that could each be catastrophic, so 1 in 1000 million; a dish turning 15 times a minute, a beam 1.4° wide, 1000
   pulses a second, hits = θf/(6 · turns a minute); a blip share 0.6, at least one in n sweeps 1 − 0.4ⁿ; a fade with chance 0.3 shared
   by every pulse at one frequency; place widths 100 m and spreads adding along each axis. Other beam widths, turning rates, fade
   chances and widths are made-up cases.
   No link: the holding-width technique ends in 1.96σ and √(2 ln 20); the keyhole technique in √(1 + vₑ²/v²) with the earth's 11.2 km/s
   and the bell's height; neither gives an exact amount from a dealt one. Their shared step, spreads adding, is the width station. */
//@nl
const W_r30nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* ceiling: a tenth of one serious accident per million hours, shared among n failures, per thousand million hours each */
nl('30·nav2.budget',{cite:'the ceiling technique',mk:()=>({}),
  say:(p,x,nm)=>'serious accidents from any cause are held to about one in a million flight hours, a tenth of that is allowed to an airliner’s systems, and it is shared among '+nm+' failures that could each lose the aircraft; give each failure’s ceiling, in chances per thousand million flight hours',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>1000) return null; const r=Q(100,n); return r.q<=12?r:null; },
  w:x=>{ const n=wh(x); return W_r30nav2(Q(100,n),[['the tenth for the systems is left out',Q(1000,n)],['the tenth is taken twice',Q(10,n)],['the share among the failures is left out',Q(100)],['the count of failures is multiplied in',Q(100*n)]]); },
  ln:(x,p,r)=>'1000 per thousand million × 1/10 ÷ '+qs(x)+' = '+r});
/* many-looks: the pulses on a target in one sweep, θf/(6 × turns a minute) */
nl('30·nav2.hits',{cite:'the many-looks technique',mk:()=>pick([{t:'1.8',T:Q(9,5),r:15},{t:'0.9',T:Q(9,10),r:15},{t:'3.6',T:Q(18,5),r:6},{t:'1.2',T:Q(6,5),r:10},{t:'2.4',T:Q(12,5),r:12}]),
  say:(p,x,nm)=>'a radar beam '+p.t+'° wide sends '+nm+' pulses a second from a dish turning '+p.r+' times a minute; give the pulses that hit a small aircraft in one sweep, θf/(6 × turns a minute)',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qm(x,p.T),Q(6*p.r)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30nav2(qd(qm(x,p.T),Q(6*p.r)),[['one turn is taken as one second',qd(qm(x,p.T),Q(360))],['the pulses in a whole turn are counted',qd(qm(x,Q(60)),Q(p.r))],['the turns a minute are read as turns a second',qd(qm(x,p.T),Q(360*p.r))],['the beam width is counted twice, once each side',qd(qm(x,p.T),Q(3*p.r))]]),
  ln:(x,p,r)=>p.t+' × '+qs(x)+' ÷ (6 × '+p.r+') = '+r});
/* many-looks: over n independent sweeps the chance of never is the product of the misses, (1 − p)ⁿ, said as 1 in so many */
nl('30·nav2.once',{cite:'the many-looks technique',mk:()=>pick([{m:2,p:'1/2'},{m:2,p:'1/2'},{m:3,p:'2/3'},{m:4,p:'3/4'},{m:10,p:'9/10'}]),
  say:(p,x,nm)=>'a small aircraft shows a blip on each sweep of a radar with chance '+p.p+', the sweeps independent; give the chance of no blip in '+nm+' sweeps, as 1 in how many',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||n>12) return null; const r=Math.pow(p.m,n); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30nav2(Q(Math.pow(p.m,n)),[['the misses are added, not multiplied',Q(p.m*n)],['one sweep too few is counted',Q(Math.pow(p.m,n-1))],['one sweep too many is counted',Q(Math.pow(p.m,n+1))]]); },
  ln:(x,p,r)=>'(1 − '+p.p+')^'+qs(x)+' = 1/'+r+', 1 in '+r});
/* spread-the-looks: a fade shared by every pulse at one frequency; k frequencies fade independently, so all fade with chance fᵏ */
nl('30·nav2.spread',{cite:'the spread-the-looks technique',mk:()=>pick([{m:2,f:'1/2'},{m:3,f:'1/3'},{m:4,f:'1/4'},{m:5,f:'1/5'}]),
  say:(p,x,nm)=>'an echo fades with chance '+p.f+' at each frequency, the fade shared by every pulse at that frequency, and a pulse sees any echo that has not faded; the radar looks on '+nm+' frequencies whose fades are independent: give the chance it misses, as 1 in how many',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<2||k>8) return null; const r=Math.pow(p.m,k); return r<=999?Q(r):null; },
  w:(x,p)=>{ const k=wh(x); return W_r30nav2(Q(Math.pow(p.m,k)),[['the frequencies are taken to share one fade, so more looks add nothing',Q(p.m)],['the chances of a fade are added',Q(p.m*k)],['one frequency too many is counted',Q(Math.pow(p.m,k+1))]]); },
  ln:(x,p,r)=>'('+p.f+')^'+qs(x)+' = 1/'+r+', 1 in '+r});
sd('30·nav2.counts','30·nav2','sweeps, frequencies, failures and pulse rates',()=>pick([2,3,4,5,10,20,25,50,100,200,1000,500,250]));
//@st
const OK_r30nav2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-7; };
const V_r30nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30nav2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RT_r30nav2=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* many-looks: turns a minute to the milliseconds the beam stays on a target, θ/360 of one turn of 60/n seconds */
T('30·nav2.dwell','30·nav2','turns a minute','milliseconds','the many-looks technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<2||q.v.p>60) return null; const m=pk([[Q(9,5),'1.8'],[Q(9,10),'0.9'],[Q(18,5),'3.6'],[Q(6,5),'1.2'],[Q(12,5),'2.4'],[Q(3,2),'1.5']].filter(([t])=>OK_r30nav2(qd(qm(t,Q(1000)),qm(Q(6),q.v))))); return m?{t:m[0],s:m[1]}:null; },
  p=>'that is how fast a radar dish turns, and its beam is '+p.s+'° wide; the beam stays on a small aircraft for its width’s share of 360° of one turn: find that time in milliseconds',
  (p,x)=>qd(qm(p.t,Q(1000)),qm(Q(6),x)),
  (p,x)=>V_r30nav2(qd(qm(p.t,Q(1000)),qm(Q(6),x)),[[qd(qm(qm(p.t,Q(1000)),x),Q(360)),'the turns a minute are taken as the seconds a turn'],[qd(qm(p.t,Q(1000)),qm(Q(360),x)),'one turn is taken to last 1/n of a second, not 60/n'],[qd(qm(p.t,Q(1000)),qm(Q(3),x)),'the beam width is counted twice']]));
/* passing-chance: two independent place widths along one axis join as √(a² + b²), spreads adding */
T('30·nav2.width','30·nav2','metres','metres','the passing-chance technique',
  q=>{ if(q.v.q!==1||q.v.p<1||q.v.p>2000) return null; const a=q.v.p, b=pk([30,40,60,80,120,160,300,400,5,12,24,7].filter(b=>RT_r30nav2(a*a+b*b)&&OK_r30nav2(Q(RT_r30nav2(a*a+b*b))))); return b?{b}:null; },
  p=>'that is the place width of a satellite along one axis of the passing plane, and a piece of debris it will pass has a place width of '+p.b+' metres along the same axis; the two errors are independent, so their spreads add: find the joined width in metres',
  (p,x)=>Q(RT_r30nav2(x.p*x.p+p.b*p.b)),
  (p,x)=>V_r30nav2(Q(RT_r30nav2(x.p*x.p+p.b*p.b)),[[qa(x,Q(p.b)),'the widths are added, not the spreads'],[Q(Math.max(x.p,p.b)),'the larger width alone is taken'],[Q(Math.abs(x.p-p.b)),'one width is taken from the other'],[Q(x.p+p.b,2),'the two widths are averaged']]),{par:1});
//@src
S('30·nav2.s_dish','30·nav2','turns a minute','an airport radar dish',()=>{ const n=pk([6,10,12,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' times an airport radar dish at '+AT()+': it turns '+n+' times a minute.'}; });
S('30·nav2.s_sat','30·nav2','metres','a satellite’s place error',()=>{ const n=pk([30,40,60,80,120,160,300,400]), w=pk(WHO); return {v:Q(n),story:w+' reads a small satellite’s place width along one axis from its tracking at '+AT()+': '+n+' metres.'}; });
