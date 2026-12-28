/* 16·inde How Can a Robot Work Safely Beside a Person? (industrial engineering, rung 16). Techniques: workcell, flexible-feeding,
   separation, contact-limit. Numbers only from the page: a wrist holding 50 N m, a load centre 0.2 or 0.4 m out; moves at a top speed
   of 2 m/s and 8 m/s² (a move of 1.6 m takes 1.05 s); a pick of 0.6 s, a shake and look of 1.5 s, 3 pickable a look (1.1 s a part);
   braking speeds 2.0, 1.7, 1.1, 0.5, 0 m/s read every 0.1 s (0.43 m); a walk of 1.6 m/s through a whole stop of 0.5 s, 0.1 s of
   reaction; a hand of 0.6 kg, the mass that counts one over the sum of one over each mass (body parts of 1 kg and 0.5 kg are made-up cases). Other loads, speeds, rates, picks, looks,
   readings, stop times, arm masses and allowances are made-up cases.
   No link: the workcell's reach bound (link lengths added) is linked on 16·auto5's boom; the contact-limit's speed cap needs a square
   root of the mass times the stiffness, not rational, so the energy handed over is linked instead. */
//@nl
const W_r16inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const D_r16inde=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* flexible-feeding: each part costs one pick plus the shake and look shared among the parts each look finds */
nl('16·inde.feed',{cite:'the flexible-feeding technique',mk:()=>pick([{a:Q(3,5),s:Q(3,2)},{a:Q(1,2),s:Q(3,2)},{a:Q(1,2),s:Q(1)},{a:Q(1),s:Q(2)},{a:Q(3,5),s:Q(6,5)},{a:Q(1,2),s:Q(2)}]),
  say:(p,x,nm)=>'a flexible feeder’s robot takes '+D_r16inde(p.a)+' s for each pick, and each shake and look takes '+D_r16inde(p.s)+' s and finds '+nm+' pickable parts on average; give the seconds a part',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(31))?qa(p.a,qd(p.s,x)):null,
  w:(x,p)=>W_r16inde(qa(p.a,qd(p.s,x)),[['the shake and look is charged to every part',qa(p.a,p.s)],['the pick is shared among the parts too',qd(qa(p.a,p.s),x)],['the pick is left out',qd(p.s,x)],['the shake and look is multiplied by the parts',qa(p.a,qm(p.s,x))]]),
  ln:(x,p,r)=>D_r16inde(p.a)+' + '+D_r16inde(p.s)+' ÷ '+qs(x)+' = '+r});
/* separation: braking distance by slanted tops, speeds read every 0.1 s, in centimetres: 10 × (first/2 + middles + last/2) */
nl('16·inde.brake',{cite:'the separation technique',mk:()=>({m:pick([[17,11,5],[15,10,5],[12,8,4],[8,5,2],[14,9,4],[18,12,6]])}),
  say:(p,x,nm)=>'a robot arm’s speed is read every 0.1 s as it brakes: '+nm+' m/s at first, then '+p.m.map(t=>(t/10).toFixed(1)).join(', ')+' m/s, then 0; give its braking distance by slanted tops, the area under the speed trace, in centimetres',
  f:(x,p)=>qpos(x)&&qlt(Q(p.m[0],10),x)&&qlt(x,Q(6))?qa(qm(x,Q(5)),Q(p.m.reduce((a,b)=>a+b,0))):null,
  w:(x,p)=>{ const S=p.m.reduce((a,b)=>a+b,0); return W_r16inde(qa(qm(x,Q(5)),Q(S)),[['the end readings are not halved',qa(qm(x,Q(10)),Q(S))],['the first speed is taken over the whole stop time',qm(x,Q(10*(p.m.length+1)))],['the first reading is left out',Q(S)],['the speeds are added with no time step, as metres',qa(qm(x,Q(1,2)),Q(S,10))]]); },
  ln:(x,p,r)=>'0.1 × ('+qs(x)+' ÷ 2 + '+p.m.map(t=>(t/10).toFixed(1)).join(' + ')+' + 0 ÷ 2) × 100 = '+r});
