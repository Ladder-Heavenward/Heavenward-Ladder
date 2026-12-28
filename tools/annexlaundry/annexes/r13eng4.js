/* 13·eng4 How Fast Must a Failure Be Noticed? (engineering, rung 13). Techniques: sign-of-life, window, rate, trade.
   Numbers only from the page: check-ins every 10 ms, a store that fills in 50 ms, 50 ÷ 10 = 5 missed in a row; a pump reporting every
   2 s, lagging up to 3 s more, a longest normal gap of 5 s; dry, 3 degrees each second, 60 degrees before harm, 60 ÷ 3 = 20 s; a tank read
   6.0 then 5.7 bar 10 minutes apart, −0.03 bar a minute, (5.7 − 4.0) ÷ 0.03 ≈ 57 minutes; harm 4 units each second, 4 × 2 = 8, 4 × 6 = 24.
   Other periods, lags, rates and limits are cases; bar is carried as kilopascals (1 bar = 100 kPa).
   All techniques linked. No new units. */
//@nl
const W3_r13eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* sign-of-life: a store each check-in drains fills in F ms; the check-ins it can wait out are F over the period */
nl('13·eng4.misses',{cite:'the sign-of-life technique',mk:()=>({F:pick([50,60,100,120])}),
  say:(p,x,nm)=>'a program checks in every '+nm+' ms, each check-in draining a store that fills in '+p.F+' ms if nothing drains it, and the watcher acts when it fills; give how many check-ins in a row can be missed before it acts',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<p.F&&p.F%n===0?Q(p.F/n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r13eng4(Q(p.F/n),[['the missed check-in that fills the store is not counted',p.F/n-1],['the period is taken off the filling time',p.F-n],['one check-in more is counted for the start',p.F/n+1],['the period is multiplied by the filling time',p.F*n]]); },
  ln:(x,p,r)=>p.F+' ms ÷ '+qs(x)+' ms = '+r});
/* window: the longest normal gap is the period between signs plus the most a sign can lag */
nl('13·eng4.gap',{cite:'the window technique',mk:()=>({L:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a part reports a sign of life every '+nm+' s, and a report can lag by up to '+p.L+' s more; give the longest normal gap between signs, in seconds, the least the window for silence must pass',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(600))?qa(x,Q(p.L)):null,
  w:(x,p)=>W3_r13eng4(qa(x,Q(p.L)),[['the usual gap is used and the lag forgotten',x],['only the lag is counted',Q(p.L)],['the period is multiplied by the lag',qm(x,Q(p.L))],['the lag is counted twice',qa(x,Q(2*p.L))]]),
  ln:(x,p,r)=>qs(x)+' s + '+p.L+' s = '+r});
/* rate: the chord's slope of a falling reading, the fall over the minutes between the two readings */
nl('13·eng4.slope',{cite:'the rate technique',mk:()=>({F:pick([30,60,20,12,24])}),
  say:(p,x,nm)=>'an air tank is read twice, '+nm+' minutes apart, and has fallen '+p.F+' kilopascals between the readings; give the chord’s slope, the fall in kilopascals a minute',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=120?qd(Q(p.F),x):null; },
  w:(x,p)=>W3_r13eng4(qd(Q(p.F),x),[['the minutes are divided by the fall',qd(x,Q(p.F))],['the fall is multiplied by the minutes',qm(x,Q(p.F))],['the fall itself is taken as the slope',Q(p.F)],['the fall is halved before dividing',qd(Q(p.F),qm(x,Q(2)))]]),
  ln:(x,p,r)=>p.F+' ÷ '+qs(x)+' = '+r});
/* trade: harm done before the watcher acts is the rate at which harm grows times the window */
nl('13·eng4.harm',{cite:'the trade technique',mk:()=>({r:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a watcher waits a window of '+nm+' s of silence before it acts, and once a part dies harm grows '+p.r+' units each second; give the harm done, at worst, before it acts',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(200))?qm(x,Q(p.r)):null,
  w:(x,p)=>W3_r13eng4(qm(x,Q(p.r)),[['the window is divided by the rate',qd(x,Q(p.r))],['the rate is added to the window',qa(x,Q(p.r))],['one second’s harm is taken',Q(p.r)],['the rate is divided by the window',qd(Q(p.r),x)]]),
  ln:(x,p,r)=>p.r+' × '+qs(x)+' = '+r});
sd('13·eng4.times','13·eng4','periods, windows and minutes',()=>pick([2,3,5,6,10,12,20,25]));
//@st
const OK_r13eng4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],watts:[-6,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0];
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13eng4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r13eng4=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
/* window: the warming a part may take before harm to the longest the window may be, the limit over the rate */
T('13·eng4.window','13·eng4','degrees','seconds','the window technique',
  q=>{ const r=pk([3,2,4,5,6].filter(r=>qf(q.v)<=1000&&OK_r13eng4(qd(q.v,Q(r)),'seconds'))); return r?{r}:null; },
  p=>'that is how far a pump motor cooled by the water it moves may warm before harm, and run dry it warms '+p.r+' degrees each second; the window of silence must end before harm: find the longest the window may be, in seconds',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r13eng4(qd(x,Q(p.r)),'seconds',[[qm(x,Q(p.r)),'the warming allowed is multiplied by the rate'],[qd(Q(p.r),x),'the rate is divided by the warming allowed'],[x,'the degrees are read as seconds']]));
/* rate: the margin left above the low mark to the minutes left, the margin over the chord's slope */
T('13·eng4.left','13·eng4','kilopascals','minutes','the rate technique',
  q=>{ const r=pk([3,1,2,4,5].filter(r=>qf(q.v)<=1000&&OK_r13eng4(qd(q.v,Q(r)),'minutes')&&qf(q.v)/r<=600)); return r?{r}:null; },
  p=>'that is how far an air tank’s pressure stands above its low mark, and two readings show it falling '+p.r+' kilopascals ('+D_r13eng4(Q(p.r,100))+' bar) a minute: find the minutes left before it reaches the low mark',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r13eng4(qd(x,Q(p.r)),'minutes',[[qm(x,Q(p.r)),'the margin is multiplied by the rate'],[qd(Q(p.r),x),'the rate is divided by the margin'],[qd(qm(x,Q(100)),Q(p.r)),'the rate in bar is used against the margin in kilopascals'],[x,'the kilopascals are read as minutes']]));
//@src
S('13·eng4.s_pump','13·eng4','degrees','a pump that must not run dry',()=>{ const n=pk([60,30,40,90,120]), w=pk(WHO); return {v:Q(n),story:w+' reads the sheet of a pump at '+AT()+': its motor may warm '+n+' degrees before harm.'}; });
S('13·eng4.s_tank','13·eng4','kilopascals','an air tank above its low mark',()=>{ const n=pk([170,60,120,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' reads an air tank at '+AT()+': it stands '+n+' kilopascals above its low mark.'}; });
