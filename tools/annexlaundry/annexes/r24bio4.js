/* 24·bio4 How Do Boxes Linked by Flows Behave? (biology, rung 24). Techniques: linked-box, peel, back-to-flows, body-share,
   dearer-upkeep. Numbers only from the page: flows 0.1 down, 0.1 out, 0.15 back; the trial equation r² + 0.35r + 0.015 = 0 with roots
   0.3 and 0.05 (sum of the three flows, product of the way out and the flow back); the peel's left over = reading − late line (69.1 −
   36.2 = 32.9); losses (Aα + Bβ)/(A + B) = (60 × 0.3 + 40 × 0.05)/100 = 0.2, the way out αβ/k_b = 0.015/0.15 = 0.1; a snail's ceiling
   20 mm closed half the gap at a time; upkeep up by a share s divides the ceiling by 1 + s (20/1.25 = 16) and the gross egg share by
   (1 + s)², less the fixed upkeep of being grown up (100 × 0.8² − 20 = 44). Other flows, shares and lengths are made-up cases.
   No link: the peel's rates and sizes need logs of readings that are not exact (the subtraction step is linked); the half-gap time
   ln 2 × 3g/m is not exact (the growth is dealt in half-gap times instead). */
//@nl
const U_r24bio4=v=>typeof v==='number'?Q(v):v;
const W_r24bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.q>=1)||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r24bio4=x=>!!x&&x.p>0&&x.q>=1;
const SQ_r24bio4=a=>{ if(!a||a.p<0) return null; const s=Math.round(Math.sqrt(a.p)), t=Math.round(Math.sqrt(a.q)); return s*s===a.p&&t*t===a.q?Q(s,t):null; };
/* linked-box: the product of the two rates is the way out times the flow back */
nl('24·bio4.prod',{cite:'the linked-box technique',mk:()=>pick([{d:Q(1,10),b:Q(3,20)},{d:Q(1,5),b:Q(1,10)},{d:Q(1,4),b:Q(1,2)},{d:Q(1,2),b:Q(1,4)},{d:Q(1,3),b:Q(1,3)}]),
  say:(p,x,nm)=>'two boxes: a share '+qs(p.d)+' of the first moves to the second each day, a share '+nm+' leaves the first down a way out, and a share '+qs(p.b)+' of the second comes back; give the product of the two fading rates',
  f:(x,p)=>P_r24bio4(x)&&x.q<=12?qm(x,p.b):null,
  w:(x,p)=>W_r24bio4(qm(x,p.b),[['the flow down and the flow back are multiplied',qm(p.d,p.b)],['the way out and the flow down are multiplied',qm(x,p.d)],['the three flows are added, giving the sum, not the product',qa(qa(x,p.d),p.b)],['the way out alone is taken',x],['the flow down alone is taken',p.d]]),
  ln:(x,p,r)=>'αβ = k_o × k_b = '+qs(x)+' × '+qs(p.b)+' = '+r});
/* linked-box: the faster rate from the sum and product of the two, the larger root of r² − (sum)r + product */
nl('24·bio4.fast',{cite:'the linked-box technique',mk:()=>({P:pick([Q(3,4),Q(1,2),Q(2),Q(6),Q(3,16),Q(1,4)])}),
  say:(p,x,nm)=>'two linked boxes fade at two rates whose sum is '+nm+' and whose product is '+qs(p.P)+', a day; give the faster rate',
  f:(x,p)=>{ if(!P_r24bio4(x)) return null; const d=SQ_r24bio4(qsub(qm(x,x),qm(Q(4),p.P))); return d&&d.p>0?qm(qa(x,d),Q(1,2)):null; },
  w:(x,p)=>{ const d=SQ_r24bio4(qsub(qm(x,x),qm(Q(4),p.P))); return W_r24bio4(qm(qa(x,d),Q(1,2)),[['the slower rate is given',qm(qsub(x,d),Q(1,2))],['the root of the spread is not halved',qa(x,d)],['the sum is shared equally',qm(x,Q(1,2))]]); },
  ln:(x,p,r)=>{ const d=SQ_r24bio4(qsub(qm(x,x),qm(Q(4),p.P))); return '('+qs(x)+' + √('+qs(x)+'² − 4 × '+qs(p.P)+')) ÷ 2 = ('+qs(x)+' + '+qs(d)+') ÷ 2 = '+r; }});
