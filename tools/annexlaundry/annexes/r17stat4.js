/* 17·stat4 Does It Fall Off by the Same Share Each Step? (statistics, rung 17). Techniques: same-share, closing, fixed-share-fit,
   fall-off-distance, ratio-of-ratios. Numbers only from the page: between counts P₀ and P₁ a span T apart the same-share figure is
   P₀ (P₁/P₀)^(t/T), halfway the square root of the product; the closing miss (26,000 less 25,000) is spread as t/T of it (22,100 +
   4/10 × 1,000); a story keeps about three quarters of its details each retelling (40, 29, 22 ...); a share halves every fixed
   distance and meets a chosen floor at the halving distance times the halvings between start and floor; ratio of ratios 0.8
   (ratios 2.5, 2, 1.6), next count = count × ratio × ratio of ratios. Later-count factors that are perfect powers (4, 9, 8, 16),
   start-to-floor factors that are powers of 2, and log-base-2 slopes are cases, so the logs and roots come out exact. All linked. */
//@nl
const W_r17stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PW_r17stat4=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
/* ratio-of-ratios: next week's ratio is this week's times the steady ratio of ratios */
nl('17·stat4.nextratio',{cite:'the ratio-of-ratios technique',mk:()=>({r:pick([Q(4,5),Q(3,4),Q(2,3),Q(1,2)])}),
  say:(p,x,nm)=>'this week’s new cases are '+nm+' times last week’s, and the ratio of ratios holds steady at '+qs(p.r)+'; give next week’s ratio',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))?qm(x,p.r):null,
  w:(x,p)=>W_r17stat4(qm(x,p.r),[['the week ratio is taken to hold steady',x],['the week ratio is divided by the ratio of ratios',qd(x,p.r)],['the shrink is taken off as an amount, not a factor',qsub(x,qsub(Q(1),p.r))],['the ratio of ratios is applied twice',qm(qm(x,p.r),p.r)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.r)+' = '+r});
/* ratio-of-ratios: the weeks until a week's ratio falls below 1, the peak */
nl('17·stat4.peak',{cite:'the ratio-of-ratios technique',mk:()=>({r:pick([Q(4,5),Q(2,3),Q(1,2),Q(3,4)])}),
  say:(p,x,nm)=>'this week’s new cases are '+nm+' times last week’s, and the ratio of ratios holds steady at '+qs(p.r)+'; the counts peak where the week ratio falls below 1: give how many more weeks until a week’s ratio is below 1',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(1),x)||!qlt(x,Q(10))) return null; let v=x, k=0; while(!qlt(v,Q(1))&&k<40){ v=qm(v,p.r); k++; } return k<=12?Q(k):null; },
  w:(x,p)=>{ let v=x, k=0; while(!qlt(v,Q(1))&&k<40){ v=qm(v,p.r); k++; } const ev=qd(qsub(x,Q(1)),qsub(Q(1),p.r)), e=Math.floor(ev.p/ev.q)+1; return W_r17stat4(Q(k),[['the last week still above 1 is counted as the peak',k-1],['one week too many is counted',k+1],['the ratio is taken to fall by the same amount each week, not the same factor',e],['the week ratio is taken to hold, so the count is read as growing for good',null]]); },
  ln:(x,p,r)=>{ const a=[]; let v=x; while(!qlt(v,Q(1))&&a.length<12){ v=qm(v,p.r); a.push(qs(v)); } return 'ratios '+qs(x)+' → '+a.join(', ')+': below 1 after '+r; }});
