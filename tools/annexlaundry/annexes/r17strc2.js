/* 17·strc2 How Can a Straight Line on Log Paper Predict Long Life? (structural, rung 17). Techniques: steady-creep, heat-time,
   wire-life, three-factor. Numbers only from the page: creep rate as the pull to the power n, n about 4; the heat-time number is the
   kelvin temperature times C plus the base-ten log of the hours to breaking, C near 20; a wire's half-break time goes as one over the
   current per area squared, times a heat factor (2² = 4 at twice the current); the heat factor of the three-factor rule is one less
   the heat share to a power m (m = 1, 0.3 gives 0.7). Test temperatures, rates, heat factors and stresses are cases, picked so that
   every log comes out whole.
   The heat-time technique is linked only as a number link on the log of the hours: a station from hours to hours could take only 10,
   100 or 1,000 hours and hand on an amount that does not follow from the one it took, and the walk never dealt it.
   No link: the heat factor e to the power Q over R times a gap of one-over-temperatures is never rational, so the barrier energy and the
   wire's heat factor are given as cases, not found; the speed factor 1 + c ln r and the stretch factor with p = 0.36 are not exact. */
//@nl
const W3_r17strc2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r17strc2=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* steady-creep: the pull power n from the rate ratio when the pull is multiplied by 2 or 3 at one temperature */
nl('17·strc2.power',{cite:'the steady-creep technique',mk:()=>({b:pick([2,2,3])}),
  say:(p,x,nm)=>'at one temperature, multiplying the steady pull on a bar by '+p.b+' multiplies its steady creep rate by '+nm+'; the pull power is the log of the rate ratio over the log of the pull ratio: give the pull power',
  f:(x,p)=>{ let n=wh(x); if(!n||n<p.b*p.b) return null; let k=0; while(n%p.b===0){ n/=p.b; k++; } return n===1&&k<=7?Q(k):null; },
  w:(x,p)=>{ let n=wh(x), k=0; while(n%p.b===0){ n/=p.b; k++; } return W3_r17strc2(Q(k),[['the logs are turned over, the pull ratio’s over the rate ratio’s',Q(1,k)],['the rate ratio is divided by the pull ratio, not logged',qd(x,Q(p.b))],['the rate ratio itself is taken as the power',x],['one power too many is counted',k+1]]); },
  ln:(x,p,r)=>'ln '+qs(x)+' ÷ ln '+p.b+' = '+r});
