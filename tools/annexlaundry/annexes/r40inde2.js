/* 40·inde2 How Do You Say What a System Must Do Before You Design It? (requirements). Techniques: scenario, interface, verification,
   how-why. Numbers only from the page: five kinds of run (start, normal running, changes, faults, stopping); washer, drying oven,
   cooling zone, booth and cure oven in a row; chain, trolleys and load 10 tonnes, a rolling pull of about 3 hundredths of the weight,
   g = 9.8 (textbook), 2.9 kN; a line speed of 2 m/min, 98 W at the chain; six functions on the how-why chain, five arrows.
   Other rolling shares and line speeds are made-up cases, said as cases.
   No link: the interface technique's implications between promises are true or false, not amounts; joins in a row are counted under
   the interface link below. */
//@nl
const W_r40inde2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* scenario: each kind of user needs a scenario for start, normal running, changes, faults and stopping */
nl('40·inde2.scen',{cite:'the scenario technique',mk:()=>({}),
  say:(p,x,nm)=>'a line has '+nm+' kinds of user, and for each the scenarios must cover start, normal running, changes, faults and stopping; give how many scenarios are written, one for each user and each kind of run',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=199?Q(5*n):null; },
  w:x=>{ const n=wh(x); return n?W_r40inde2(Q(5*n),[['only the normal run is written for each user',n],['the users are added to the kinds of run',n+5],['faults and changes are left out',3*n]]):[]; },
  ln:(x,p,r)=>qs(x)+' × 5 = '+r});
/* interface: n machines in a row join at n − 1 hand-overs, each an interface requirement */
nl('40·inde2.joins',{cite:'the interface technique',mk:()=>({}),
  say:(p,x,nm)=>'a line is '+nm+' machines in a row, and each one’s after must imply the next one’s before; give how many interface requirements there are',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=400?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n?W_r40inde2(Q(n-1),[['a hand-over is counted for every machine',n],['the line’s own before and after are counted as hand-overs too',n+1],['each hand-over is counted from both sides',2*(n-1)]]):[]; },
  ln:(x,p,r)=>qs(x)+' machines, '+qs(x)+' − 1 hand-overs = '+r});
/* how-why: a chain of n functions has n − 1 arrows, each asked “how?” forward and “why?” back */
nl('40·inde2.asks',{cite:'the how-why technique',mk:()=>({}),
  say:(p,x,nm)=>'a how-why chain lays '+nm+' functions in a row from the purpose; give how many questions check it, “how?” across each arrow and “why?” back across it',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=400?Q(2*(n-1)):null; },
  w:x=>{ const n=wh(x); return n?W_r40inde2(Q(2*(n-1)),[['each arrow is asked one way only',n-1],['the functions are counted, not the arrows between them',2*n],['the purpose is asked why as well',2*n-1]]):[]; },
  ln:(x,p,r)=>(wh(x)-1)+' arrows, two questions each: '+r});
sd('40·inde2.counts','40·inde2','counts of users, machines and functions',()=>pick([pick([1,2,3,4]),pick([4,5,6,7,8])]));
//@st
const OK_r40inde2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r40inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r40inde2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* verification by analysis: kilograms of chain, trolleys and load to the rolling pull in newtons, share × weight × 9.8 */
T('40·inde2.pull','40·inde2','kilograms','newtons','the verification technique',
  (q,c)=>{ const s=pk([2,3,4,5].filter(s=>{ const r=qm(q.v,Q(49*s,500)); return OK_r40inde2(r)&&V_r40inde2(r,[[qm(q.v,Q(s,100)),''],[qm(q.v,Q(49,5)),''],[qm(q.v,Q(s,10)),''],[qm(q.v,Q(49*s,50)),'']]).length===3; })); return s?{s}:null; },
  p=>'that is the mass of a conveyor’s chain, trolleys and full load; the rolling trolleys resist with a pull of '+p.s+' hundredths of the weight they carry, the weight being the mass times 9.8: find the pull in newtons, shown by analysis before the line is built',
  (p,x)=>qm(x,Q(49*p.s,500)),
  (p,x)=>V_r40inde2(qm(x,Q(49*p.s,500)),[[qm(x,Q(p.s,100)),'the mass is used as the weight, 9.8 left out'],[qm(x,Q(49,5)),'the rolling share is left out'],[qm(x,Q(p.s,10)),'the share is read as tenths and 9.8 left out'],[qm(x,Q(49*p.s,50)),'the share is read as tenths']]));
/* verification by analysis: newtons of pull at the chain to watts, times the line speed in metres a second */
T('40·inde2.power','40·inde2','newtons','watts','the verification technique',
  (q,c)=>{ const v=pk([1,2,3,4,6].filter(v=>{ const r=qm(q.v,Q(v,60)); return OK_r40inde2(r)&&V_r40inde2(r,[[qm(q.v,Q(v)),''],[qm(q.v,Q(v,3600)),''],[qm(q.v,Q(60,v)),''],[qd(q.v,Q(v)),'']]).length===3; })); return v?{v}:null; },
  p=>'that is the pull a conveyor drive works against, and the line runs at '+p.v+' metre'+(p.v===1?'':'s')+' a minute: find the power at the chain in watts, the pull times the speed in metres a second',
  (p,x)=>qm(x,Q(p.v,60)),
  (p,x)=>V_r40inde2(qm(x,Q(p.v,60)),[[qm(x,Q(p.v)),'the speed is left in metres a minute'],[qm(x,Q(p.v,3600)),'the minutes are taken as hours'],[qm(x,Q(60,p.v)),'the speed is turned over'],[qd(x,Q(p.v)),'the pull is divided by the speed']]));
//@src
S('40·inde2.s_load','40·inde2','kilograms','a conveyor and its load',()=>{ const n=pk([5000,8000,10000,12000,15000,20000]), w=pk(WHO); return {v:Q(n),story:w+' adds up an overhead conveyor’s chain, trolleys and full load of parts at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
