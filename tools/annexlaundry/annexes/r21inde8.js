/* 21·inde8 How Does a Shaking Bowl Line Parts Up? (industrial engineering, rung 21). Techniques: shaking-bowl, throw, tooling,
   feed-rate, feeder-choice, escapement. Numbers only from the page: the track shakes a sin ωt along a line at β to it, split into
   a cos β along and a sin β across (21b5); the across part's peak acceleration is a ω² sin β, set against g cos α; top speed along a ω cos β;
   feed F = η v/L (0.6 × 30/20 = 0.9 caps a second, 54 a minute); a spinning disc's wall pushes ω² r for each kilogram; on a chute at α the
   pull on is mg sin α and the rub μ mg cos α (α = 30°, μ = 0.3); a gate cycle of 0.25 s gives 240 a minute. Shake angles and chute
   angles are cases taken at sines of 3/5, 4/5 and 1/2 so the splits come out exact; other speeds, shares and lengths are cases.
   No link: the shaking-bowl technique says how a bowl is built, with nothing to compute; the throw number needs g cos α at 3° and
   ω = 2π × 100, never exact (its split of the shake is linked); the tooling technique sorts poses with no amount (its share is
   carried by the feed-rate link). */
//@nl
const W_r21inde8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* feed-rate: parts a minute = 60 × share passing × speed ÷ length a part takes up */
nl('21·inde8.feed',{cite:'the feed-rate technique',mk:()=>Object.assign({},pick([{e:Q(3,5),es:'0.6'},{e:Q(1,2),es:'half'},{e:Q(3,4),es:'three quarters'},{e:Q(2,5),es:'0.4'}]),{L:pick([10,15,20,25,30,40])}),
  say:(p,x,nm)=>'parts move up a feeder track at '+nm+' mm a second, each taking up '+p.L+' mm with its gap, and '+p.es+' of them reach the gates in the pose that passes; give the parts a minute that come out',
  f:(x,p)=>qpos(x)&&x.p<=600?qm(qm(Q(60),p.e),qd(x,Q(p.L))):null,
  w:(x,p)=>W_r21inde8(qm(qm(Q(60),p.e),qd(x,Q(p.L))),[['the share that passes the gates is left out',qm(Q(60),qd(x,Q(p.L)))],['the parts a second are given, not a minute',qm(p.e,qd(x,Q(p.L)))],['the length is multiplied by the speed',qm(qm(Q(60),p.e),qm(x,Q(p.L)))],['the share is taken as what fails, not what passes',qm(qm(Q(60),qa(Q(1),qn(p.e))),qd(x,Q(p.L)))]]),
  ln:(x,p,r)=>'60 × '+qs(p.e)+' × '+qs(x)+' ÷ '+p.L+' = '+r});
