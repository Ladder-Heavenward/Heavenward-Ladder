/* 21·chme Why Does Powder Stick in a Hopper? (chemical engineering, rung 21). Techniques: hopper, arch, slice, outlet, parting, evenness.
   Numbers only from the page: the wall friction factor is shear over load, the tangent of the wall friction angle (1.82 over 5 = 0.364);
   least outlet = factor × standing strength ÷ (bulk density × g), the factor 2 + half-angle ÷ 60 for a round outlet and near 1 for a slot;
   slice balance L = D/(4μK), ceiling = ρ g L, wall pressure K times the downward one (D = 6 m, μ = K = 0.4); flow as (B − 1.5d)^(5/2);
   best spread √(p(1 − p)/N), so the grains for a set evenness e are (1 − p)/(p e²). The powder's weight a cubic metre (its bulk density
   times g) is given as a case in newtons, so g = 9.81 never enters; other friction factors, shares, widths and recipes are cases.
   No link: the cone's limit needs sin 50° and an arccos, never exact; the pressure at a depth needs e^(−z/L); parting gives no amount;
   the outlet's flow in kilograms needs √g, so the outlet rule is a number link on the width factor (exact only for square factors). */
//@nl
const W_r21chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const rt_r21chme=a=>{ if(!a||!(a.p>0)) return null; const r=n=>{ const m=Math.round(Math.sqrt(n)); return m*m===n?m:null; }; const p=r(a.p), q=r(a.q); return p&&q?Q(p,q):null; };
/* outlet: the flow goes as the working width to the power five halves */
nl('21·chme.outlet',{cite:'the outlet technique',mk:()=>({}),
  say:(p,x,nm)=>'a bin’s outlet, less one and a half grain sizes, is made '+nm+' times as wide; the flow of a free-flowing grain goes as that width to the power five halves: give the factor by which the flow grows',
  f:x=>{ const r=qpos(x)?rt_r21chme(x):null; return r&&!qe(r,Q(1))?qm(qm(x,x),r):null; },
  w:x=>{ const r=rt_r21chme(x); return W_r21chme(qm(qm(x,x),r),[['the flow is taken to grow in proportion to the width, as a slot’s length would',x],['the flow is taken to go as the area, the width squared',qm(x,x)],['the power is taken as three halves',qm(x,r)],['the power is taken as three',qm(qm(x,x),x)]]); },
  ln:(x,p,r)=>'flow ∝ width^(5/2): '+qs(x)+'^(5/2) = '+qs(x)+'² × √'+qs(x)+' = '+r});