/* steady-creep: a creep rate at one pull to the rate at a pull k times as big, the pull power n */
nl('17·strc2.rate',{cite:'the steady-creep technique',mk:()=>pick([{k:Q(2),n:4},{k:Q(2),n:3},{k:Q(1,2),n:3},{k:Q(1,2),n:2},{k:Q(3),n:2},{k:Q(2),n:2}]),
  say:(p,x,nm)=>'a bar creeps at a steady rate of '+nm+' millionths of its length an hour, and the rate goes as the pull to the power '+p.n+'; give the rate at '+(qe(p.k,Q(1,2))?'half the pull':p.k.p+' times the pull')+', same temperature, in millionths an hour',
  f:(x,p)=>qpos(x)?ok_r17strc2(qm(x,qpow(p.k,p.n))):null,
  w:(x,p)=>W3_r17strc2(qm(x,qpow(p.k,p.n)),[['the rate is taken to go as the pull',qm(x,p.k)],['the power is multiplied in, not raised to',qm(x,qm(p.k,Q(p.n)))],['the pull ratio is turned over',qd(x,qpow(p.k,p.n))],['the power is taken one too small',qm(x,qpow(p.k,p.n-1))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' to the power '+p.n+' = '+r});
/* heat-time: the base-ten log of the hours to break at one kelvin temperature to the log at another, same pull, C = 20 */
const HT_r17strc2={1:[[924,882],[966,882]],2:[[960,880],[920,880]],3:[[960,920],[1000,920]],4:[[1000,960],[1040,960]]};
nl('17·strc2.logt',{cite:'the heat-time technique',mk:()=>({v:pick([0,1])}),
  say:(p,x,nm)=>{ const c=(HT_r17strc2[wh(x)]||[[1000,960],[1000,960]])[p.v]; return 'a bar breaks after 10 to the power '+nm+' hours at '+c[0]+' K, and tests at one pull share one heat-time number, the kelvin temperature times 20 plus the base-ten log of the hours: give the base-ten log of the hours to break at '+c[1]+' K'; },
  f:(x,p)=>{ const n=wh(x); const c=HT_r17strc2[n]; if(!c) return null; const [a,b]=c[p.v], y=a*(20+n)/b-20; return Number.isInteger(y)&&y>0?Q(y):null; },
  w:(x,p)=>{ const n=wh(x), [a,b]=HT_r17strc2[n][p.v], y=a*(20+n)/b-20; return W3_r17strc2(Q(y),[['the temperatures are read in degrees Celsius, not kelvin',qsub(qd(Q((a-273)*(20+n)),Q(b-273)),Q(20))],['the 20 is left out, so the log is scaled by the temperatures alone',Q(a*n,b)],['the temperatures are turned over',qsub(qd(Q(b*(20+n)),Q(a)),Q(20))],['the hours are taken not to change with heat',x],['the 20 is not taken off at the end',y+20]]); },
  ln:(x,p,r)=>{ const [a,b]=HT_r17strc2[wh(x)][p.v]; return a+' × (20 + '+qs(x)+') ÷ '+b+' − 20 = '+r; }});
sd('17·strc2.counts','17·strc2','rate ratios, rates and logs of hours',()=>pick([pick([4,8,16,9,27,81]),pick([5,10,20,40]),pick([1,2,3,4])]));
//@st
const OK_r17strc2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.p/v.q<=99999; };
const V_r17strc2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17strc2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17strc2=(a,b)=>qa(a,qn(b));
/* wire-life: hours to half-break in a hot test at k times the current per area, to hours in use, (k)² times a heat factor */
T('17·strc2.wire','17·strc2','hours','hours','the wire-life technique',
  q=>{ const C=pk([[2,10],[2,20],[2,50],[3,10],[2,25],[3,20]].filter(([k,h])=>OK_r17strc2(qm(q.v,Q(k*k*h)),'hours')&&qf(q.v)*k*k*h<=90000)); return C?{k:C[0],h:C[1]}:null; },
  p=>'that is the time by which half of a batch of chip wires break in a hot oven test run at '+p.k+' times the current per area of use; the half-break time goes as one over the current per area squared, and the cooler running in use is worth a factor of '+p.h+' on its own: find the half-break time in use, in hours',
  (p,x)=>qm(x,Q(p.k*p.k*p.h)),
  (p,x)=>V_r17strc2(qm(x,Q(p.k*p.k*p.h)),'hours',[[qm(x,Q(p.k*p.h)),'the time is taken to go as one over the current, not its square'],[qm(x,Q(p.h)),'the current is left out'],[qm(x,Q(p.k*p.k)),'the heat factor is left out'],[qm(x,Q(p.h,p.k*p.k)),'the current factor is turned over']]));
/* three-factor: a flow stress at room heat to the flow stress at a heat share h, times one less h to the power m */
T('17·strc2.hot','17·strc2','megapascals','megapascals','the three-factor technique',
  q=>{ const C=pk([[Q(3,10),1],[Q(1,2),1],[Q(1,2),2],[Q(1,4),1],[Q(1,5),1],[Q(2,5),1],[Q(1,3),2]].filter(([h,m])=>OK_r17strc2(qm(q.v,sub_r17strc2(Q(1),m===2?qm(h,h):h)),'megapascals')&&qf(q.v)<=2000)); return C?{h:C[0],m:C[1]}:null; },
  p=>'that is a metal’s flow stress at room heat, for a given stretch and speed; its heat factor is one less the heat share'+(p.m===2?' squared':'')+', and here the metal is at a heat share of '+qs(p.h)+': find its flow stress there, same stretch and speed, in megapascals',
  (p,x)=>qm(x,sub_r17strc2(Q(1),p.m===2?qm(p.h,p.h):p.h)),
  (p,x)=>V_r17strc2(qm(x,sub_r17strc2(Q(1),p.m===2?qm(p.h,p.h):p.h)),'megapascals',[[qm(x,p.h),'the heat share itself is multiplied in, not one less it'],[qm(x,sub_r17strc2(Q(1),p.m===2?p.h:qm(p.h,p.h))),p.m===2?'the power is left off':'the heat share is squared'],[qd(x,sub_r17strc2(Q(1),p.m===2?qm(p.h,p.h):p.h)),'the stress is divided by the heat factor, as if heat hardened it'],[qm(x,sub_r17strc2(Q(1),qm(Q(2),p.h))),'the power is multiplied in, not raised to']]));
//@src
S('17·strc2.s_oven','17·strc2','hours','an oven test of chip wires',()=>{ const n=pk([10,40,100,100,200,500]), w=pk(WHO); return {v:Q(n),story:w+' runs chip wires in a hot oven test at '+AT()+': half of them have broken after '+n+' hours.'}; });
S('17·strc2.s_flow','17·strc2','megapascals','a steel’s flow stress',()=>{ const n=pk([400,500,600,700,800]), w=pk(WHO); return {v:Q(n),story:w+' measures the flow stress of a steel in a slow test at room heat at '+AT()+': '+n+' megapascals.'}; });
