/* 21·inde9 How Is a Part Held So It Cannot Move? (industrial engineering, rung 21). Techniques: freedom-count, spread-locator,
   clamp-force, tipping, ball-and-groove. Numbers only from the page: six ways; a face on three pads 3, a short round pin 2, a long pin or
   long vee 4, a diamond pin 1; a locator error e tilts the part by e/d, so a point at L moves eL/d (0.02 mm, d = 100 or 500, L = 600);
   cutting force = power at the edge ÷ cutting speed (6 kW at 5 m/s, 1200 N), split by sine and cosine; clamps × faces × μ × Q ≥ safety
   factor × the push away (2 × 2 × 0.2 × Q ≥ 2 × 1040); tipping Q c + W b ≥ 2 F h (h = 0.25 m, c = 0.15 m, W b = 20 N m); a ball under
   pull P gives each flank P/(2 cos α) and lifts off at a side push P tan α. Cutting angles and flank angles are cases taken at sines of 3/5,
   4/5 and 1/2 so the splits come out exact; other powers, speeds, spacings and lever arms are cases. All techniques linked. */
//@nl
const W_r21inde9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* freedom-count: ways still free after the locators so far and one more */
nl('21·inde9.free',{cite:'the freedom-count technique',mk:()=>pick([{k:2,s:'a short round pin, which stops two'},{k:1,s:'a diamond pin, which stops one'},{k:1,s:'a single stop, which stops one'}]),
  say:(p,x,nm)=>'a fixture’s locators so far stop '+nm+' of the six ways a part can move, none twice; it adds '+p.s+' not yet stopped; give how many ways are still free',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n+p.k<=5?Q(6-n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r21inde9(Q(6-n-p.k),[['the new locator is forgotten',6-n],['the ways stopped are given, not the ways left',n+p.k],['the count is taken from three ways, the slides only',3-n-p.k],['the new locator is counted as stopping one way',p.k===1?null:5-n]]); },
  ln:(x,p,r)=>'6 − '+qs(x)+' − '+p.k+' = '+r});
/* freedom-count: a fixture with n diamond-free round pins in n holes stops two ways with each; ways stopped twice */
nl('21·inde9.twice',{cite:'the freedom-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a part on three pads, which stop three ways, is fitted with '+nm+' short round pins in holes, each stopping two ways; give how many stops are spent on ways already stopped, the counts over six',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(3+2*n-6):null; },
  w:x=>{ const n=wh(x); return W_r21inde9(Q(2*n-3),[['the pads are left out of the count',2*n-6],['the pins are counted as one way each',n-3],['the total stopped is given, not the excess',2*n+3],['each extra pin is taken to stop the same two ways, so only pins after the first count',2*(n-1)]]); },
  ln:(x,p,r)=>'3 + 2 × '+qs(x)+' − 6 = '+r});