/* evenness: grains a sample needs for chance's spread to be a share e of the recipe share p: (1 − p)/(p e²) */
nl('21·chme.grains',{cite:'the evenness technique',mk:()=>pick([{e:Q(1,10),es:'a tenth'},{e:Q(1,5),es:'a fifth'},{e:Q(1,4),es:'a quarter'},{e:Q(1,3),es:'a third'},{e:Q(1,2),es:'a half'}]),
  say:(p,x,nm)=>'a small ingredient is '+nm+' per cent of a mix, counted in grains of one size; give how many grains a sample must hold for chance’s best spread of the shares to be '+p.es+' of the recipe share',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>=100) return null; const r=qd(Q(100-n,n),qm(p.e,p.e)); return r.q===1?r:null; },
  w:(x,p)=>{ const n=wh(x), e2=qm(p.e,p.e); return W_r21chme(qd(Q(100-n,n),e2),[['one less the share is left out',qd(Q(100,n),e2)],['the evenness is not squared',qd(Q(100-n,n),p.e)],['the share and one less it are swapped',qd(Q(n,100-n),e2)],['the spread is taken to fall as one over the grains, not their root',qd(Q(100-n,n),p.e)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'N = (1 − p) ÷ (p e²) = ('+(100-n)+'/100) ÷ ('+n+'/100 × '+qs(p.e)+'²) = '+r; }});
sd('21·chme.counts','21·chme','width factors and recipe shares',()=>pick([4,9,10,20,25,50,5,4,9]));
//@st
const PR_r21chme=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21chme={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21chme=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21chme){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21chme[b]) continue; const [lo,hi]=BS_r21chme[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21chme=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21chme(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r21chme=(a,b)=>qa(a,qn(b));
/* hopper: newtons pressing a cell on a coupon of the wall to the newtons of shear at which it slides, shear = load × tan φw */
T('21·chme.wall','21·chme','newtons','newtons','the hopper technique',
  (q,c)=>{ if(qf(q.v)>100000) return null; const C=pk([[Q(1,4),'1/4'],[Q(2,5),'0.4'],[Q(1,2),'0.5'],[Q(3,4),'0.75'],[Q(3,5),'0.6']].filter(([m])=>OK_r21chme(qm(q.v,m),'newtons'))); return C?{m:C[0],ms:C[1]}:null; },
  p=>'that is the load pressing a cell of powder on a coupon of a hopper’s wall sheet; the wall friction factor, the tangent of the wall friction angle, is '+p.ms+', and the cell slides when the shear reaches the load times that tangent: find the shear in newtons',
  (p,x)=>qm(x,p.m),
  (p,x)=>V_r21chme(qm(x,p.m),'newtons',[[qd(x,p.m),'the load is divided by the tangent'],[x,'the shear is taken as the load'],[qm(x,sub_r21chme(Q(1),p.m)),'one less the factor is used'],[qm(x,qm(p.m,p.m)),'the tangent is squared']]));
/* arch: kilopascals of standing strength to metres of least outlet, B = factor × strength ÷ weight a cubic metre */
T('21·chme.arch','21·chme','kilopascals','metres','the arch technique',
  q=>{ if(qf(q.v)<0.2||qf(q.v)>30) return null; const C=[]; [[Q(21,10),'a round outlet under a cone 6° from upright, where the factor is 2 + 6 ÷ 60'],[Q(11,5),'a round outlet under a cone 12° from upright, where the factor is 2 + 12 ÷ 60'],[Q(5,2),'a round outlet under a cone 30° from upright, where the factor is 2 + 30 ÷ 60'],[Q(12,5),'a round outlet under a cone 24° from upright, where the factor is 2 + 24 ÷ 60'],[Q(1),'a long slot, where the factor is 1']].forEach(H=>[5000,6000,7000,8000,10000].forEach(g=>{ const B=qd(qm(qm(H[0],q.v),Q(1000)),Q(g)); if(OK_r21chme(B,'metres')&&qf(B)<=10) C.push([H,g]); }));
    const c0=pk(C); return c0?{H:c0[0][0],Hs:c0[0][1],g:c0[1]}:null; },
  p=>'that is the standing strength of a cohesive powder near a hopper’s outlet; the powder weighs '+p.g.toLocaleString('en-US')+' newtons a cubic metre, its bulk density times g, and the outlet is '+p.Hs+'; the least outlet is the factor times the strength over the weight a cubic metre: find the least outlet in metres',
  (p,x)=>qd(qm(qm(p.H,x),Q(1000)),Q(p.g)),
  (p,x)=>{ const r=qd(qm(qm(p.H,x),Q(1000)),Q(p.g)); return V_r21chme(r,'metres',[[qd(qm(x,Q(1000)),Q(p.g)),'the factor is left out'],[qd(r,Q(1000)),'the kilopascals are not turned into pascals'],[qd(qm(x,Q(1000)),qm(Q(p.g),p.H)),'the factor divides instead of multiplying'],[qe(p.H,Q(1))?qm(r,Q(2)):qd(r,p.H),qe(p.H,Q(1))?'the round outlet’s factor of 2 is used for a slot':'the slot’s factor of 1 is used for a round outlet']]); });
/* slice: metres of silo width to metres of depth scale, L = D ÷ (4 μ K) */
T('21·chme.depth','21·chme','metres','metres','the slice technique',
  (q,c)=>{ if(qf(q.v)<2||qf(q.v)>40) return null; const C=pk([[Q(2,5),Q(2,5),'0.4','0.4'],[Q(1,2),Q(2,5),'0.5','0.4'],[Q(1,4),Q(1,2),'0.25','0.5'],[Q(3,5),Q(1,2),'0.6','0.5'],[Q(3,10),Q(1,2),'0.3','0.5'],[Q(2,5),Q(1,4),'0.4','0.25']].filter(([m,K])=>OK_r21chme(qd(q.v,qm(Q(4),qm(m,K))),'metres')));
    return C?{m:C[0],K:C[1],ms:C[2],Ks:C[3]}:null; },
  p=>'that is the width of a tall round silo of grain whose wall friction factor is '+p.ms+' and whose sideways share, sideways pressure over downward, is '+p.Ks+'; a balance on a thin slice gives the depth L = width ÷ (4 × friction factor × sideways share), over which the gap to the ceiling pressure shrinks by the same factor again and again: find L in metres',
  (p,x)=>qd(x,qm(Q(4),qm(p.m,p.K))),
  (p,x)=>V_r21chme(qd(x,qm(Q(4),qm(p.m,p.K))),'metres',[[qd(x,qm(p.m,p.K)),'the 4 is left out'],[qd(x,qm(Q(4),p.m)),'the sideways share is left out'],[qm(x,qm(Q(4),qm(p.m,p.K))),'the width is multiplied, not divided'],[qd(x,qm(Q(2),qm(p.m,p.K))),'the area is taken as πD²/2']]));
/* slice: metres of depth scale to kilopascals of ceiling pressure, weight a cubic metre × L */
T('21·chme.ceiling','21·chme','metres','kilopascals','the slice technique',
  q=>{ if(qf(q.v)<0.5||qf(q.v)>60) return null; const g=pk([6000,7000,7500,8000,9000].filter(g=>OK_r21chme(qm(q.v,Q(g,1000)),'kilopascals'))); return g?{g}:null; },
  p=>'that is the depth L of a silo’s slice balance, the width over four times the friction factor times the sideways share, for grain that weighs '+p.g.toLocaleString('en-US')+' newtons a cubic metre; however deep the grain, the downward pressure closes on a ceiling of that weight a cubic metre times L: find the ceiling in kilopascals',
  (p,x)=>qm(x,Q(p.g,1000)),
  (p,x)=>V_r21chme(qm(x,Q(p.g,1000)),'kilopascals',[[qm(x,Q(p.g)),'the pascals are read as kilopascals'],[qm(x,Q(p.g,4000)),'L is divided by 4 again'],[qm(x,Q(p.g,1000000)),'the pascals are turned into megapascals'],[qm(x,Q(p.g,500)),'L is doubled, as if the ceiling were twice the closing depth']]));
/* slice: kilopascals of downward pressure to kilopascals on the wall, K times it */
T('21·chme.side','21·chme','kilopascals','kilopascals','the slice technique',
  (q,c)=>{ if(qf(q.v)>5000) return null; const C=pk([[Q(2,5),'0.4',Q(2,5),'0.4'],[Q(1,2),'0.5',Q(2,5),'0.4'],[Q(1,3),'1/3',Q(1,2),'0.5'],[Q(3,5),'0.6',Q(1,4),'0.25']].filter(([K])=>OK_r21chme(qm(q.v,K),'kilopascals'))); return C?{K:C[0],Ks:C[1],m:C[2],ms:C[3]}:null; },
  p=>'that is the downward pressure in a silo at some depth; the sideways share there is '+p.Ks+' and the wall friction factor '+p.ms+', and the sideways pressure on the wall is the sideways share of the downward pressure: find it in kilopascals',
  (p,x)=>qm(x,p.K),
  (p,x)=>V_r21chme(qm(x,p.K),'kilopascals',[[x,'the downward pressure is taken as the wall’s, as in a liquid'],[qm(x,qm(p.K,p.m)),'the friction factor is put in too, giving the rub on the wall'],[qd(x,p.K),'the pressure is divided by the share'],[qm(x,p.m),'the friction factor is used for the sideways share']]));
//@src
S('21·chme.s_silo','21·chme','metres','a silo’s width',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' measures a tall round grain silo at '+AT()+': it is '+n+' metres across.'}; });
S('21·chme.s_powder','21·chme','kilopascals','a powder’s standing strength',()=>{ const n=pk([[Q(1),'1'],[Q(7,5),'1.4'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3']]), w=pk(WHO); return {v:n[0],story:w+' presses a column of damp powder in a mould at '+AT()+' and finds it crumbles at a standing strength of '+n[1]+' kilopascals.'}; });
