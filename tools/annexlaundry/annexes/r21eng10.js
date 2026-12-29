/* 21·eng10 How Does a Winding Path Sort What Passes? (engineering, rung 21). Techniques: line-of-sight, light-trap, turn-catch,
   sorted-path. Numbers only from the page: a slot w wide and L deep passes lines of slope up to w/L (2 cm by 10 cm: 0.2); a wall's
   keep 1/10, n bounces leaving (1/10)ⁿ; the pull asked v²/r (10 m/s, 0.5 m: 200, a turning limit of 500); bends in series each
   letting through 1/2 leave (1/2)ⁿ; a round passage's wall share 2/r (1 mm: 2, 0.25 mm: 8). Other sizes are made-up cases.
   No link: the wedge's count of bounces, π over its opening, carries π (and with the opening given as a share of π it hands the
   count back unchanged). */
//@nl
const W3_r21eng10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const pw_r21eng10=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
/* line-of-sight: a straight slot passes every straight line whose slope is at most its width over its depth */
nl('21·eng10.slant',{cite:'the line-of-sight technique',mk:()=>({L:pick([5,8,10,12,20])}),
  say:(p,x,nm)=>'a straight slot through a wall is '+nm+' cm wide and '+p.L+' cm deep; give the slope, the tangent of the angle, of the steepest straight line that passes through it',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.L))?qd(x,Q(p.L)):null,
  w:(x,p)=>W3_r21eng10(qd(x,Q(p.L)),[['the depth is set over the width',qd(Q(p.L),x)],['only half the width is taken, as if the line started from the middle',qd(x,Q(2*p.L))],['the width and depth are added below the line',qd(x,qa(x,Q(p.L)))]]),
  ln:(x,p,r)=>'tan θ = w ÷ L = '+qs(x)+' ÷ '+p.L+' = '+r});
/* light-trap: each bounce keeps only the wall's share, so n bounces leave that share to the power n */
nl('21·eng10.trap',{cite:'the light-trap technique',mk:()=>pick([{k:2,n:2},{k:2,n:3},{k:10,n:2},{k:10,n:3},{k:4,n:2},{k:3,n:2}]),
  say:(p,x,nm)=>'a beam of '+nm+' milliwatts goes into a dark trap whose walls each throw back 1/'+p.k+' of the light striking them; give the milliwatts that come back out after '+p.n+' bounces',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.pow(p.k,p.n))):null,
  w:(x,p)=>W3_r21eng10(qd(x,Q(Math.pow(p.k,p.n))),[['the shares are added, not multiplied',qd(x,Q(p.k*p.n))],['only one bounce is counted',qd(x,Q(p.k))],['the light lost is given, not the light left',qsub(x,qd(x,Q(Math.pow(p.k,p.n))))]]),
  ln:(x,p,r)=>qs(x)+' × (1/'+p.k+')'+(p.n===2?'²':'³')+' = '+r});
/* turn-catch: going round a bend of radius r at speed v asks a pull of v² over r for each kilogram */
nl('21·eng10.pull',{cite:'the turn-catch technique',mk:()=>({r:pick([Q(1,2),Q(1,4),Q(1),Q(2),Q(1,10)])}),
  say:(p,x,nm)=>'gas carrying fine drops goes round a bend of radius '+qs(p.r).replace('1/2','0.5').replace('1/4','0.25').replace('1/10','0.1')+' m at '+nm+' metres a second; give the pull asked of each drop, in newtons for each kilogram of it',
  f:(x,p)=>qpos(x)?qd(qm(x,x),p.r):null,
  w:(x,p)=>W3_r21eng10(qd(qm(x,x),p.r),[['the speed is not squared',qd(x,p.r)],['the radius multiplies instead of divides',qm(qm(x,x),p.r)],['the speed is doubled, not squared',qd(qm(x,Q(2)),p.r)]]),
  ln:(x,p,r)=>qs(x)+'² ÷ '+qs(p.r)+' = '+r});
/* turn-catch: n bends in series, each letting through a share s, leave sⁿ */
nl('21·eng10.series',{cite:'the turn-catch technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a stream passes '+nm+' baffled bends in series, each letting through 1/'+p.k+' of the drops that reach it; give the share of the drops that gets through them all',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&Math.pow(p.k,n)<=12?Q(1,Math.pow(p.k,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r21eng10(Q(1,Math.pow(p.k,n)),[['the shares are added',Q(n,p.k)],['each bend is taken to take off the same share of the first amount',n<p.k?Q(p.k-n,p.k):null],['the bends are multiplied into the bottom number, not raised',Q(1,p.k*n)],['only the last bend is counted',Q(1,p.k)]]); },
  ln:(x,p,r)=>'(1/'+p.k+')^'+qs(x)+' = '+r});
/* sorted-path: a round passage's wall share, its wall's area over its gas's volume, is 2 over its radius */
nl('21·eng10.wall',{cite:'the sorted-path technique',mk:()=>({}),
  say:(p,x,nm)=>'a mesh splits a stream into round passages of radius '+nm+' mm; give each passage’s wall share, its wall’s area over the volume of gas it holds, per mm',
  f:x=>qlt(Q(1,20),x)&&qlt(x,Q(21))?qd(Q(2),x):null,
  w:x=>W3_r21eng10(qd(Q(2),x),[['the rolled strip is taken as π r wide, not 2π r',qd(Q(1),x)],['the share is turned over',qd(x,Q(2))],['the radius is squared on the wall as well',qd(Q(2),qm(x,x))]]),
  ln:(x,p,r)=>'2πrL ÷ (πr²L) = 2 ÷ '+qs(x)+' = '+r});
sd('21·eng10.sizes','21·eng10','slot widths, bounces, speeds and radii',()=>pick([pick([1,2,3,4]),pick([2,3]),pick([5,10,20]),pick([Q(1,4),Q(1,2),Q(1),Q(2)])]));
//@st
const OK_r21eng10=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={metres:[-9,3]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r21eng10=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng10(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* turn-catch: a stream at speed v sends to the wall every drop whose turning limit is below v²/r, so the bend's radius may be at most v² over that limit */
T('21·eng10.bend','21·eng10','metres a second','metres','the turn-catch technique',
  (q,c)=>{ const L=pk([200,500,1000,2000].filter(L=>qf(q.v)<=60&&OK_r21eng10(qd(qm(q.v,q.v),Q(L)),'metres')&&qf(qd(qm(q.v,q.v),Q(L)))<=5)); return L?{L}:null; },
  p=>'that is the speed of gas through a baffled bend, and the drops to be caught have a turning limit of '+p.L+' newtons for each kilogram; the bend asks a pull of v² over r, and a drop meets the wall when that is more than its limit: find the largest radius of bend that still catches them, in metres',
  (p,x)=>qd(qm(x,x),Q(p.L)),
  (p,x)=>V_r21eng10(qd(qm(x,x),Q(p.L)),'metres',[[qd(x,Q(p.L)),'the speed is not squared'],[qd(Q(p.L),qm(x,x)),'the limit is set over the speed squared'],[qd(qm(x,x),Q(2*p.L)),'the bend is taken to need twice the limit']]));
//@src
S('21·eng10.s_gas','21·eng10','metres a second','gas through a separator',()=>{ const n=pk([5,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' measures the gas leaving an evaporator through its baffles at '+AT()+': '+n+' metres a second.'}; });