/* peel: take the late line away from a reading itself */
nl('24·bio4.left',{cite:'the peel technique',mk:()=>({l:pick([10,20,30,36,40])}),
  say:(p,x,nm)=>'a reading of the label left is '+nm+' per cent, and the late line run back to that day stands at '+p.l+' per cent; give the fast part left over',
  f:(x,p)=>P_r24bio4(x)&&qlt(U_r24bio4(p.l),x)&&x.p<=999?qsub(x,U_r24bio4(p.l)):null,
  w:(x,p)=>W_r24bio4(qsub(x,U_r24bio4(p.l)),[['the reading is divided by the late line, as if logs were taken away',qd(x,U_r24bio4(p.l))],['the late line itself is given',U_r24bio4(p.l)],['the late line is added',qa(x,U_r24bio4(p.l))]]),
  ln:(x,p,r)=>'left over = '+qs(x)+' − '+p.l+' = '+r});
/* back-to-flows: the first box's losses, (Aα + Bβ)/(A + B), all added to the first box */
nl('24·bio4.losses',{cite:'the back-to-flows technique',mk:()=>pick([{a:Q(3,10),b:Q(1,20)},{a:Q(1,2),b:Q(1,10)},{a:Q(2,5),b:Q(1,5)},{a:Q(1,4),b:Q(1,12)},{a:Q(1,2),b:Q(1,4)},{a:Q(3,5),b:Q(1,10)}]),
  say:(p,x,nm)=>'a peel of the first box’s curve gives a fast part of size '+nm+' per cent fading at '+qs(p.a)+' a day and the rest of the 100 fading at '+qs(p.b)+'; all the label started in the first box: give the first box’s losses a day, k_o + k_d',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<100?qd(qa(qm(x,p.a),qm(Q(100-n),p.b)),Q(100)):null; },
  w:(x,p)=>W_r24bio4(qd(qa(qm(x,p.a),qm(Q(100-x.p),p.b)),Q(100)),[['the sizes are swapped between the rates',qd(qa(qm(x,p.b),qm(Q(100-x.p),p.a)),Q(100))],['the two rates are averaged',qm(qa(p.a,p.b),Q(1,2))],['the fast rate alone is taken',p.a],['the slow rate alone is taken',p.b],['the sum of the rates is taken',qa(p.a,p.b)]]),
  ln:(x,p,r)=>'('+qs(x)+' × '+qs(p.a)+' + '+(100-x.p)+' × '+qs(p.b)+') ÷ 100 = '+r});
/* back-to-flows: the way out, αβ over the flow back */
nl('24·bio4.wayout',{cite:'the back-to-flows technique',mk:()=>pick([{P:Q(1,8)},{P:Q(1,4)},{P:Q(1,2)},{P:Q(3,4)},{P:Q(1,10)}]),
  say:(p,x,nm)=>'a peeled curve’s two rates multiply to '+qs(p.P)+' a day squared, and the flow back from the second box is '+nm+' a day; give the way out of the first box',
  f:(x,p)=>P_r24bio4(x)&&x.q<=20?qd(p.P,x):null,
  w:(x,p)=>W_r24bio4(qd(p.P,x),[['the product is multiplied by the flow back',qm(p.P,x)],['the flow back is divided by the product',qd(x,p.P)],['the product itself is taken',p.P],['one over the flow back is taken',qi(x)]]),
  ln:(x,p,r)=>'k_o = αβ/k_b = '+qs(p.P)+' ÷ '+qs(x)+' = '+r});
/* dearer-upkeep: the egg share at full size, gross over (1 + s)², less the fixed upkeep of being grown up */
nl('24·bio4.eggs',{cite:'the dearer-upkeep technique',mk:()=>({s:pick([Q(1,4),Q(1,2),Q(1,3),Q(1,9)]),u:pick([10,20])}),
  say:(p,x,nm)=>'at full size a snail’s egg share pays out '+nm+' units a day before the upkeep of being grown up, '+p.u+' units, comes off; upkeep per unit of body rises by a share '+qs(p.s)+', food and body share the same: give the eggs a day at the new full size',
  f:(x,p)=>{ if(!P_r24bio4(x)) return null; const k=qi(qa(Q(1),p.s)), r=qsub(qm(x,qm(k,k)),U_r24bio4(p.u)); return r.p>0?r:null; },
  w:(x,p)=>{ const k=qi(qa(Q(1),p.s)); return W_r24bio4(qsub(qm(x,qm(k,k)),U_r24bio4(p.u)),[['the egg share is taken to fall as the ceiling, not its square',qsub(qm(x,k),U_r24bio4(p.u))],['the fixed upkeep is forgotten',qm(x,qm(k,k))],['the upkeep is taken off before the fall',qm(qsub(x,U_r24bio4(p.u)),qm(k,k))]]); },
  ln:(x,p,r)=>{ const k=qi(qa(Q(1),p.s)); return qs(x)+' × '+qs(k)+'² − '+p.u+' = '+r; }});
