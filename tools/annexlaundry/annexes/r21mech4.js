/* 21·mech4 What Shape Must a Gear Tooth Be? (mechanical engineering, rung 21). Techniques: push-line, unwound-thread, fewest-teeth,
   rolled-circle, tooth-beam, slant, cone, rolling-curve, two-cone. Numbers from the page: ω₁/ω₂ = O₂P/O₁P; rolling diameter = tooth size
   × teeth (20 teeth of 2 mm: 40 mm); root stress W/(F·m·Y) with Y ≈ 0.32 for 20 teeth (1000 N, 20 mm face, 2 mm: 78 MPa); along the
   shaft W_t tan ψ; for shafts at a right angle tan γ₁ = N₁/N₂ (15 and 45 teeth); pinned ovals turn from (α + c)/(α − c) down to its
   inverse (α 50, c 20: 7/3). Slant angles are cases said by their tangent (3-4-5 and 5-12-13 triangles), since the page's 30° is never
   exact; other counts, sizes and pushes are cases.
   No link: the unwound-thread technique's reel radius r cos 20°, the overlap (roots) and the fewest-teeth limit 2/sin²φ come out exact
   only at push angles no gear uses; the rolled-circle technique draws curves with nothing to compute; the two-cone belt length has π. */
//@nl
const P_r21mech4=x=>x.q===1?qs(x):'('+qs(x)+')';
const W_r21mech4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fewest-teeth (tooth size): the rolling circle's diameter is tooth size times teeth */
nl('21·mech4.dia',{cite:'the fewest-teeth technique',mk:()=>{ const m=pick([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(4),'4']]); return {m:m[0],ms:m[1]}; },
  say:(p,x,nm)=>'a gear has '+nm+' teeth of size '+p.ms+' mm; give its rolling circle’s diameter in mm, tooth size being rolling diameter over teeth',
  f:(x,p)=>{ const n=wh(x); if(!n||n<6||n>200) return null; const r=qm(x,p.m); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r21mech4(qm(x,p.m),[['the teeth are divided by the size',qd(x,p.m)],['the radius is given, not the diameter',qm(x,qd(p.m,Q(2)))],['the tip circle is given, a tooth size out on each side',qa(qm(x,p.m),qm(Q(2),p.m))],['the tooth size is added to the teeth',qa(x,p.m)]]),
  ln:(x,p,r)=>'d = m × N = '+qs(p.m)+' × '+qs(x)+' = '+r});
/* push-line: the speed ratio is the inverse ratio of the distances from the centres to P */
nl('21·mech4.ratio',{cite:'the push-line technique',mk:()=>({d:pick([60,80,90,100,120,150])}),
  say:(p,x,nm)=>'two gears turn on centres '+p.d+' mm apart, and the push line crosses the line of centres '+nm+' mm from the driving gear’s centre; give how many times as fast the driving gear turns as the driven one',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.d))) return null; const r=qd(qsub(Q(p.d),x),x); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const y=qsub(Q(p.d),x); return W_r21mech4(qd(y,x),[['the ratio is turned over, the distances read straight',qd(x,y)],['the driving distance is taken over the whole spacing',qd(x,Q(p.d))],['the driven distance is taken over the whole spacing',qd(y,Q(p.d))],['the two distances are multiplied',qm(x,y)]]); },
  ln:(x,p,r)=>'ω₁/ω₂ = O₂P/O₁P = ('+p.d+' − '+qs(x)+') ÷ '+P_r21mech4(x)+' = '+r});
/* cone: for shafts at a right angle, the small gear's cone angle has tangent N₁/N₂ */
nl('21·mech4.cone',{cite:'the cone technique',mk:()=>({N:pick([30,36,40,45,48,60])}),
  say:(p,x,nm)=>'two cone gears on shafts at a right angle have '+nm+' and '+p.N+' teeth; give the tangent of the smaller gear’s cone angle',
  f:(x,p)=>{ const n=wh(x); if(!n||n<6||n>=p.N) return null; const r=Q(n,p.N); return r.q<=12?r:null; },
  w:(x,p)=>W_r21mech4(Q(x.p,p.N),[['the large gear’s teeth are put over the small gear’s',Q(p.N,x.p)],['the teeth are put over the sum, as for a sine',Q(x.p,x.p+p.N)],['the teeth are put over the difference',Q(x.p,p.N-x.p)]]),
  ln:(x,p,r)=>'tan γ₁ = N₁/N₂ = '+qs(x)+'/'+p.N+' = '+r});
