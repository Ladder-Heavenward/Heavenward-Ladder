/* 17·chem7 How Much Faster Does a Hotter Reaction Go? (chemistry, rung 17). Techniques: ten-degree, starter, cook-number,
   temper-number, hot-work, release-peak.
   Numbers only from the page: k₂/k₁ = Q to the ΔT/10 (the dye: about 2 each ten degrees); each starter molecule gone gives two
   pieces, a useful share between a half and four fifths; relative rates of the cook every ten degrees from 80 °C (25 at 130 °C, 66 at
   140 °C, 167 at 150 °C), the hold a box; temper number P = T(20 + log₁₀ t), T in kelvin, t in hours; equal hot-work numbers give
   equal flow stress, and the speed-stiffening power m is the log-log slope of flow stress against rate (about a half for the sheet).
   The temper link takes a 1-hour temper at T₁ to the temperature 20T₁/(20 + b), b = 1, 2 or −1, so the hours come out 10, 100 or a tenth exactly.
   No link: the release-peak technique's energy rests on ln(νT/β) less a fixed 3.64, which never comes out exact; the barrier
   energy of the ten-degree technique needs ln and reciprocal kelvins, likewise not exact. */
//@nl
const W_r17chem7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r17chem7=(n,k)=>{ const r=Math.round(Math.pow(n,1/k)); return Math.pow(r,k)===n?r:null; };
/* ten-degree: the ten-degree factor from two rate constants, Q = (k₂/k₁) to the 10/ΔT */
nl('17·chem7.factor',{cite:'the ten-degree technique',mk:()=>({d:pick([20,30])}),
  say:(p,x,nm)=>'a first-order change runs '+nm+' times as fast when '+p.d+' degrees warmer, and each ten degrees multiplies its rate constant by the same factor; give that ten-degree factor',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>999) return null; const r=R_r17chem7(n,p.d/10); return r&&r>1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), k=p.d/10; return W_r17chem7(Q(R_r17chem7(n,k)),[['the ratio is shared out over the tens, not rooted',qd(x,Q(k))],['the ratio is taken as the ten-degree factor',n],['the ratio is spread as a step added each ten degrees',qa(Q(1),qd(Q(n-1),Q(k)))],['the power is turned round',n*n]]); },
  ln:(x,p,r)=>'Q = '+qs(x)+' to the 10/'+p.d+' = the '+(p.d/10===2?'square':'cube')+' root of '+qs(x)+' = '+r});
/* ten-degree: a factor Q each ten degrees, ΔT warmer: Q to the ΔT/10 */
nl('17·chem7.warmer',{cite:'the ten-degree technique',mk:()=>({d:pick([20,30,40])}),
  say:(p,x,nm)=>'each ten degrees multiplies a first-order rate constant by '+nm+'; give how many times as fast the change runs '+p.d+' degrees warmer',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=6&&Math.pow(n,p.d/10)<=999?Q(Math.pow(n,p.d/10)):null; },
  w:(x,p)=>{ const n=wh(x), k=p.d/10; return W_r17chem7(Q(Math.pow(n,k)),[['the factor is multiplied by the tens, not raised to them',n*k],['warmth is taken to add the same step each ten degrees',1+(n-1)*k],['one ten degrees is counted short',Math.pow(n,k-1)],['the degrees, not the tens, are used as the power',null]]); },
  ln:(x,p,r)=>qs(x)+' to the '+p.d+'/10 = '+qs(x)+'^'+(p.d/10)+' = '+r});
/* cook-number: a hold is a box, its hours times the relative rate */
nl('17·chem7.cook',{cite:'the cook-number technique',mk:()=>pick([{t:130,r:25},{t:140,r:66},{t:150,r:167}]),
  say:(p,x,nm)=>'a cook of wood chips holds at '+p.t+' °C, where the relative rate is about '+p.r+', for '+nm+' hours; give the cook number the hold adds, the area under the relative rate',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(40))?qm(x,Q(p.r)):null,
  w:(x,p)=>W_r17chem7(qm(x,Q(p.r)),[['the hours are counted as the cook number, as if held at 100 °C',x],['the hours and the rate are added',qa(x,Q(p.r))],['the hold is taken as a triangle, not a box',qm(x,Q(p.r,2))],['the hours are taken as minutes',qd(qm(x,Q(p.r)),Q(60))]]),
  ln:(x,p,r)=>'box: '+qs(x)+' h × '+p.r+' = '+r});