/* tooling share into feed: gates in a row each keep a share, and the shares multiply */
nl('21·inde8.gates',{cite:'the feed-rate technique',mk:()=>pick([{e:Q(1,2),es:'half'},{e:Q(3,4),es:'three quarters'},{e:Q(2,3),es:'two thirds'},{e:Q(4,5),es:'four fifths'}]),
  say:(p,x,nm)=>'parts reach a row of gates at '+nm+' a minute; the first gate passes '+p.es+' of them and a second, not tied to it, passes half of those; give the parts a minute that get through both',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p<=999?qm(x,qm(p.e,Q(1,2))):null,
  w:(x,p)=>W_r21inde8(qm(x,qm(p.e,Q(1,2))),[['only the first gate is counted',qm(x,p.e)],['the two shares are added',qm(x,qa(p.e,Q(1,2)))],['only the second gate is counted',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.e)+' × 1/2 = '+r});
/* escapement: a gate cycle of t seconds lets one part go each cycle, 60/t a minute */
nl('21·inde8.cycle',{cite:'the escapement technique',mk:()=>({}),
  say:(p,x,nm)=>'a two-pin gate lets one part go each cycle, and a cycle, the pins’ moves plus the slide clear, takes '+nm+' seconds; give the most parts a minute it releases',
  f:x=>qpos(x)&&qlt(Q(1,20),x)&&qlt(x,Q(31))?qd(Q(60),x):null,
  w:x=>W_r21inde8(qd(Q(60),x),[['the cycle is multiplied by 60',qm(Q(60),x)],['two parts are taken to go each cycle, one at each pin',qd(Q(120),x)],['the parts a second are given',qd(Q(1),x)]]),
  ln:(x,p,r)=>'60 ÷ '+qs(x)+' = '+r});
sd('21·inde8.rates','21·inde8','track speeds, rates and gate cycles',()=>pick([pick([20,30,40,50,60]),pick([60,80,120,240]),pick([Q(1,4),Q(1,2),Q(1,5),Q(3,10),1])]));
//@st
const PR_r21inde8=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21inde8={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21inde8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21inde8){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21inde8[b]) continue; const [lo,hi]=BS_r21inde8[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21inde8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21inde8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DS_r21inde8=a=>{ let n=a.p, d=a.q, k=0; while(k<4&&n%d!==0){ n*=10; k++; } if(n%d!==0) return qs(a); const t=String(Math.abs(n/d)).padStart(k+1,'0'); return (a.p<0?'−':'')+(k?t.slice(0,t.length-k)+'.'+t.slice(t.length-k):t); };
const F_r21inde8=a=>a.p/a.q, sub_r21inde8=(a,b)=>qa(a,qn(b));
const ANG_r21inde8=[[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5'],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5'],[Q(1,2),null,'of 30°, whose sine is 1/2']];
/* throw: metres a second each second of the track's peak shake along its line to the part across the track, a ω² sin β */
T('21·inde8.across','21·inde8','metres a second each second','metres a second each second','the throw technique',
  (q,c)=>{ if(F_r21inde8(q.v)>5000) return null; const C=pk(ANG_r21inde8.slice(0,2).filter(([s])=>OK_r21inde8(qm(q.v,s),'metres'))); return C?{s:C[0],k:C[1],a:C[2]}:null; },
  p=>'that is the peak acceleration of a feeder track along the line it shakes on, a line tilted up from the track at an angle '+p.a+'; only the part across the track can throw a part off, the shake times the sine: find that part in metres a second each second',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21inde8(qm(x,p.s),'metres',[[p.k?qm(x,p.k):null,'the cosine is used, giving the part along the track'],[x,'the whole shake is counted'],[qd(x,p.s),'the shake is divided by the sine'],[p.k?qm(x,qd(p.s,p.k)):null,'the tangent is used']]));
/* throw: metres a second of the track's top speed along its shake line to the top speed along the track, a ω cos β */
T('21·inde8.along','21·inde8','metres a second','metres a second','the throw technique',
  (q,c)=>{ if(F_r21inde8(q.v)>5) return null; const C=pk(ANG_r21inde8.slice(0,2).filter(([s,k])=>OK_r21inde8(qm(q.v,k),'metres'))); return C?{s:C[0],k:C[1],a:C[2]}:null; },
  p=>'that is the top speed of a feeder track along the line it shakes on, a line tilted up from the track at an angle '+p.a+'; parts can go no faster along the track than the part of that speed along it, the speed times the cosine: find that top speed in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21inde8(qm(x,p.k),'metres',[[qm(x,p.s),'the sine is used, giving the part across the track'],[x,'the whole speed along the shake line is counted'],[qd(x,p.k),'the speed is divided by the cosine']]));
/* feeder-choice: radians a second of a spinning disc to metres a second each second the wall must give, ω² r */
T('21·inde8.disc','21·inde8','radians a second','metres a second each second','the feeder-choice technique',
  (q,c)=>{ if(F_r21inde8(q.v)<1||F_r21inde8(q.v)>40) return null; const r=pk([Q(1,5),Q(3,10),Q(2,5),Q(1,2),Q(1,4)].filter(r=>OK_r21inde8(qm(qm(q.v,q.v),r),'metres'))); return r?{r}:null; },
  p=>'that is how fast a spinning-disc feeder turns, and its parts ride round the ring wall at a radius of '+DS_r21inde8(p.r)+' m; a place r cos ωt, r sin ωt changed twice is −ω² times itself, so the wall must push each part toward the centre by ω² r for each kilogram: find that in metres a second each second',
  (p,x)=>qm(qm(x,x),p.r),
  (p,x)=>V_r21inde8(qm(qm(x,x),p.r),'metres',[[qm(x,p.r),'the speed of the rim is taken, ω r'],[qd(qm(x,x),p.r),'the square is divided by the radius'],[qm(qm(Q(2),x),p.r),'ω is doubled, not squared'],[qm(qm(x,x),qm(p.r,p.r)),'the radius is squared too']]));
/* escapement: newtons of a part's weight to newtons pulling it down the chute, W(sin α − μ cos α) */
T('21·inde8.slide','21·inde8','newtons','newtons','the escapement technique',
  (q,c)=>{ if(F_r21inde8(q.v)>100000) return null; const C=pk([[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5',Q(1,4),'0.25'],[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5',Q(1,2),'0.5'],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5',Q(1,3),'1/3'],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5',Q(1,2),'0.5'],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5',Q(1,4),'0.25']].filter(([s,k,a,m])=>OK_r21inde8(qm(q.v,sub_r21inde8(s,qm(m,k))),'newtons')));
    return C?{s:C[0],k:C[1],a:C[2],m:C[3],ms:C[4]}:null; },
  p=>'that is the weight of a part let go by a gate onto a chute tilted at an angle '+p.a+', with a grip share of '+p.ms+'; the weight times the sine pulls it on and the grip share times the weight times the cosine holds it back: find the net pull down the chute in newtons',
  (p,x)=>qm(x,sub_r21inde8(p.s,qm(p.m,p.k))),
  (p,x)=>V_r21inde8(qm(x,sub_r21inde8(p.s,qm(p.m,p.k))),'newtons',[[qm(x,p.s),'the rub is left out'],[qm(x,qa(p.s,qm(p.m,p.k))),'the rub is added, as if it helped'],[qm(x,sub_r21inde8(p.k,qm(p.m,p.s))),'the sine and cosine are swapped'],[qm(x,sub_r21inde8(p.s,p.m)),'the rub is taken on the whole weight, not its part pressing on the chute']]));
//@src
S('21·inde8.s_cap','21·inde8','newtons','a part on a chute',()=>{ const n=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2']]), w=pk(WHO); return {v:n[0],story:w+' weighs a part fed down a chute at '+AT()+': it weighs '+n[1]+' newton'+(n[1]==='1'?'':'s')+'.'}; });
S('21·inde8.s_disc','21·inde8','radians a second','a spinning-disc feeder',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' sets a spinning-disc feeder at '+AT()+' to turn at '+n+' radians a second.'}; });
