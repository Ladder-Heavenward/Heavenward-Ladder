/* 17·eng9 Why Does a Rope Around a Post Hold a Ship? (design methods, rung 17). Techniques: wrap, post, band, belt.
   Numbers only from the page: each equal stretch of wrap multiplies the hold by the same factor, n half turns giving one half turn's
   factor to the power n (2.5 a half turn on the page); the turns needed are the log of the ratio over the log of one half turn's,
   rounded up; a band's rubbing the self-tightening way is the lever's pull times (F − 1); a belt drives at most its slack-side pull
   times (f^m − 1), m the least wrap. Factors, wraps and pulls are cases, whole half turns only so the powers stay exact. */
//@nl
const W3_r17eng9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* wrap: n half turns give one half turn's factor to the power n */
nl('17·eng9.factor',{cite:'the wrap technique',mk:()=>({f:pick([Q(2),Q(3),Q(5,2)])}),
  say:(p,x,nm)=>'each half turn of rope round a post multiplies the pull it can hold by '+qs(p.f)+'; give the hold factor of '+nm+' half turns',
  f:(x,p)=>{ const n=wh(x); if(!(n>=2)||n>8) return null; const r=qpow(p.f,n); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17eng9(qpow(p.f,wh(x)),[['the factors are added, not multiplied',qm(p.f,x)],['one half turn too few is counted',qpow(p.f,wh(x)-1)],['the half turns are counted as whole turns',qpow(p.f,2*wh(x))],['one is added for each half turn',qa(p.f,qa(x,Q(-1)))]]),
  ln:(x,p,r)=>qs(p.f)+' to the power '+qs(x)+' = '+r});
/* wrap: the fewest half turns whose factor reaches the hold factor needed, rounded up */
nl('17·eng9.turns',{cite:'the wrap technique',mk:()=>({f:pick([Q(2),Q(3),Q(5,2)])}),
  say:(p,x,nm)=>'a post must hold a load '+nm+' times the pull in the hand, and each half turn of rope multiplies the hold by '+qs(p.f)+'; give the fewest half turns that hold it',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(1),x)||qlt(Q(5000),x)) return null; let n=0, v=Q(1); while(qlt(v,x)&&n<30){ v=qm(v,p.f); n++; } return n>=2?Q(n):null; },
  w:(x,p)=>{ let n=0, v=Q(1); while(qlt(v,x)&&n<30){ v=qm(v,p.f); n++; } return W3_r17eng9(Q(n),[['the log is rounded down, so the load slips',n-1],['the ratio is divided by the factor, as if each half turn added it',Math.ceil(x.p/x.q/(p.f.p/p.f.q))],['whole turns are counted, not half turns',Math.ceil(n/2)],['one more half turn is added for the knot',n+1]]); },
  ln:(x,p,r)=>'log '+qs(x)+' ÷ log '+qs(p.f)+', rounded up = '+r});
sd('17·eng9.counts','17·eng9','half turns and hold factors',()=>pick([2,3,4,5,6,20,39,100,250,500,1000]));
//@st
const OK_r17eng9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return qf(v)<=9999&&(v.q===1||qf(v)*v.q<=99999); };
const V_r17eng9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17eng9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r17eng9=(r,u,c)=>OK_r17eng9(r,u)&&V_r17eng9(r,u,c).length>=3;
const qpw_r17eng9=(f,n)=>{ let v=Q(1); for(let i=0;i<n;i++) v=qm(v,f); return v; };
/* wrap: newtons on the free end to the newtons a wrap of n half turns can hold, f to the power n */
T('17·eng9.wrap','17·eng9','newtons','newtons','the wrap technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const C=pk([[Q(2),2],[Q(2),3],[Q(3),2],[Q(5,2),1],[Q(5,2),2],[Q(5,2),3],[Q(2),4]].filter(([f,n])=>G_r17eng9(qm(q.v,qpw_r17eng9(f,n)),'newtons',[[qm(q.v,qm(f,Q(n))),''],[qm(q.v,qpw_r17eng9(f,n-1)),''],[qm(q.v,qpw_r17eng9(f,2*n)),''],[qd(q.v,qpw_r17eng9(f,n)),'']]))); return C?{f:C[0],n:C[1]}:null; },
  p=>'that is the pull on the free end of a rope taken '+p.n+(p.n===1?' half turn':' half turns')+' round a fixed post, and each half turn multiplies what it can hold by '+qs(p.f)+': find the most the load side can pull, in newtons',
  (p,x)=>qm(x,qpw_r17eng9(p.f,p.n)),
  (p,x)=>V_r17eng9(qm(x,qpw_r17eng9(p.f,p.n)),'newtons',[[qm(x,qm(p.f,Q(p.n))),'the factors are added up, not multiplied'],[qm(x,qpw_r17eng9(p.f,p.n-1)),'one half turn too few is counted'],[qm(x,qpw_r17eng9(p.f,2*p.n)),'the half turns are counted as whole turns'],[qd(x,qpw_r17eng9(p.f,p.n)),'the post is taken to divide the pull']]));