sd('21·inde9.counts','21·inde9','locators and pins',()=>pick([1,2,3,4,2,3]));
//@st
const PR_r21inde9=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21inde9={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21inde9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21inde9){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21inde9[b]) continue; const [lo,hi]=BS_r21inde9[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21inde9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21inde9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DS_r21inde9=a=>{ let n=a.p, d=a.q, k=0; while(k<4&&n%d!==0){ n*=10; k++; } if(n%d!==0) return qs(a); const t=String(Math.abs(n/d)).padStart(k+1,'0'); return (a.p<0?'−':'')+(k?t.slice(0,t.length-k)+'.'+t.slice(t.length-k):t); };
const F_r21inde9=a=>a.p/a.q, sub_r21inde9=(a,b)=>qa(a,qn(b));
/* spread-locator: millimetres of one locator's error to millimetres a far feature moves, e L / d */
T('21·inde9.spread','21·inde9','millimetres','millimetres','the spread-locator technique',
  q=>{ if(F_r21inde9(q.v)>1) return null; const C=pk([[600,100],[600,500],[600,300],[400,100],[400,200],[800,400],[300,150]].filter(([L,d])=>OK_r21inde9(qm(q.v,Q(L,d)),'millimetres'))); return C?{L:C[0],d:C[1]}:null; },
  p=>'that is how far one of two side pins '+p.d+' mm apart stands proud of its place; the part then leans by an angle whose tangent, and for so small an angle the angle itself, is that error over the spacing, so a point '+p.L+' mm along moves sideways by its distance times the angle: find that shift in millimetres',
  (p,x)=>qm(x,Q(p.L,p.d)),
  (p,x)=>V_r21inde9(qm(x,Q(p.L,p.d)),'millimetres',[[qm(x,Q(p.d,p.L)),'the spacing is put over the distance'],[x,'the far point is taken to move by the pin’s own error'],[qm(x,Q(p.L)),'the error is not divided by the spacing'],[qm(x,Q(p.L,2*p.d)),'the tilt is shared between the two pins']]));
/* clamp-force: watts at the cutting edge to newtons of cutting force, power ÷ cutting speed */
T('21·inde9.cut','21·inde9','watts','newtons','the clamp-force technique',
  q=>{ if(F_r21inde9(q.v)<200||F_r21inde9(q.v)>60000) return null; const v=pk([2,3,4,5,6,8,10].filter(v=>OK_r21inde9(qd(q.v,Q(v)),'newtons'))); return v?{v}:null; },
  p=>'that is the power at a cutter’s edge, cutting at '+p.v+' m/s; the cutting force is the power at the edge over the cutting speed: find it in newtons',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r21inde9(qd(x,Q(p.v)),'newtons',[[qm(x,Q(p.v)),'the power is multiplied by the speed'],[qd(x,Q(60*p.v)),'the speed is taken as metres a minute and turned again'],[qd(x,Q(1000*p.v)),'the watts are read as kilowatts the wrong way']]));
/* clamp-force: newtons of cutting force to newtons of its part across or along the pin line, F sin θ or F cos θ */
T('21·inde9.split','21·inde9','newtons','newtons','the clamp-force technique',
  q=>{ if(F_r21inde9(q.v)>100000) return null; const C=pk([[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5',1],[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5',0],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5',1],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5',0],[Q(1,2),null,'of 30°, whose sine is 1/2',1]].filter(([s,k,a,X])=>OK_r21inde9(qm(q.v,X?s:k),'newtons')));
    return C?{s:C[0],k:C[1],a:C[2],X:C[3]}:null; },
  p=>'that is a cutting force in the plane of a part’s face, at an angle '+p.a+' to the line through its two locating pins; split it into a part across the pin line, the force times the sine, and a part along it, the force times the cosine: find the part '+(p.X?'across the pin line, which pushes into the pins,':'along the pin line, which needs grip if it points away from the stop,')+' in newtons',
  (p,x)=>qm(x,p.X?p.s:p.k),
  (p,x)=>V_r21inde9(qm(x,p.X?p.s:p.k),'newtons',[[p.k?qm(x,p.X?p.k:p.s):null,'the sine and cosine are swapped'],[x,'the whole force is taken'],[qd(x,p.X?p.s:p.k),'the force is divided by the '+(p.X?'sine':'cosine')],[p.k?qm(x,qa(p.s,p.k)):null,'the two parts are added, as if a force were the sum of its parts']]));
/* clamp-force: newtons pushing a part away from its stop to newtons each clamp must press, Q = 2F ÷ (clamps × 2 faces × μ) */
T('21·inde9.clamp','21·inde9','newtons','newtons','the clamp-force technique',
  q=>{ if(F_r21inde9(q.v)>50000) return null; const C=pk([[2,Q(1,5),'0.2'],[2,Q(1,4),'0.25'],[3,Q(1,5),'0.2'],[4,Q(1,4),'0.25'],[2,Q(1,10),'0.1']].filter(([n,m])=>OK_r21inde9(qd(qm(Q(2),q.v),qm(Q(2*n),m)),'newtons'))); return C?{n:C[0],m:C[1],ms:C[2]}:null; },
  p=>'that is the part of a cutting force pushing a part away from its stop, held by grip alone; '+p.n+' clamps press it down, each gripping at the clamp and at the pads, two faces, with a grip share of '+p.ms+', and the grip must reach a safety factor of 2 times the push: find the force each clamp must press with, in newtons',
  (p,x)=>qd(qm(Q(2),x),qm(Q(2*p.n),p.m)),
  (p,x)=>V_r21inde9(qd(qm(Q(2),x),qm(Q(2*p.n),p.m)),'newtons',[[qd(qm(Q(2),x),qm(Q(p.n),p.m)),'one face of grip is counted, not two'],[qd(x,qm(Q(2*p.n),p.m)),'the safety factor is left out'],[qm(qm(Q(2),x),qd(p.m,Q(2*p.n))),'the grip share multiplies instead of dividing'],[qd(qm(Q(2),x),qm(Q(2),p.m)),'the clamps are counted as one']]));
