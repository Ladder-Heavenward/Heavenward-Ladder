/* 21·marine2 How Far Can a Ship Heel Before It Capsizes? (boats and ships, rung 21). Techniques: righting-arm, area,
   vanishing-heel, wind-arm, gust. Numbers only from the page: righting arm = keel arm − KG sin θ (5.10 − 9.0 × sin 30° = 0.60 m); a rise of
   KG takes its rise times sin θ off every arm; work to heel = weight × area under the curve in metre radians (196 MN × 0.159);
   the vanishing heel read between two rows, 50° + 10° × 0.156/(0.156 + 0.394); the wind's push 504 Pa on the side area above water, its
   turning effect the push times the lever, the wind arm that over the weight (16.9 MN m ÷ 196 MN); the gust arm 1.5 times the wind arm;
   where an arm meets a curve rising straight from upright, 10° × arm ÷ arm at 10°. Heels are taken at 30° and at the heels whose sines
   are 3/5 and 4/5 so the sines are exact; other keel arms, heights, weights, areas, levers and rows are cases.
   No link: the strips' width π/18 is never exact, so areas are given as cases and the area technique is linked through the work. */
//@nl
const W_r21marine2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* vanishing-heel: the arm at 50° is x m and at 60° it is −b m; the crossing on the straight line between, 50 + 10x/(x + b) */
nl('21·marine2.vanish',{cite:'the vanishing-heel technique',mk:()=>pick([{b:Q(2,5),bs:'0.4'},{b:Q(3,10),bs:'0.3'},{b:Q(1,5),bs:'0.2'},{b:Q(1,10),bs:'0.1'},{b:Q(3,5),bs:'0.6'}]),
  say:(p,x,nm)=>'a ship’s righting arm is '+nm+' m at a heel of 50° and −'+p.bs+' m at 60°; read the heel where it comes back to zero on the straight line between the two rows, in degrees',
  f:(x,p)=>qpos(x)&&qlt(x,Q(3))?qa(Q(50),qm(Q(10),qd(x,qa(x,p.b)))):null,
  w:(x,p)=>W_r21marine2(qa(Q(50),qm(Q(10),qd(x,qa(x,p.b)))),[['the minus sign is kept, so the two arms are taken away below the line',qlt(p.b,x)?qa(Q(50),qm(Q(10),qd(x,qa(x,qn(p.b))))):null],['the share is measured back from 60°',qa(Q(60),qn(qm(Q(10),qd(x,qa(x,p.b)))))],['the share is taken of the wrong arm',qa(Q(50),qm(Q(10),qd(p.b,qa(x,p.b))))],['the halfway heel is taken',Q(55)]]),
  ln:(x,p,r)=>'50 + 10 × '+qs(x)+' ÷ ('+qs(x)+' + '+p.bs+') = '+r});
/* wind-arm: where a wind arm meets a righting curve rising straight from upright, 10° × arm ÷ the arm at 10° */
nl('21·marine2.settle',{cite:'the wind-arm technique',mk:()=>pick([{g:Q(1,5),gs:'0.2'},{g:Q(1,4),gs:'0.25'},{g:Q(1,10),gs:'0.1'},{g:Q(2,5),gs:'0.4'}]),
  say:(p,x,nm)=>'a steady wind gives a ship a wind arm of '+nm+' m, and its righting arm rises nearly straight from upright to '+p.gs+' m at 10°; give the heel in degrees where it settles',
  f:(x,p)=>qpos(x)&&qlt(x,p.g)?qm(Q(10),qd(x,p.g)):null,
  w:(x,p)=>W_r21marine2(qm(Q(10),qd(x,p.g)),[['the arms are put the wrong way up',qm(Q(10),qd(p.g,x))],['the 10° is left out',qd(x,p.g)],['the heel is taken where the gust arm, half as much again, would meet the curve',qm(Q(15),qd(x,p.g))]]),
  ln:(x,p,r)=>'10° × '+qs(x)+' ÷ '+p.gs+' = '+r});