/* fixed-share-fit: the same share kept each retelling, n retellings */
nl('17·stat4.kept',{cite:'the fixed-share-fit technique',mk:()=>pick([{s:Q(3,4),n:1},{s:Q(3,4),n:2},{s:Q(1,2),n:2},{s:Q(1,2),n:3},{s:Q(2,3),n:2},{s:Q(2,3),n:1}]),
  say:(p,x,nm)=>'a story holds '+nm+' details and each retelling keeps the same share, '+qs(p.s)+', of them; give the details to expect after '+p.n+' more retelling'+(p.n===1?'':'s'),
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=400?qm(x,PW_r17stat4(p.s,p.n)):null; },
  w:(x,p)=>W_r17stat4(qm(x,PW_r17stat4(p.s,p.n)),[['the same number of details is taken to be lost each time',qm(x,qsub(Q(1),qm(Q(p.n),qsub(Q(1),p.s))))],['the share lost is kept',qm(x,PW_r17stat4(qsub(Q(1),p.s),p.n))],['the share is applied once, whatever the retellings',p.n>1?qm(x,p.s):qm(x,qm(p.s,p.s))],['the share is multiplied by the retellings, not raised to them',qm(x,qm(p.s,Q(p.n)))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.s)+')'+(p.n===1?'':'^'+p.n)+' = '+r});
/* fixed-share-fit: a best line of log₂ count falling nm per step halves the count every 1/nm steps */
nl('17·stat4.halve',{cite:'the fixed-share-fit technique',mk:()=>({}),
  say:(p,x,nm)=>'the best line through the logs to base 2 of a count falls by '+nm+' each step; give the steps it takes to lose half',
  f:x=>qpos(x)&&qlt(x,Q(4))&&x.p<=12?qd(Q(1),x):null,
  w:x=>W_r17stat4(qd(Q(1),x),[['the fall per step is read as the steps',x],['the fall per step is doubled',qm(x,Q(2))],['the steps are halved, as if half were lost twice as fast',qd(Q(1),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'log₂ falls by 1 in 1 ÷ '+qs(x)+' = '+r+' steps'});
sd('17·stat4.counts','17·stat4','week ratios, details and slopes',()=>pick([pick([Q(5,2),Q(2),Q(8,5),Q(3),Q(3,2),Q(4)]),pick([40,36,24,16,32,12,48]),pick([Q(1,2),Q(1,3),Q(1,4),Q(2,5)])]));
//@st
const pos_r17stat4=a=>!!a&&a.p>0&&a.q>=1;
const OK_r17stat4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17stat4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17stat4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17stat4=v=>v&&v.q===1&&v.p>=1&&v.p<=99999;
/* same-share: a census count to the figure for year t, when the count T years later is r times it: P₀ × r^(t/T) */
T('17·stat4.fill','17·stat4','people','people','the same-share technique',
  (q,c)=>{ const C=pk([[4,5,10,2],[9,5,10,3],[8,10,30,2],[8,20,30,4],[16,10,40,2],[16,30,40,8],[4,10,20,2],[9,10,20,3]].filter(([r,t,T,k])=>P_r17stat4(q.v)&&P_r17stat4(qm(q.v,Q(r)))&&P_r17stat4(qm(q.v,Q(k)))&&P_r17stat4(qa(q.v,qm(q.v,Q((r-1)*t,T)))))); return C?{r:C[0],t:C[1],T:C[2],k:C[3]}:null; },
  p=>'that is a place’s count of people at one census; the next count, '+p.T+' years later, is '+p.r+' times it, and the count is taken to multiply by the same factor every year: find the figure for year '+p.t+' after the first count',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17stat4(qm(x,Q(p.k)),'people',[[qa(x,qm(x,Q((p.r-1)*p.t,p.T))),'a straight line is drawn between the two counts'],[qm(x,Q(p.r*p.t,p.T)),'the factor is multiplied by the share of the span, not raised to it'],[qm(x,Q(p.r)),'the later count is given'],[qm(x,Q((1+p.r),2)),'the two counts are averaged']]));
/* closing: the register's figure for year t to the closed figure, plus t/T of the closing miss */
T('17·stat4.close','17·stat4','people','people','the closing technique',
  (q,c)=>{ const C=pk([[4,10,1000],[5,10,600],[2,10,500],[3,10,2000],[6,10,1500],[8,10,500],[1,5,500],[2,5,1000]].filter(([t,T,m])=>P_r17stat4(q.v)&&qf(q.v)>=10*m&&qf(q.v)+m<=99999)); return C?{t:C[0],T:C[1],m:C[2]}:null; },
  p=>'that is the register’s running count of people in year '+p.t+' of a '+p.T+'-year span between two censuses; at the second census the full count came '+p.m.toLocaleString('en-US')+' above the register, and the miss is spread at an even pace: find the closed figure for year '+p.t,
  (p,x)=>qa(x,Q(p.m*p.t/p.T)),
  (p,x)=>V_r17stat4(qa(x,Q(p.m*p.t/p.T)),'people',[[qa(x,Q(p.m)),'the whole miss is put in that year'],[x,'the register is left as it is'],[qa(x,Q(p.m*(p.T-p.t)/p.T)),'the share of the span still to come is used']]),{par:1});
/* ratio-of-ratios: this week's new cases to next week's, times the last ratio times the ratio of ratios */
T('17·stat4.wave','17·stat4','people','people','the ratio-of-ratios technique',
  (q,c)=>{ const C=pk([[Q(5,2),Q(4,5)],[Q(2),Q(4,5)],[Q(8,5),Q(4,5)],[Q(3),Q(2,3)],[Q(2),Q(3,4)],[Q(4),Q(1,2)],[Q(5,4),Q(4,5)]].filter(([r,s])=>P_r17stat4(q.v)&&P_r17stat4(qm(q.v,qm(r,s)))&&P_r17stat4(qm(q.v,r))&&qf(q.v)<=20000)); return C?{r:C[0],s:C[1]}:null; },
  p=>'that is the people newly ill with a winter cold this week; this week’s count was '+qs(p.r)+' times last week’s, and the ratio of ratios holds steady at '+qs(p.s)+': find next week’s new cases',
  (p,x)=>qm(x,qm(p.r,p.s)),
  (p,x)=>V_r17stat4(qm(x,qm(p.r,p.s)),'people',[[qm(x,p.r),'the week ratio is taken to hold steady'],[qm(x,p.s),'the ratio of ratios is used as the week ratio'],[qm(x,qm(p.r,qm(p.s,p.s))),'the ratio is shrunk twice'],[qd(qm(x,p.r),p.s),'the ratio is divided by the ratio of ratios']]));
/* fall-off-distance: the distance over which a share halves to the distance where it meets the floor, h × log₂(start ÷ floor) */
T('17·stat4.floor','17·stat4','metres','metres','the fall-off-distance technique',
  (q,c)=>{ const k=pk([4,8,16,32,64].filter(k=>qf(q.v)>=1&&qf(q.v)*Math.log2(k)<=400&&OK_r17stat4(qm(q.v,Q(Math.round(Math.log2(k)))),'metres'))); return k?{k,n:Math.round(Math.log2(k))}:null; },
  p=>'that is the distance over which the share of pairs of desks whose people talk about work halves; at no distance the share is '+p.k+' times the floor the firm has chosen: find the distance at which the share meets the floor, in metres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r17stat4(qm(x,Q(p.n)),'metres',[[qm(x,Q(p.k)),'the factor itself is taken as the halvings'],[qm(x,Q(p.k,2)),'the factor is halved, not its log taken'],[qm(x,Q(p.n-1)),'one halving too few is counted'],[qm(x,Q(p.n+1)),'one halving too many is counted']]));
//@src
S('17·stat4.s_census','17·stat4','people','a town’s census count',()=>{ const n=pk([2000,3000,4000,5000,6000,8000,10000,12000,20000]), w=pk(WHO); return {v:Q(n),story:w+' looks up the census for a town near '+AT()+': '+n.toLocaleString('en-US')+' people.'}; });