/* rolling-curve: pinned ovals turn from (α + c)/(α − c) down to its inverse each turn */
nl('21·mech4.oval',{cite:'the rolling-curve technique',mk:()=>({c:pick([5,10,15,20,25])}),
  say:(p,x,nm)=>'two equal ovals roll on pins through their special points, each '+p.c+' mm from the oval’s middle, and each oval reaches '+nm+' mm from its middle to its far end; give the largest speed ratio each turn',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.c),x)) return null; const r=qd(qa(x,Q(p.c)),qsub(x,Q(p.c))); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r21mech4(qd(qa(x,Q(p.c)),qsub(x,Q(p.c))),[['the smallest ratio is given',qd(qsub(x,Q(p.c)),qa(x,Q(p.c)))],['the half-length is put over the spacing of the special point',qd(x,Q(p.c))],['the far reach is put over the half-length',qd(qa(x,Q(p.c)),x)]]),
  ln:(x,p,r)=>'(α + c) ÷ (α − c) = ('+qs(x)+' + '+p.c+') ÷ ('+qs(x)+' − '+p.c+') = '+r});
sd('21·mech4.counts','21·mech4','teeth and reaches',()=>pick([pick([12,15,18,20,24,30]),pick([30,40,50,60])]));
//@st
const PR_r21mech4=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21mech4={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9],hertz:[0,9]};
const OK_r21mech4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21mech4){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21mech4[b]) continue; const [lo,hi]=BS_r21mech4[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21mech4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* slant: newtons of turning push on a slanted tooth to newtons along the shaft, W_t tan ψ */
T('21·mech4.slant','21·mech4','newtons','newtons','the slant technique',
  q=>{ const c=pk([[Q(3,4),Q(3,5),Q(4,5)],[Q(4,3),Q(4,5),Q(3,5)],[Q(5,12),Q(5,13),Q(12,13)]].filter(([t])=>OK_r21mech4(qm(q.v,t),'newtons'))); return c?{t:c[0],s:c[1],c:c[2]}:null; },
  p=>'that is the turning part of the push on a gear tooth cut on a slant, at a slant angle whose tangent is '+qs(p.t)+'; the part along the shaft is the turning part times the tangent of the slant: find the push along the shaft in newtons',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21mech4(qm(x,p.t),'newtons',[[qd(x,p.t),'the turning part is divided by the tangent'],[qm(x,p.s),'the sine of the slant is used, not its tangent'],[qm(x,p.c),'the cosine of the slant is used'],[qd(x,p.c),'the turning part is divided by the cosine, as for the separating part']]));
/* tooth-beam: newtons on a tooth to megapascals at its root, W/(F·m·Y), Y = 0.32 for 20 teeth */
T('21·mech4.beam','21·mech4','newtons','megapascals','the tooth-beam technique',
  q=>{ const L=[]; for(const F of [10,20,25,40,50]) for(const m of [1,2,4,5]){ const r=qd(qm(q.v,Q(25)),Q(8*F*m)); if(r.p/r.q>=5&&r.p/r.q<=600&&OK_r21mech4(r,'megapascals')) L.push([F,m]); } const c=pk(L); return c?{F:c[0],m:c[1]}:null; },
  p=>'that is the push on one tooth of a 20-tooth gear whose face is '+p.F+' mm wide and whose teeth are of size '+p.m+' mm; the root stress is the push over the face width times the tooth size times the shape factor, about 0.32 for 20 teeth, and a newton on a square millimetre is a megapascal: find the root stress in megapascals',
  (p,x)=>qd(qm(x,Q(25)),Q(8*p.F*p.m)),
  (p,x)=>V_r21mech4(qd(qm(x,Q(25)),Q(8*p.F*p.m)),'megapascals',[[qd(x,Q(p.F*p.m)),'the shape factor is left out'],[qd(qm(x,Q(25)),Q(8*p.F)),'the tooth size is left out'],[qd(qm(x,Q(8)),Q(25*p.F*p.m)),'the push is multiplied by the shape factor, not divided'],[qd(qm(x,Q(25)),Q(8*p.F*p.m*p.m)),'the tooth size is squared']]));
//@src
S('21·mech4.s_tooth','21·mech4','newtons','the push on a gear tooth',()=>{ const n=pk([500,1000,1500,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' works out the push on one tooth of a winch gear at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