sd('21·marine2.arms','21·marine2','righting and wind arms',()=>pick([Q(1,20),Q(1,10),Q(3,20),Q(1,5),Q(1,4),Q(3,10)]));
//@st
const PR_r21marine2=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21marine2={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21marine2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21marine2){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21marine2[b]) continue; const [lo,hi]=BS_r21marine2[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21marine2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!(u==='raw'?RAW_r21marine2(v):OK_r21marine2(v,u))||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DS_r21marine2=a=>{ let n=a.p, d=a.q, k=0; while(k<4&&n%d!==0){ n*=10; k++; } if(n%d!==0) return qs(a); const t=String(Math.abs(n/d)).padStart(k+1,'0'); return (a.p<0?'−':'')+(k?t.slice(0,t.length-k)+'.'+t.slice(t.length-k):t); };
const RAW_r21marine2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000, F_r21marine2=a=>a.p/a.q, sub_r21marine2=(a,b)=>qa(a,qn(b));
const HEEL_r21marine2=[[Q(1,2),'30°, whose sine is 1/2'],[Q(3,5),'the heel whose sine is 3/5'],[Q(4,5),'the heel whose sine is 4/5']];
/* righting-arm: metres of KG to metres of righting arm, keel arm − KG sin θ */
T('21·marine2.arm','21·marine2','metres','metres','the righting-arm technique',
  (q,c)=>{ const g=F_r21marine2(q.v); if(g<1/2||g>30) return null; const C=[]; HEEL_r21marine2.forEach(H=>[Q(1,5),Q(2,5),Q(3,5),Q(1,2),Q(1,4),Q(3,10)].forEach(z=>{ const K=qa(qm(q.v,H[0]),z); if(OK_r21marine2(K,'metres')&&K.q<=20) C.push([H,K,z]); }));
    const c0=pk(C); return c0?{s:c0[0][0],h:c0[0][1],K:c0[1]}:null; },
  p=>'that is the height of a ship’s balance point above its keel, loose liquid already allowed for; heeled to '+p.h+', its book gives a keel arm of '+DS_r21marine2(p.K)+' m, and the balance point stands out to the low side by its height times the sine of the heel: find the righting arm in metres',
  (p,x)=>sub_r21marine2(p.K,qm(x,p.s)),
  (p,x)=>{ const r=sub_r21marine2(p.K,qm(x,p.s)); return V_r21marine2(r,'metres',[[sub_r21marine2(p.K,x).p>0?sub_r21marine2(p.K,x):null,'the whole height is taken off, not its sideways share'],[qa(p.K,qm(x,p.s)),'the balance point’s share is added'],[qm(x,p.s),'the balance point’s share is taken as the arm'],[sub_r21marine2(p.K,qm(x,qa(Q(1),qn(p.s)))),'one less the sine is used']]); });
/* righting-arm: metres of rise of the balance point to metres lost off the arm at a heel, rise × sin θ */
T('21·marine2.loss','21·marine2','metres','metres','the righting-arm technique',
  q=>{ const g=F_r21marine2(q.v); if(g>5) return null; const H=pk(HEEL_r21marine2.filter(H=>OK_r21marine2(qm(q.v,H[0]),'metres'))); return H?{s:H[0],h:H[1]}:null; },
  p=>'that is how far a ship’s balance point rises when containers are stacked high on deck; every righting arm loses that rise times the sine of the heel: find what the arm loses at '+p.h+', in metres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21marine2(qm(x,p.s),'metres',[[x,'the whole rise is taken off at every heel'],[qd(x,p.s),'the rise is divided by the sine'],[qm(x,qa(Q(1),qn(p.s))),'one less the sine is used, as if the loss were largest near upright']]));
/* area: newtons of a ship's weight to kilojoules of work to heel it, weight × area under the curve (metre radians) */
T('21·marine2.work','21·marine2','newtons','kilojoules','the area technique',
  q=>{ const W=F_r21marine2(q.v); if(W<1000) return null; const A=pk([[Q(1,10),'0.1'],[Q(3,20),'0.15'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(1,20),'0.05']].filter(([a])=>{ const v=qm(q.v,qd(a,Q(1000))); return OK_r21marine2(v,'kilojoules'); })); return A?{a:A[0],as:A[1]}:null; },
  p=>'that is the weight of a vessel whose righting curve, with heel in radians, has an area of '+p.as+' metre radians up to some heel; a turning effect times the angle turned is work, so the work to heel it that far is its weight times the area: find it in kilojoules',
  (p,x)=>qm(x,qd(p.a,Q(1000))),
  (p,x)=>V_r21marine2(qm(x,qd(p.a,Q(1000))),'kilojoules',[[qm(x,p.a),'the joules are read as kilojoules'],[qd(x,qm(p.a,Q(1000))),'the weight is divided by the area'],[qm(x,qd(p.a,Q(2000))),'the area is halved, as for a triangle, though it is already the area']]));
/* wind-arm: square metres of side above water to kilonewton metres of turning, 504 Pa on the side times the height to half the draught */
T('21·marine2.push','21·marine2','square metres','kilonewton metres of turning','the wind-arm technique',
  q=>{ const a=F_r21marine2(q.v); if(a<1||a>20000) return null; const h=pk([2,4,5,6,8,10,12,14,15,20,25].filter(h=>RAW_r21marine2(qm(q.v,Q(504*h,1000))))); return h?{h}:null; },
  p=>'that is the side a ship shows above the water to a beam wind; the rules fix the wind’s push at 504 pascals, newtons on each square metre, acting at the middle of that side, which stands '+p.h+' m above half the draught, where the water pushes back: find the turning effect, the push times that height, in kilonewton metres',
  (p,x)=>qm(x,Q(504*p.h,1000)),
  (p,x)=>V_r21marine2(qm(x,Q(504*p.h,1000)),'raw',[[qm(x,Q(504,1000)),'the height is left out, the push given'],[qm(x,Q(252*p.h,1000)),'the height is halved again'],[qm(x,Q(756*p.h,1000)),'the gust, half as much again, is used for the steady wind'],[qm(x,Q(504*p.h)),'the newton metres are not turned into kilonewton metres']]));
/* wind-arm: newtons of wind push to newton metres of turning push, push × the height from the side's middle to half the draught */
T('21·marine2.turn','21·marine2','newtons','kilonewton metres of turning','the wind-arm technique',
  q=>{ const F=F_r21marine2(q.v); if(F<100) return null; const h=pk([2,4,5,8,10,12,14,15,20].filter(h=>RAW_r21marine2(qm(q.v,Q(h,1000))))); return h?{h}:null; },
  p=>'that is a beam wind’s push on a ship’s side, whose middle stands '+p.h+' m above half the ship’s draught, where the water pushes back; the two pushes make a turning effect of the push times that height: find it in kilonewton metres',
  (p,x)=>qm(x,Q(p.h,1000)),
  (p,x)=>V_r21marine2(qm(x,Q(p.h,1000)),'raw',[[qd(x,Q(1000*p.h)),'the push is divided by the height'],[qm(x,Q(p.h,2000)),'the height is halved again'],[qm(x,Q(2*p.h,1000)),'the water’s push is counted as a second turning effect on top'],[qm(x,Q(p.h)),'the newtons are not turned into kilonewtons']]));
/* wind-arm: kilonewton metres of turning to metres of wind arm, over the ship's weight */
T('21·marine2.windarm','21·marine2','kilonewton metres of turning','metres','the wind-arm technique',
  q=>{ const M=F_r21marine2(q.v); if(M<10) return null; const W=pk([[100,'100 MN'],[200,'200 MN'],[50,'50 MN'],[20,'20 MN'],[400,'400 MN'],[10,'10 MN'],[5,'5 MN'],[2,'2 MN'],[1,'1 MN']].filter(([w])=>{ const v=qd(q.v,Q(w*1000)); return OK_r21marine2(v,'metres')&&F_r21marine2(v)<=3; })); return W?{w:W[0],ws:W[1]}:null; },
  p=>'that is the turning effect a beam wind puts on a vessel that weighs '+p.ws+'; the wind arm, drawn on the same page as the righting curve, is that turning effect over the weight: find it in metres',
  (p,x)=>qd(x,Q(p.w*1000)),
  (p,x)=>V_r21marine2(qd(x,Q(p.w*1000)),'metres',[[qd(x,Q(p.w)),'the meganewtons are read as kilonewtons'],[qm(qd(x,Q(p.w*1000)),Q(3,2)),'the gust arm is given, not the steady'],[qd(x,Q(p.w*2000)),'the weight is doubled, as if the water’s push were added']]));
/* gust: metres of steady wind arm to metres of gust arm, half as much again */
T('21·marine2.gust','21·marine2','metres','metres','the gust technique',
  q=>{ const a=F_r21marine2(q.v); return a<=2&&OK_r21marine2(qm(q.v,Q(3,2)),'metres')?{}:null; },
  ()=>'that is a ship’s steady wind arm, and the rules take a gust half as much again as the steady wind, striking at the end of a roll to windward: find the gust arm in metres',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r21marine2(qm(x,Q(3,2)),'metres',[[qm(x,Q(1,2)),'only the half added is given'],[qm(x,Q(2)),'the gust is taken as twice the wind'],[qm(x,Q(9,4)),'the gust’s push is squared, as for a speed half as much again']]));
//@src
S('21·marine2.s_kg','21·marine2','metres','a ship’s balance point',()=>{ const n=pk([6,7,8,9,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads a cargo ship’s loading computer at '+AT()+': the balance point stands '+n+' m above the keel.'}; });
S('21·marine2.s_side','21·marine2','square metres','a ship’s side above water',()=>{ const n=pk([500,1000,1250,1500,2000,2500]), w=pk(WHO); return {v:Q(n),story:w+' works out from a ship’s drawings at '+AT()+' that it shows '+n.toLocaleString('en-US')+' square metres of side above the water.'}; });
