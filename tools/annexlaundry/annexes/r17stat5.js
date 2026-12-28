/* 17·stat5 How Long Is the Long Tail? (statistics, rung 17). Techniques: rank-plot, size-count, band-power, tail-power, tail-check.
   Numbers only from the page: a rank plot falls by the log of the top count less the log of the bottom over the ranks between
   (2.48 over 7); craters at least D km fall as D to the −2 (400, 100, 25 at 1, 2, 4 km), a curve with the same slope and a
   quarter of the height marks a surface open about a quarter as long; inside a band the number at least x falls as x to the −θ,
   so the value with N above it is m (N₀/N)^(1/θ); an open top band from m has mean θm/(θ − 1); the most likely tail power is
   n over the sum of the logs of each reading over the start, the density's power one more, trusted to about â/√n.
   Band counts whose ratio is a perfect square (θ = 2) and sums of logs are cases, so the roots come out exact.
   No link: the tail-check technique compares estimates from several tail starts and highest likelihoods, a judgement on many
   numbers at once, not a step from one amount to another. */
//@nl
const W_r17stat5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* rank-plot: the fall per rank, the log drop from the commonest to the rarest kind over the ranks between */
nl('17·stat5.fall',{cite:'the rank-plot technique',mk:()=>({K:pick([3,4,5,6,8,9])}),
  say:(p,x,nm)=>'a wood has '+p.K+' kinds of tree, and on the log ruler the commonest kind’s count stands '+nm+' above the rarest’s; give the rank plot’s fall per rank',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))?qd(x,Q(p.K-1)):null,
  w:(x,p)=>W_r17stat5(qd(x,Q(p.K-1)),[['the drop is shared over the kinds, not the steps between ranks',qd(x,Q(p.K))],['the drop is given whole',x],['the drop is multiplied by the steps',qm(x,Q(p.K-1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.K+' − 1) = '+r});
/* size-count: craters at least D km fall as D to the −2, so each doubling of D leaves a quarter */
nl('17·stat5.craters',{cite:'the size-count technique',mk:()=>({j:pick([1,2,3])}),
  say:(p,x,nm)=>'on a patch of the Moon, craters at least 1 km across number '+nm+' per square kilometre, and the count at least each size falls as the size to the power −2; give the number per square kilometre at least '+Math.pow(2,p.j)+' km across',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qd(x,Q(Math.pow(4,p.j))):null,
  w:(x,p)=>W_r17stat5(qd(x,Q(Math.pow(4,p.j))),[['the slope is taken as −1',qd(x,Q(Math.pow(2,p.j)))],['the count is taken to grow with size',qm(x,Q(Math.pow(4,p.j)))],['the size is squared and then halved, not squared',qd(x,Q(Math.pow(4,p.j)/2))],['the power is multiplied by the size, not raised to it',qd(x,Q(2*Math.pow(2,p.j)))]]),
  ln:(x,p,r)=>qs(x)+' × '+Math.pow(2,p.j)+'^(−2) = '+qs(x)+' ÷ '+Math.pow(4,p.j)+' = '+r});
/* size-count: the same slope at a lower height, so the surface has been open that share as long */
nl('17·stat5.younger',{cite:'the size-count technique',mk:()=>({k:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'craters at least 1 km across number '+nm+' per square kilometre on an older surface and '+p.k+' on a younger one, with the same slope on log paper; craters land at a steady rate: give the younger surface’s time open as a share of the older’s',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),x)&&qlt(x,Q(100))?qd(Q(p.k),x):null,
  w:(x,p)=>W_r17stat5(qd(Q(p.k),x),[['the share is turned over',qd(x,Q(p.k))],['the lower curve is read as smaller craters, the same age, so a share of 1',1],['the gap in height is given, not the share',qsub(x,Q(p.k))],['the share is squared, as for the slope',qm(qd(Q(p.k),x),qd(Q(p.k),x))]]),
  ln:(x,p,r)=>p.k+' ÷ '+qs(x)+' = '+r});
/* tail-power: the most likely power, the readings over the sum of the logs of each over the tail start */
nl('17·stat5.tail',{cite:'the tail-power technique',mk:()=>({n:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>p.n+' towns are at least a tail start, and the logs of each town’s size over the start add to '+nm+'; give the most likely power a of the tail',
  f:(x,p)=>qpos(x)&&qlt(x,Q(40))?qd(Q(p.n),x):null,
  w:(x,p)=>W_r17stat5(qd(Q(p.n),x),[['the sum is put over the count',qd(x,Q(p.n))],['the density’s power, one more, is given',qa(Q(1),qd(Q(p.n),x))],['one town fewer is counted',qd(Q(p.n-1),x)]]),
  ln:(x,p,r)=>'â = '+p.n+' ÷ '+qs(x)+' = '+r});
/* tail-power: the density's power is one more than the power of the share at least x */
nl('17·stat5.density',{cite:'the tail-power technique',mk:()=>({}),
  say:(p,x,nm)=>'the share of towns at least each size falls as one over the size to the power '+nm+'; give the power the density falls as, its size',
  f:x=>qpos(x)&&qlt(x,Q(10))?qa(x,Q(1)):null,
  w:x=>W_r17stat5(qa(x,Q(1)),[['the share’s power is used for the density',x],['one is taken off, not added',qsub(x,Q(1))],['the power is doubled',qm(x,Q(2))]]),
  ln:(x,p,r)=>'1 + '+qs(x)+' = '+r});
/* tail-power: how far to trust it, â over the square root of the number of readings */
nl('17·stat5.trust',{cite:'the tail-power technique',mk:()=>({n:pick([4,9,16,25,36])}),
  say:(p,x,nm)=>'the most likely tail power from '+p.n+' towns is '+nm+'; give how far to trust it, the power over the square root of the number of towns',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))?qd(x,Q(Math.sqrt(p.n))):null,
  w:(x,p)=>W_r17stat5(qd(x,Q(Math.sqrt(p.n))),[['the power is divided by the towns, not their square root',qd(x,Q(p.n))],['the power is multiplied by the square root',qm(x,Q(Math.sqrt(p.n)))],['the square root is taken of the power too',null]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+p.n+' = '+qs(x)+' ÷ '+Math.sqrt(p.n)+' = '+r});
sd('17·stat5.counts','17·stat5','log drops, crater counts, sums of logs and powers',()=>pick([pick([2,3,4,6,Q(3,2),Q(5,2)]),pick([4,8,16,12,24]),pick([5,6,8,10,Q(5,2),Q(4,3)])]));
//@st
const pos_r17stat5=a=>!!a&&a.p>0&&a.q>=1;
const OK_r17stat5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17stat5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17stat5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* band-power: a band's lower edge m to the value with b households above it, m (a/b)^(1/2) with the power 2 fitted through the edges */
T('17·stat5.band','17·stat5','thousand dollars','thousand dollars','the band-power technique',
  (q,c)=>{ const C=pk([[900,400,3,2],[400,100,2,1],[1600,900,4,3],[900,100,3,1],[2500,1600,5,4],[400,225,4,3]].filter(([a,b,s,t])=>pos_r17stat5(q.v)&&qf(q.v)<=200&&nice(qm(q.v,Q(s,t))))); return C?{a:C[0],b:C[1],s:C[2],t:C[3]}:null; },
  p=>'that is the lower edge of a band of yearly incomes; '+p.a.toLocaleString('en-US')+' households earn at least that, and fitted through the band’s two edges the number at least x falls as x to the power −2: find the income in the band with '+p.b.toLocaleString('en-US')+' households at least it, in thousands of dollars',
  (p,x)=>qm(x,Q(p.s,p.t)),
  (p,x)=>V_r17stat5(qm(x,Q(p.s,p.t)),'thousand dollars',[[qm(x,Q(p.a,p.b)),'the power is taken as 1'],[qm(x,Q(p.t,p.s)),'the counts are turned over'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the counts’ ratio is squared, not square-rooted'],[qa(x,Q(p.s,p.t)),'the factor is added to the edge']]));
/* band-power: the lower edge of an open top band to the band's mean, θm/(θ − 1) */
T('17·stat5.open','17·stat5','thousand dollars','thousand dollars','the band-power technique',
  (q,c)=>{ const t=pk([Q(2),Q(3),Q(3,2),Q(5,2),Q(4),Q(5)].filter(t=>pos_r17stat5(q.v)&&qf(q.v)<=200&&nice(qd(qm(t,q.v),qa(t,Q(-1)))))); return t?{t}:null; },
  p=>'that is the lower edge of the open top band of yearly incomes, with no upper edge; inside it the number at least x falls as x to the power −'+qs(p.t)+': find the band’s mean income, θ times the edge over θ − 1, in thousands of dollars',
  (p,x)=>qd(qm(p.t,x),qa(p.t,Q(-1))),
  (p,x)=>V_r17stat5(qd(qm(p.t,x),qa(p.t,Q(-1))),'thousand dollars',[[qm(p.t,x),'the edge is multiplied by θ and not divided'],[qd(x,qa(p.t,Q(-1))),'θ is left off the top'],[qd(qm(qa(p.t,Q(-1)),x),p.t),'the fraction is turned over'],[qd(qm(p.t,x),qa(p.t,Q(1))),'θ + 1 is put below']]));
//@src
S('17·stat5.s_band','17·stat5','thousand dollars','the lower edge of an income band',()=>{ const n=pk([20,30,40,50,60,80,90]), w=pk(WHO); return {v:Q(n),story:w+' reads a town’s report of household incomes at '+AT()+': one band starts at '+n+' thousand dollars a year.'}; });