sd('24·bio4.counts','24·bio4','shares, sizes and egg units',()=>pick([pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)]),pick([20,25,30,50,60,75,80]),pick([Q(7,20),Q(3,2),Q(5,2),Q(5,4),Q(7,2)]),pick([100,50,75,200])]));
//@st
const SI_r24bio4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24bio4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24bio4(v);
const V_r24bio4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24bio4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const GR_r24bio4=(x,L,n)=>qa(Q(L),qn(qd(qa(Q(L),qn(x)),Q(Math.pow(2,n)))));
/* body-share: a hatchling's length to its length after n half-gap times, closing half the gap to the ceiling each time */
T('24·bio4.grow','24·bio4','millimetres','millimetres','the body-share technique',
  (q,c)=>{ const o=pk([[20,1],[20,2],[16,1],[24,1],[30,1],[30,2]].filter(([L,n])=>qf(q.v)>0&&qf(q.v)<L&&OK_r24bio4(GR_r24bio4(q.v,L,n)))); return o?{L:o[0],n:o[1]}:null; },
  p=>'that is the length of a young pond snail whose fixed body share of its payout grows it toward a ceiling of '+p.L+' mm, closing half the gap that is left in each half-gap time: find its length, in millimetres, after '+(p.n===1?'one half-gap time':'two half-gap times'),
  (p,x)=>GR_r24bio4(x,p.L,p.n),
  (p,x)=>V_r24bio4(GR_r24bio4(x,p.L,p.n),[[qd(qa(Q(p.L),qn(x)),Q(Math.pow(2,p.n))),'the gap left is given, not the length'],[qa(x,Q(p.L*(Math.pow(2,p.n)-1),Math.pow(2,p.n))),'the share of the ceiling is added, not the share of the gap'],[p.n===1?qm(qa(x,Q(p.L)),Q(1,3)):GR_r24bio4(x,p.L,1),p.n===1?'the gap is taken to close by a third':'only one half-gap time is counted'],[qm(Q(p.L),Q(Math.pow(2,p.n)-1,Math.pow(2,p.n))),'the hatchling’s own length is left out']]),{par:1});
/* dearer-upkeep: the ceiling length to the new ceiling when upkeep rises by a share s */
T('24·bio4.ceiling','24·bio4','millimetres','millimetres','the dearer-upkeep technique',
  q=>{ const s=pk([Q(1,4),Q(1,2),Q(1,3),Q(1,5)].filter(s=>qf(q.v)>=2&&qf(q.v)<=200&&OK_r24bio4(qd(q.v,qa(Q(1),s))))); return s?{s}:null; },
  p=>'that is the ceiling length an animal grows toward, where upkeep eats its whole body share; salty water raises its upkeep per unit of body by a share '+qs(p.s)+', food and body share unchanged, and the ceiling is the body share’s payout over upkeep: find the new ceiling in millimetres',
  (p,x)=>qd(x,qa(Q(1),p.s)),
  (p,x)=>V_r24bio4(qd(x,qa(Q(1),p.s)),[[qm(x,qa(Q(1),qn(p.s))),'the share is taken off the length'],[qd(x,qm(qa(Q(1),p.s),qa(Q(1),p.s))),'the ceiling is taken to fall as the square, as the eggs do'],[qm(x,qa(Q(1),p.s)),'dearer upkeep is taken to raise the ceiling']]));
//@src
S('24·bio4.s_hatch','24·bio4','millimetres','a hatchling snail',()=>{ const n=pk([2,4,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' measures a pond snail just hatched in a tank at '+AT()+': '+n+' mm long.'}; });
S('24·bio4.s_full','24·bio4','millimetres','snails at full size',()=>{ const n=pk([15,20,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' finds that pond snails kept in a tank with plenty of food at '+AT()+' stop growing at '+n+' mm.'}; });