/* tipping: newtons of side push to newtons of clamp force, Q = (2 F h − W b) ÷ c, turning effects about the tipping edge */
T('21·inde9.tip','21·inde9','newtons','newtons','the tipping technique',
  (q,c)=>{ const F=F_r21inde9(q.v); if(F<10||F>50000) return null; const C=pk([[Q(1,4),Q(1,5),20],[Q(1,4),Q(1,4),50],[Q(1,5),Q(1,4),40],[Q(3,10),Q(1,5),30],[Q(1,4),Q(1,2),100],[Q(2,5),Q(1,4),60],[Q(1,4),Q(1,10),10],[Q(1,2),Q(1,4),5],[Q(1,5),Q(1,10),2],[Q(1,2),Q(1,2),25]].filter(([h,cc,M])=>{ const v=qd(sub_r21inde9(qm(qm(Q(2),q.v),h),Q(M)),cc); return v.p>0&&OK_r21inde9(v,'newtons'); }));
    return C?{h:C[0],c:C[1],M:C[2]}:null; },
  p=>'that is a sideways cutting push on a tall part, '+DS_r21inde9(p.h)+' m above its pads; a stop takes the slide, so the part would tip about the far edge of its pads; its weight holds it down with a turning effect of '+p.M+' N m about that edge, and a clamp '+DS_r21inde9(p.c)+' m from the edge adds the rest, against a safety factor of 2 times the push’s turning effect: find the least clamp force in newtons',
  (p,x)=>qd(sub_r21inde9(qm(qm(Q(2),x),p.h),Q(p.M)),p.c),
  (p,x)=>{ const r=qd(sub_r21inde9(qm(qm(Q(2),x),p.h),Q(p.M)),p.c); return V_r21inde9(r,'newtons',[[qd(qa(qm(qm(Q(2),x),p.h),Q(p.M)),p.c),'the weight’s turning effect is added to the push’s, not set against it'],[qd(sub_r21inde9(qm(x,p.h),Q(p.M)),p.c),'the safety factor is left out'],[qd(qm(qm(Q(2),x),p.h),p.c),'the weight’s help is forgotten'],[qm(sub_r21inde9(qm(qm(Q(2),x),p.h),Q(p.M)),p.c),'the clamp’s turning effect is divided by its arm instead of multiplied']]); });
/* ball-and-groove: newtons of pull-down on a ball to newtons on each flank, P/(2 cos α), or to the side push it can bear, P tan α */
T('21·inde9.ball','21·inde9','newtons','newtons','the ball-and-groove technique',
  q=>{ if(F_r21inde9(q.v)>100000) return null; const C=pk([[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5',1],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5',1],[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5',0],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5',0],[Q(1,2),null,'of 60°, whose cosine is 1/2',0]].filter(([s,k,a,S])=>OK_r21inde9(S?qm(q.v,qd(s,k)):qd(q.v,qm(Q(2),k||Q(1,2))),'newtons')));
    return C?{s:C[0],k:C[1]||Q(1,2),a:C[2],S:C[3]}:null; },
  p=>'that is the pull drawing one ball of a fixture’s plate down into a vee groove whose flanks lean to the level at an angle '+p.a+'; '+(p.S?'a side push across the groove shifts load from one flank to the other, and the ball lifts off a flank when the push reaches the pull times the tangent of the flank angle: find that largest side push in newtons':'each flank pushes square to itself, so with no side push the two flanks’ upright parts carry the pull, each flank pushing the pull over twice the cosine: find each flank’s push in newtons'),
  (p,x)=>p.S?qm(x,qd(p.s,p.k)):qd(x,qm(Q(2),p.k)),
  (p,x)=>p.S?V_r21inde9(qm(x,qd(p.s,p.k)),'newtons',[[qm(x,qd(p.k,p.s)),'the tangent is put upside down'],[qm(x,p.s),'the sine is used for the tangent'],[x,'the side push is taken as equal to the pull, true only at 45°'],[qd(qm(x,qd(p.s,p.k)),Q(2)),'the push is shared between the two flanks']])
    :V_r21inde9(qd(x,qm(Q(2),p.k)),'newtons',[[qd(x,Q(2)),'the flank’s lean is left out, half the pull each'],[qd(x,p.k),'the pull is not shared between the two flanks'],[qm(x,qd(p.k,Q(2))),'the pull is multiplied by the cosine, not divided'],[qd(x,qm(Q(2),p.s)),'the sine is used where the cosine belongs']]));
//@src
S('21·inde9.s_cut','21·inde9','watts','power at a cutter',()=>{ const n=pk([2000,3000,4000,6000,8000,12000]), w=pk(WHO); return {v:Q(n),story:w+' reads the power at a milling cutter’s edge at '+AT()+': '+n.toLocaleString('en-US')+' watts.'}; });
S('21·inde9.s_pin','21·inde9','millimetres','a locating pin off its place',()=>{ const n=pk([[Q(1,50),'0.02'],[Q(1,100),'0.01'],[Q(3,100),'0.03'],[Q(1,20),'0.05']]), w=pk(WHO); return {v:n[0],story:w+' checks a fixture’s side pin at '+AT()+': it stands '+n[1]+' mm proud of where it should.'}; });