sd('17·chem7.values','17·chem7','rate ratios, factors and hours',()=>pick([pick([4,9,8,27,16,25,64]),pick([2,3,2,3]),pick([1,2,3,4,Q(1,2),Q(3,2)])]));
//@st
const SI_r17chem7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chem7=v=>nice(v)&&SI_r17chem7(v);
const V_r17chem7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chem7(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ten-degree: hours a first-order change takes, to the hours at a temperature ΔT warmer or cooler */
T('17·chem7.keep','17·chem7','hours','hours','the ten-degree technique',
  (q,c)=>{ const m=pk([[2,10,1],[2,20,1],[2,30,1],[3,10,1],[3,20,1],[2,10,0],[2,20,0],[3,10,0]].filter(([Qf,d,w])=>{ const f=Math.pow(Qf,d/10), v=w?qd(q.v,Q(f)):qm(q.v,Q(f)); return OK_r17chem7(v)&&qf(v)<=999; })); return m?{Q:m[0],d:m[1],w:m[2],f:Math.pow(m[0],m[1]/10)}:null; },
  p=>'that is how long a first-order change, such as milk souring, takes to run its course; its ten-degree factor is '+p.Q+', and it is now kept '+p.d+' degrees '+(p.w?'warmer':'cooler')+', so its rate constant is '+(p.w?'multiplied':'divided')+' by '+p.Q+' to the power '+p.d+'/10: find how long it takes now, in hours',
  (p,x)=>p.w?qd(x,Q(p.f)):qm(x,Q(p.f)),
  (p,x)=>{ const k=p.d/10, r=p.w?qd(x,Q(p.f)):qm(x,Q(p.f)), add=Q(1+(p.Q-1)*k); return V_r17chem7(r,[[p.w?qm(x,Q(p.f)):qd(x,Q(p.f)),'the time is moved the wrong way: a faster rate means a shorter time'],[p.w?qd(x,add):qm(x,add),'warmth is taken to add the same step to the rate each ten degrees'],[p.w?qd(x,Q(p.Q*k)):qm(x,Q(p.Q*k)),'the factor is multiplied by the tens, not raised to them'],[p.w?qd(x,Q(p.Q)):qm(x,Q(p.Q)),'only one ten degrees is counted']]); });
/* starter: moles of starter that fall apart to moles of chains started, twice the useful share */
T('17·chem7.starts','17·chem7','moles','moles','the starter technique',
  q=>{ const s=pk([Q(3,5),Q(3,4),Q(4,5),Q(2,3)].filter(s=>OK_r17chem7(qm(q.v,qm(Q(2),s))))); return s?{s}:null; },
  p=>'that is the starter that falls apart in a batch of plastic; each molecule gone gives two loose pieces, and a share '+qs(p.s)+' of the pieces start a chain: find the chains started, in moles',
  (p,x)=>qm(x,qm(Q(2),p.s)),
  (p,x)=>V_r17chem7(qm(x,qm(Q(2),p.s)),[[qm(x,p.s),'each molecule is taken to give one piece, not two'],[qm(x,Q(2)),'every piece is taken to start a chain'],[x,'one chain is counted for each molecule gone'],[qd(qm(x,Q(2)),p.s),'the useful share is divided by, not multiplied']]));
/* temper-number: the kelvin temperature of a 1-hour temper to the hours at another temperature with the same T(20 + log₁₀ t) */
T('17·chem7.temper','17·chem7','kelvin','hours','the temper-number technique',
  (q,c)=>{ if(q.v.q!==1) return null; const T1=q.v.p; const b=pk([1,2,-1].filter(b=>(20*T1)%(20+b)===0&&20*T1/(20+b)>=400&&20*T1/(20+b)<=900)); return b===undefined||b===null?null:{T1,T2:20*T1/(20+b),b}; },
  p=>'that is the temperature at which a hardened carbon steel is tempered for 1 hour; tempers with the same temper number, the kelvin temperature times 20 plus the base-ten log of the hours, leave the same hardness: find how long the same temper takes at '+p.T2+' K, in hours',
  (p,x)=>p.b<0?Q(1,10):Q(Math.pow(10,p.b)),
  (p,x)=>{ const r=p.b<0?Q(1,10):Q(Math.pow(10,p.b)); return V_r17chem7(r,[[p.b<0?Q(10):Q(1,Math.pow(10,p.b)),'the time is moved the wrong way: a cooler temper takes longer'],[qa(Q(1),Q(p.b)),'the step of the log is added to the hour'],[Q(p.T1,p.T2),'the time is scaled by the ratio of the temperatures'],[Q(Math.abs(p.b)),'the log of the time is given, not the time'],[(p.T1-p.T2)%10===0&&Math.abs(p.T1-p.T2)<=50?(p.T1>p.T2?Q(Math.pow(2,(p.T1-p.T2)/10)):Q(1,Math.pow(2,(p.T2-p.T1)/10))):null,'a ten-degree factor of 2 is used, as for a rate, in place of the temper number']]); });
/* hot-work: megapascals of flow stress at one stretching rate to the flow stress at a rate r times as fast, r to the m */
T('17·chem7.hot','17·chem7','megapascals','megapascals','the hot-work technique',
  q=>{ const m=pk([[Q(1,2),100,10],[Q(1,2),4,2],[Q(1,3),8,2],[Q(1,2),Q(1,4),Q(1,2)],[Q(1,3),1000,10],[Q(1,2),9,3]].filter(m=>OK_r17chem7(qm(q.v,typeof m[2]==='number'?Q(m[2]):m[2])))); if(!m) return null; return {m:m[0],r:typeof m[1]==='number'?Q(m[1]):m[1],k:typeof m[2]==='number'?Q(m[2]):m[2]}; },
  p=>'that is the flow stress of a fine-grained hot sheet at one stretching rate, at the same temperature; its speed-stiffening power, the log-log slope of flow stress against rate, is '+qs(p.m)+', and it is pressed '+(p.r.p<p.r.q?qs(qd(Q(1),p.r))+' times as slowly':qs(p.r)+' times as fast')+': find the new flow stress in megapascals',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chem7(qm(x,p.k),[[qm(x,p.r),'the stress is taken to follow the rate in proportion'],[x,'the power is taken as near 0, as for cold metal'],[qm(x,qm(p.r,p.m)),'the rate is multiplied by the power, not raised to it'],[qd(x,p.k),'the stress is moved the wrong way']]));
//@src
S('17·chem7.s_milk','17·chem7','hours','milk on a counter',()=>{ const n=pk([4,6,8,12,16,24]), w=pk(WHO); return {v:Q(n),story:w+' finds that milk left on a warm counter at '+AT()+' sours in '+n+' hours.'}; });
S('17·chem7.s_temper','17·chem7','kelvin','a temper in a toolmaker’s notes',()=>{ const n=pk([462,420,440,380,630,550,475]), w=pk(WHO); return {v:Q(n),story:w+' reads a temper for chisels in a toolmaker’s notes at '+AT()+': 1 hour at '+n+' kelvin.'}; });