/* post: newtons of load to the newtons the hand must give, the load over the hold factor */
T('17·eng9.post','17·eng9','newtons','newtons','the post technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const C=pk([[Q(2),2],[Q(2),3],[Q(3),2],[Q(5,2),2],[Q(5,2),4],[Q(2),4],[Q(3),3]].filter(([f,n])=>G_r17eng9(qd(q.v,qpw_r17eng9(f,n)),'newtons',[[qd(q.v,qm(f,Q(n))),''],[qd(q.v,qpw_r17eng9(f,n-1)),''],[qm(q.v,qpw_r17eng9(f,n)),''],[qd(q.v,qpw_r17eng9(f,n+1)),'']]))); return C?{f:C[0],n:C[1]}:null; },
  p=>'that is the pull of a load on a rope taken '+p.n+' half turns round a fixed post, and each half turn multiplies what the rope can hold by '+qs(p.f)+'; the post takes the rest: find the least pull the hand must give, in newtons',
  (p,x)=>qd(x,qpw_r17eng9(p.f,p.n)),
  (p,x)=>V_r17eng9(qd(x,qpw_r17eng9(p.f,p.n)),'newtons',[[qd(x,qm(p.f,Q(p.n))),'the factors are added up, not multiplied'],[qd(x,qpw_r17eng9(p.f,p.n-1)),'one half turn too few is counted'],[qm(x,qpw_r17eng9(p.f,p.n)),'the load is multiplied, not divided'],[qd(x,qpw_r17eng9(p.f,p.n+1)),'one half turn too many is counted']]));
/* band: newtons of lever pull on the slack end to newtons of rubbing on the drum, the self-tightening way: pull × (F − 1) */
T('17·eng9.band','17·eng9','newtons','newtons','the band technique',
  q=>{ if(!(q.v.p>0)) return null; const F=pk([3,4,5,6].filter(F=>G_r17eng9(qm(q.v,Q(F-1)),'newtons',[[qm(q.v,Q(F)),''],[qm(q.v,Q(F-1,F)),''],[qd(q.v,Q(F)),''],[qm(q.v,Q(F+1)),'']]))); return F?{F}:null; },
  p=>'that is the lever’s pull on the slack end of a band brake whose wrap has a hold factor of '+p.F+', and the drum turns the self-tightening way, dragging the band toward its fixed end; the rubbing is the tight-side pull less the slack-side pull: find the rubbing on the drum, in newtons',
  (p,x)=>qm(x,Q(p.F-1)),
  (p,x)=>V_r17eng9(qm(x,Q(p.F-1)),'newtons',[[qm(x,Q(p.F)),'the tight-side pull is given, not the rubbing'],[qm(x,Q(p.F-1,p.F)),'the other way round is worked, the lever’s end taken as the tight side'],[qd(x,Q(p.F)),'the pull is divided by the hold factor'],[qm(x,Q(p.F+1)),'the two sides’ pulls are added']]));
/* belt: newtons of slack-side pull to the most a belt can drive, slack × (f^m − 1), m the least wrap */
T('17·eng9.belt','17·eng9','newtons','newtons','the belt technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const C=pk([[Q(5,2),1,2],[Q(5,2),1,3],[Q(5,2),2,3],[Q(2),2,3],[Q(3),1,2],[Q(2),3,4]].filter(([f,m,M])=>G_r17eng9(qm(q.v,qa(qpw_r17eng9(f,m),Q(-1))),'newtons',[[qm(q.v,qa(qpw_r17eng9(f,M),Q(-1))),''],[qm(q.v,qpw_r17eng9(f,m)),''],[qm(q.v,qm(qa(f,Q(-1)),Q(m))),''],[qm(q.v,qa(qpw_r17eng9(f,m+M),Q(-1))),'']]))); return C?{f:C[0],m:C[1],M:C[2]}:null; },
  p=>'that is the slack-side pull of a flat belt with '+p.m+(p.m===1?' half turn':' half turns')+' of wrap on its small pulley and '+p.M+' on its large one, each half turn multiplying the grip by '+qs(p.f)+'; it drives the tight side less the slack side: find the most it can drive, in newtons',
  (p,x)=>qm(x,qa(qpw_r17eng9(p.f,p.m),Q(-1))),
  (p,x)=>V_r17eng9(qm(x,qa(qpw_r17eng9(p.f,p.m),Q(-1))),'newtons',[[qm(x,qa(qpw_r17eng9(p.f,p.M),Q(-1))),'the large pulley’s wrap is used, though the belt slips first on the small one'],[qm(x,qpw_r17eng9(p.f,p.m)),'the tight side is given, not the tight side less the slack'],[qm(x,qm(qa(p.f,Q(-1)),Q(p.m))),'the half turns multiply one less than the factor, not the factor itself'],[qm(x,qa(qpw_r17eng9(p.f,p.m+p.M),Q(-1))),'the two pulleys’ wraps are added']]));
//@src
S('17·eng9.s_hand','17·eng9','newtons','a pull in the hand',()=>{ const n=pk([50,80,100,150,200]), w=pk(WHO); return {v:Q(n),story:w+' holds the free end of a mooring line at '+AT()+' with a pull of '+n+' newtons.'}; });
S('17·eng9.s_load','17·eng9','newtons','a load on a line',()=>{ const n=pk([1000,2000,4000,5000,8000]), w=pk(WHO); return {v:Q(n),story:w+' reads the pull of a boat on its line at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
