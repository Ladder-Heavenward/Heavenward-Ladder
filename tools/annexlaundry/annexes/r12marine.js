/* 12·marine How Do You Launch and Rig a Ship? (boats and ships, rung 12). Techniques: ways-slope, fore-poppet, air-bag, righting,
   shroud, shifting-weight. Numbers only from the page: a 2,000 t hull on ways of 1 in 20, grease 0.04 at rest and 0.02 sliding;
   balance point 40 m and lift 64 m aft of the fore poppet; bags 0.6 m by 12 m at 100,000 N a square metre (100 kN), 72 t each;
   a 1 in 50 bank; a 50,000 N yacht, righting arm 0.5 m, crew of 800 N each 1.5 m out; straps 1.2 m out, margin 3; a 15,000 N bulb
   swung 1 m, tanks 1 m out each side holding 5,000 N. Other hulls, slopes, arms and distances are made-up cases.
   All techniques linked. */
//@nl
const W_r12marine=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* air-bag: the bags needed are the hull's weight over one bag's share, rounded up */
nl('12·marine.bags',{cite:'the air-bag technique',mk:()=>({s:pick([72,40,50,60,80])}),
  say:(p,x,nm)=>'a hull of '+nm+' tonnes is to roll on air bags, each carrying '+p.s+' tonnes, its working push times its patch against the hull; give the fewest bags that carry the hull, before any spares',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&n<=40000&&Math.ceil(n/p.s)<=999?Q(Math.ceil(n/p.s)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r12marine(Q(Math.ceil(n/p.s)),[['the count is rounded down, leaving part of the hull unheld',Q(Math.floor(n/p.s))],['the count is left as a fraction, not rounded up to whole bags',Q(n,p.s)],['each bag is counted twice, top and bottom',Q(Math.ceil(n/(2*p.s)))],['one bag is taken off for the one rolling out at the stern',Q(Math.ceil(n/p.s)-1)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+', rounded up = '+r});
sd('12·marine.hulls','12·marine','hull weights in tonnes',()=>pick([500,800,1000,1500,2000,2400,3000]));
//@st
const D_r12marine=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r12marine=a=>a.p/a.q, sub_r12marine=(a,b)=>qa(a,qn(b)), lt_r12marine=(a,b)=>a.p*b.q<b.p*a.q;
const SI_r12marine=v=>{ if(!v||!(v.p>0)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r12marine=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r12marine(v)>99999||qe(v,r)||(si&&!SI_r12marine(v))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ways-slope: tonnes of hull to what the trigger holds, the pull along (weight times drop over length) less the grip at rest */
T('12·marine.trigger','12·marine','tonnes','tonnes','the ways-slope technique',
  q=>{ if(F_r12marine(q.v)<10||F_r12marine(q.v)>90000) return null; const n=pk([20,15,12,10].filter(n=>nice(qm(q.v,sub_r12marine(Q(1,n),Q(1,25)))))); return n?{n}:null; },
  p=>'that is the weight of a hull on greased ways that drop 1 m for every '+p.n+' m along them; on so gentle a slope the pull along the ways is the weight times the drop over the length, and the grease holds at rest until that pull passes 0.04 of the weight: find what the trigger must hold until release, in tonnes',
  (p,x)=>qm(x,sub_r12marine(Q(1,p.n),Q(1,25))),
  (p,x)=>V_r12marine(qm(x,sub_r12marine(Q(1,p.n),Q(1,25))),[[qm(x,Q(1,p.n)),'the grease’s grip is left out'],[qm(x,Q(1,25)),'the grease’s grip is given, not the difference'],[qm(x,sub_r12marine(Q(1,p.n),Q(1,50))),'the grease’s sliding share is used for the hull at rest'],[qm(x,qa(Q(1,p.n),Q(1,25))),'the grip is added to the pull, not taken from it']]));
/* ways-slope: tonnes of hull to what drives it once sliding, the pull along less the sliding drag */
T('12·marine.drive','12·marine','tonnes','tonnes','the ways-slope technique',
  q=>{ if(F_r12marine(q.v)<10||F_r12marine(q.v)>90000) return null; const n=pk([20,25,30,40].filter(n=>nice(qm(q.v,sub_r12marine(Q(1,n),Q(1,50)))))); return n?{n}:null; },
  p=>'that is the weight of a hull already sliding down greased ways that drop 1 m for every '+p.n+' m along them; the pull along is the weight times the drop over the length, and the sliding grease drags with 0.02 of the weight: find what drives the hull down the ways, in tonnes',
  (p,x)=>qm(x,sub_r12marine(Q(1,p.n),Q(1,50))),
  (p,x)=>V_r12marine(qm(x,sub_r12marine(Q(1,p.n),Q(1,50))),[[qm(x,Q(1,p.n)),'the grease’s drag is left out'],[qm(x,Q(1,50)),'the drag is given, not what is left to drive'],[qm(x,sub_r12marine(Q(1,p.n),Q(1,25))),'the grip at rest is used for the sliding hull'],[qm(x,qa(Q(1,p.n),Q(1,50))),'the drag is added to the pull, not taken from it']]));
/* fore-poppet: tonnes of hull to the fore poppet's load when the stern lifts, W(1 − b/L) */
T('12·marine.poppet','12·marine','tonnes','tonnes','the fore-poppet technique',
  q=>{ if(F_r12marine(q.v)<10||F_r12marine(q.v)>90000) return null; const c=pk([[40,64],[40,60],[45,60],[40,50],[50,80],[30,48]].filter(([b,L])=>nice(qm(q.v,Q(L-b,L))))); return c?{b:c[0],L:c[1]}:null; },
  p=>'that is the weight of a hull sliding stern first, its balance point '+p.b+' m aft of the fore poppet; the stern lifts when the water’s lift, acting '+p.L+' m aft of the poppet, turns as hard about it as the weight does, and the poppet carries the rest: find the fore poppet’s load then, in tonnes',
  (p,x)=>qm(x,Q(p.L-p.b,p.L)),
  (p,x)=>V_r12marine(qm(x,Q(p.L-p.b,p.L)),[[qm(x,Q(p.b,p.L)),'the lift is given, not what the poppet carries'],[qm(x,Q(1,2)),'the poppet is taken to carry half the weight'],[x,'the poppet is taken to carry the whole weight, as if the water lifted nothing'],[qm(x,Q(p.L-p.b,p.b)),'the two distances are swapped in the lift’s share']]));
/* air-bag: square metres of patch to the kilonewtons one bag carries, the working push times the patch */
T('12·marine.bag','12·marine','square metres','kilonewtons','the air-bag technique',
  q=>{ if(F_r12marine(q.v)>40) return null; const k=pk([100,80,120,50].filter(k=>SI_r12marine(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the flat patch where a squeezed air bag meets a hull, and the air in the bag is '+p.k+' kilonewtons a square metre above the outside air’s pressure; only the patch against the hull carries the hull: find what the bag carries, in kilonewtons',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r12marine(qm(x,Q(p.k)),[[qm(x,Q(2*p.k)),'the patch is counted twice, top and bottom of the bag'],[qd(Q(p.k),x),'the push is divided by the patch'],[qm(x,Q(p.k,10)),'the kilonewtons are turned into tonnes on the way'],[qd(x,Q(p.k)),'the patch is divided by the push']],1));
/* righting: newtons of yacht to its righting effect, weight times righting arm */
T('12·marine.right','12·marine','newtons','newton metres of turning push','the righting technique',
  q=>{ if(F_r12marine(q.v)<1000||F_r12marine(q.v)>99999) return null; const a=pk([Q(1,2),Q(2,5),Q(3,10),Q(3,5),Q(1,4)].filter(a=>nice(qm(q.v,a)))); return a?{a}:null; },
  p=>'that is the weight of a heeled yacht, and her book gives a righting arm of '+D_r12marine(p.a)+' m at that heel, the sideways gap between her balance point and the centre of the water she pushes aside: find the turning effect that pushes her upright, in newton metres',
  (p,x)=>qm(x,p.a),
  (p,x)=>V_r12marine(qm(x,p.a),[[qd(x,p.a),'the weight is divided by the righting arm'],[qm(x,qm(p.a,Q(2))),'the arm is counted on both sides of the middle'],[qm(x,qm(p.a,Q(10))),'the newtons are taken as kilograms and times 10 again'],[qm(x,qm(p.a,Q(1,2))),'the arm is halved']]));
/* shifting-weight: newtons moved to the turning effect added, weight times the sideways distance moved */
T('12·marine.shift','12·marine','newtons','newton metres of turning push','the shifting-weight technique',
  q=>{ if(F_r12marine(q.v)<100||F_r12marine(q.v)>40000) return null; const c=pk([['rail',Q(3,2),Q(3,2)],['rail',Q(1),Q(1)],['pump',Q(1),Q(2)],['pump',Q(3,2),Q(3)],['keel',Q(1),Q(1)],['keel',Q(1,2),Q(1,2)]].filter(c=>nice(qm(q.v,c[2])))); return c?{s:c[0],d:c[1],m:c[2],pump:c[0]==='pump'}:null; },
  p=>(p.s==='rail'?'that is the weight of crew moved from the middle of a heeled yacht to sit on the high rail, '+D_r12marine(p.d)+' m out'
    :p.s==='pump'?'that is the weight of water pumped from a full low tank of a heeled yacht to the empty high one, the tanks each '+D_r12marine(p.d)+' m out from the middle'
    :'that is the weight of a keel bulb swung to the high side of a heeled yacht, its balance point moving '+D_r12marine(p.d)+' m further out')+'; moving weight to the high side adds the weight times the sideways distance it moves: find the turning effect it adds, in newton metres',
  (p,x)=>qm(x,p.m),
  (p,x)=>V_r12marine(qm(x,p.m),p.pump?[[qm(x,p.d),'only the distance out from the middle is counted, not the whole distance between the tanks'],[qd(x,p.m),'the weight is divided by the distance'],[qm(x,qm(p.m,Q(2))),'the change is counted again on the low tank']]
    :[[qd(x,p.m),'the weight is divided by the distance'],[qm(x,qm(p.m,Q(2))),'the distance is counted twice, as if pumped across'],[qm(x,qm(p.m,Q(10))),'the newtons are taken as kilograms and times 10 again']]));
/* shroud: the righting effect to the high-side wire's pull, the turning effect over the strap's distance from the middle */
T('12·marine.shroud','12·marine','newton metres of turning push','newtons','the shroud technique',
  q=>{ if(F_r12marine(q.v)<10||F_r12marine(q.v)>99999) return null; const s=pk([Q(6,5),Q(1),Q(3,2),Q(4,5),Q(2),Q(5,2),Q(1,2),Q(3),Q(5,4),Q(3,4),Q(8,5)].filter(s=>SI_r12marine(qd(q.v,s))&&nice(qd(q.v,s)))); return s?{s}:null; },
  p=>'that is the largest righting effect of a yacht, and the sails can heel her with no more; the wire holding the mast on the high side comes down to a strap '+D_r12marine(p.s)+' m out from the middle: find the wire’s working pull, in newtons',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r12marine(qd(x,p.s),[[qm(x,p.s),'the righting effect is multiplied by the strap’s distance, not divided'],[qd(x,qm(p.s,Q(2))),'the pull is shared by both wires, though the low one slackens'],[x,'the righting effect is taken as the pull'],[qd(x,qa(p.s,Q(1))),'a metre is added to the strap’s distance']],1));
/* shroud: the wire's working pull to the breaking load it is sized for, times the margin */
T('12·marine.margin','12·marine','newtons','newtons','the shroud technique',
  q=>{ if(F_r12marine(q.v)<100||F_r12marine(q.v)>30000) return null; const k=pk([3,2,4].filter(k=>SI_r12marine(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the working pull of the wire that holds a yacht’s mast up on the high side, and the wire, strap and bolts are each sized to break only at '+p.k+' times it: find the breaking load to size them for, in newtons',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r12marine(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the working pull is divided by the margin'],[qm(x,Q(p.k+1)),'the margin is added on top of the working pull'],[qm(x,Q(2*p.k)),'both wires’ pulls are counted in one'],[qa(x,Q(p.k)),'the margin is added as newtons']],1));
//@src
S('12·marine.s_hull','12·marine','tonnes','a hull to launch',()=>{ const n=pk([1000,1500,2000,2400,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' weighs up a new hull on its cradle at '+AT()+': '+n.toLocaleString('en-US')+' tonnes.'}; });
S('12·marine.s_yacht','12·marine','newtons','a yacht’s weight',()=>{ const n=pk([20000,30000,40000,50000,60000]), w=pk(WHO); return {v:Q(n),story:w+' reads a yacht’s weight from her book at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