sd('16·inde.counts','16·inde','parts a look and speeds',()=>pick([pick([3,2,5,1,4,6]),pick([2,3,Q(5,2),Q(3,2)])]));
//@st
const F_r16inde=a=>a.p/a.q;
const DS_r16inde=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const SI_r16inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16inde=v=>!!v&&v.p>0&&nice(v)&&SI_r16inde(v);
const V_r16inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16inde(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* workcell: the turning effect a wrist holds to the weight it may carry with the load's centre d out, turning effect over distance */
const LD_r16inde=[Q(1,5),Q(2,5),Q(1,10),Q(1,4),Q(1,2)];
T('16·inde.payload','16·inde','newton metres of turning push','newtons','the workcell technique',
  q=>{ if(F_r16inde(q.v)>5000) return null; const d=pk(LD_r16inde.filter(d=>OK_r16inde(qd(q.v,d)))); return d?{d}:null; },
  p=>'that is the most turning effect a robot’s wrist joint can hold, read from the maker’s load chart, and the load’s centre sits '+DS_r16inde(p.d)+' m out from the wrist: find the heaviest load it may carry, as a weight in newtons',
  (p,x)=>qd(x,p.d),
  (p,x)=>V_r16inde(qd(x,p.d),[[qm(x,p.d),'the turning effect is multiplied by the distance'],[qd(x,qm(p.d,Q(49,5))),'the weight is turned into kilograms by g, though a weight is asked'],[qd(x,qm(p.d,Q(100))),'the distance is put in as centimetres']]));
/* workcell: metres of one move to its time, L/V + V/a, the area under a speed trace that speeds up and slows at a */
const MV_r16inde=[[Q(2),Q(8)],[Q(1),Q(4)],[Q(2),Q(4)],[Q(1),Q(2)],[Q(3),Q(12)],[Q(3,2),Q(6)]];
T('16·inde.move','16·inde','metres','seconds','the workcell technique',
  (q,c)=>{ if(F_r16inde(q.v)>20) return null; const k=pk(MV_r16inde.filter(([V,a])=>F_r16inde(q.v)>=F_r16inde(qd(qm(V,V),a))&&OK_r16inde(qa(qd(q.v,V),qd(V,a))))); return k?{V:k[0],a:k[1]}:null; },
  p=>'that is the length of one move of a robot arm that speeds up at a steady '+DS_r16inde(p.a)+' m/s², runs at a top speed of '+DS_r16inde(p.V)+' m/s and slows at '+DS_r16inde(p.a)+' m/s², its length the area under its speed trace: find the move’s time in seconds',
  (p,x)=>qa(qd(x,p.V),qd(p.V,p.a)),
  (p,x)=>V_r16inde(qa(qd(x,p.V),qd(p.V,p.a)),[[qd(x,p.V),'the slopes are left out, as if top speed came at once'],[qa(qd(x,p.V),qd(qm(Q(2),p.V),p.a)),'the two slopes’ time is added without taking their distance off the run at top speed'],[qd(qa(x,qn(qd(qm(p.V,p.V),p.a))),p.V),'the slopes’ distance is taken off but their time is never added']]));
/* separation: metres a second of a person's walk to the zone's depth: walk × whole stop time + the arm's terms and the reach allowance */
const ZN_r16inde=[[Q(1,2),Q(9,5)],[Q(1,2),Q(2)],[Q(2,5),Q(3,2)],[Q(1,2),Q(5,2)],[Q(3,5),Q(2)],[Q(2,5),Q(9,5)]];
T('16·inde.zone','16·inde','metres a second','metres','the separation technique',
  (q,c)=>{ if(F_r16inde(q.v)<0.5||F_r16inde(q.v)>3) return null; const k=pk(ZN_r16inde.filter(([T,D])=>OK_r16inde(qa(qm(q.v,T),D)))); return k?{T:k[0],D:k[1]}:null; },
  p=>'that is the walking speed of a person heading for a robot; a scanner and controller react in 0.1 s and the arm stands still '+DS_r16inde(p.T)+' s after a leg enters the zone, and the arm’s run while they react, its braking distance and a limb reaching past the beam add to '+DS_r16inde(p.D)+' m: find how deep the stopping zone must be, in metres',
  (p,x)=>qa(qm(x,p.T),p.D),
  (p,x)=>V_r16inde(qa(qm(x,p.T),p.D),[[p.D,'the person is taken to stand still while the arm stops'],[qm(x,p.T),'the arm’s terms and the reach allowance are left out'],[qa(qm(x,Q(1,10)),p.D),'the person’s walk is counted only while the sensor reacts']]));
/* contact-limit: kilograms of an arm's moving mass to the mass that counts against a hand of 0.6 kg, one over the sum of one overs */
T('16·inde.mass','16·inde','kilograms','kilograms','the contact-limit technique',
  (q,c)=>{ if(F_r16inde(q.v)>100||F_r16inde(q.v)<1) return null; const h=pk([Q(3,5),Q(1),Q(1,2)].filter(h=>OK_r16inde(qi(qa(qi(h),qi(q.v)))))); return h?{h}:null; },
  p=>'that is the moving mass of a robot arm built to share a cell with people, and the part of the body it could touch, '+(qe(p.h,Q(3,5))?'a hand,':'taken as a case,')+' moves with '+DS_r16inde(p.h)+' kg: find the mass that counts in a touch, one over the sum of one over each mass, in kilograms',
  (p,x)=>qi(qa(qi(p.h),qi(x))),
  (p,x)=>V_r16inde(qi(qa(qi(p.h),qi(x))),[[qa(x,p.h),'the two masses are added'],[p.h,'the body part’s mass alone is used'],[x,'the arm’s mass alone is used'],[qd(qa(x,p.h),Q(2)),'the two masses are averaged']]));
/* contact-limit: metres a second of an arm's speed to the energy it can hand over, ½mv² with the mass that counts */
const EM_r16inde=[[Q(1,2),Q(3)],[Q(2,5),Q(6,5)],[Q(9,20),Q(9,5)],[Q(3,8),Q(1)]];
T('16·inde.energy','16·inde','metres a second','joules','the contact-limit technique',
  (q,c)=>{ if(F_r16inde(q.v)>5) return null; const k=pk(EM_r16inde.filter(([m])=>OK_r16inde(qm(qm(m,Q(1,2)),qm(q.v,q.v))))); return k?{m:k[0],M:k[1]}:null; },
  p=>'that is the speed of a sharing robot’s arm of '+DS_r16inde(p.M)+' kg moving mass as it nears a hand, and the mass that counts in the touch is '+DS_r16inde(p.m)+' kg: find the energy it can hand over, in joules',
  (p,x)=>qm(qm(p.m,Q(1,2)),qm(x,x)),
  (p,x)=>V_r16inde(qm(qm(p.m,Q(1,2)),qm(x,x)),[[qm(p.m,qm(x,x)),'the energy is not halved'],[qm(qm(p.m,Q(1,2)),x),'the speed is not squared'],[qm(qm(p.M,Q(1,2)),qm(x,x)),'the arm’s whole moving mass is used, not the mass that counts']]));
//@src
S('16·inde.s_wrist','16·inde','newton metres of turning push','a robot wrist’s rating',()=>{ const n=pk([50,40,20,100,80]), w=pk(WHO); return {v:Q(n),story:w+' reads a robot’s load chart at '+AT()+': its wrist joint holds at most '+n+' newton metres.'}; });
S('16·inde.s_move','16·inde','metres','a robot’s move',()=>{ const c=pk([[Q(8,5),'1.6'],[Q(6,5),'1.2'],[Q(2),'2'],[Q(3),'3']]), v=c[0], w=pk(WHO); return {v,story:w+' measures one move of a packing robot at '+AT()+': '+c[1]+' metres from conveyor to pallet.'}; });
S('16·inde.s_walk','16·inde','metres a second','a walking speed',()=>{ const c=pk([[Q(8,5),'1.6'],[Q(6,5),'1.2'],[Q(2),'2']]), v=c[0], w=pk(WHO); return {v,story:w+' times an operator walking up to a robot cell at '+AT()+': '+c[1]+' metres a second.'}; });
S('16·inde.s_arm','16·inde','kilograms','a sharing robot’s arm',()=>{ const c=pk([[Q(3),'3'],[Q(9,5),'1.8'],[Q(6,5),'1.2']]), v=c[0], w=pk(WHO); return {v,story:w+' looks up the moving mass of a light sharing robot’s arm at '+AT()+': '+c[1]+' kilograms.'}; });
