/* 31·math4 How Do You Draw a Smooth Curve Through Points? (analysis, rung 31). Techniques: divided-difference, Neville-blend,
   strip-chain, local-slope, bell-blend, grid-blend, edge-patch, scattered-readings. Numbers only from the page: the log 1, 3, 7, 29 at
   hours 0, 1, 2, 4 (chords 2, 4, 11; second differences 1 and 7/3; top ⅓); P₀₁ = 3·3 − 2·1 = 7 at x = 3; M₍ᵢ₋₁₎ + 4Mᵢ + M₍ᵢ₊₁₎ =
   (6/h²)(second difference); bell weights P(1) = (P₁ + 4P₂ + P₃)/6; corners 10, 14, 12, 20 at x = ¼, y = ½ giving 12.5; arches of
   height 1 adding to 1 in the middle; gauges weighted by one over the distance squared. Other readings are made-up cases.
   No amount with a unit carried through, so number links only.
   No link: the local-slope technique (its weights need four chords at once, and its point is the shape, not a value). */
//@nl
const W3_r31math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* divided-difference: the second divided difference from two chords and the gap between the end inputs */
nl('31·math4.divdiff',{cite:'the divided-difference technique',mk:()=>pick([{c:2,g:2,h:1},{c:4,g:3,h:2},{c:1,g:2,h:1},{c:3,g:4,h:2},{c:2,g:3,h:1}]),
  say:(p,x,nm)=>'three readings at inputs spaced so that the end inputs are '+p.g+' apart have chord slopes '+p.c+' on the left piece and '+nm+' on the right; give the second divided difference',
  f:(x,p)=>{ const r=qd(qsub(x,Q(p.c)),Q(p.g)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r31math4(qd(qsub(x,Q(p.c)),Q(p.g)),[['the difference of the chords is not divided by the gap',qsub(x,Q(p.c))],['the chords are added, not taken apart',qd(qa(x,Q(p.c)),Q(p.g))],['the gap of one piece is used, not the gap between the end inputs',qd(qsub(x,Q(p.c)),Q(p.h))]]),
  ln:(x,p,r)=>'f[x₀, x₁, x₂] = ('+qs(x)+' − '+p.c+')/'+p.g+' = '+r});
/* Neville-blend: the value at x from two shorter runs, at the share s = (x − xᵢ)/(xⱼ − xᵢ) from the left one */
nl('31·math4.blend',{cite:'the Neville-blend technique',mk:()=>pick([{s:Q(3),b:1},{s:Q(1,2),b:4},{s:Q(1,4),b:8},{s:Q(3,2),b:6},{s:Q(2),b:3},{s:Q(3,4),b:2}]),
  say:(p,x,nm)=>'the run without its first point gives '+nm+' at the asked input and the run without its last point gives '+p.b+'; the asked input lies at the share s = '+qs(p.s)+' from the left end input; give the value of the polynomial through the whole run there',
  f:(x,p)=>{ const r=qa(qm(qsub(Q(1),p.s),Q(p.b)),qm(p.s,x)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r31math4(qa(qm(qsub(Q(1),p.s),Q(p.b)),qm(p.s,x)),[['the shares are swapped',qa(qm(p.s,Q(p.b)),qm(qsub(Q(1),p.s),x))],['the two values are averaged, whatever the share',qd(qa(x,Q(p.b)),Q(2))],['the left value is taken whole and the share added on',qa(Q(p.b),qm(p.s,x))]]),
  ln:(x,p,r)=>'(1 − '+qs(p.s)+') × '+p.b+' + '+qs(p.s)+' × '+qs(x)+' = '+r});
/* strip-chain: with both neighbouring bends 0, the chain row gives 4Mᵢ = (6/h²) × second difference */
nl('31·math4.strip',{cite:'the strip-chain technique',mk:()=>({h:pick([1,1,2,3])}),
  say:(p,x,nm)=>'in a bent strip through points '+p.h+' apart, an inner point has neighbours whose bends are both 0, and the second difference of the readings there, y₍ᵢ₋₁₎ − 2yᵢ + y₍ᵢ₊₁₎, is '+nm+'; give the bend Mᵢ',
  f:(x,p)=>qpos(x)?qd(qm(Q(6),x),Q(4*p.h*p.h)):null,
  w:(x,p)=>W3_r31math4(qd(qm(Q(6),x),Q(4*p.h*p.h)),[['the 4 on the bend is left off',qd(qm(Q(6),x),Q(p.h*p.h))],['the spacing is not squared',qd(qm(Q(6),x),Q(4*p.h))],['the 6 is left off',qd(x,Q(4*p.h*p.h))]]),
  ln:(x,p,r)=>'4Mᵢ = 6/'+(p.h*p.h)+' × '+qs(x)+', so Mᵢ = '+r});
/* bell-blend: where two pieces meet the curve sits at (P₁ + 4P₂ + P₃)/6, near the steering point, not on it */
nl('31·math4.bell',{cite:'the bell-blend technique',mk:()=>pick([{a:2,b:4},{a:0,b:6},{a:3,b:3},{a:1,b:5},{a:6,b:12},{a:12,b:0}]),
  say:(p,x,nm)=>'three neighbouring steering points of a bell-blended curve have heights '+p.a+', '+nm+' and '+p.b+'; give the height of the curve where the two pieces that share them meet',
  f:(x,p)=>qpos(x)?qd(qa(qm(Q(4),x),Q(p.a+p.b)),Q(6)):null,
  w:(x,p)=>W3_r31math4(qd(qa(qm(Q(4),x),Q(p.a+p.b)),Q(6)),[['the curve is taken to pass through its steering point',x],['the three heights are averaged evenly',qd(qa(x,Q(p.a+p.b)),Q(3))],['the weights are divided by 4, not 6, so they do not add to 1',qd(qa(qm(Q(4),x),Q(p.a+p.b)),Q(4))]]),
  ln:(x,p,r)=>'('+p.a+' + 4 × '+qs(x)+' + '+p.b+')/6 = '+r});
/* grid-blend: blend the bottom and top edges at the share u, then blend those at the share v */
nl('31·math4.grid',{cite:'the grid-blend technique',mk:()=>pick([{b:14,c:12,d:20,u:Q(1,4),v:Q(1,2)},{b:8,c:6,d:10,u:Q(1,2),v:Q(1,4)},{b:4,c:6,d:12,u:Q(3,4),v:Q(1,2)},{b:9,c:3,d:6,u:Q(1,3),v:Q(2,3)}]),
  say:(p,x,nm)=>'a grid square has corner heights '+nm+' at the bottom left, '+p.b+' at the bottom right, '+p.c+' at the top left and '+p.d+' at the top right; give the blended height at the share x = '+qs(p.u)+' across and y = '+qs(p.v)+' up',
  f:(x,p)=>{ if(!qpos(x)) return null; const lo=qa(qm(qsub(Q(1),p.u),x),qm(p.u,Q(p.b))), hi=qa(qm(qsub(Q(1),p.u),Q(p.c)),qm(p.u,Q(p.d))); return qa(qm(qsub(Q(1),p.v),lo),qm(p.v,hi)); },
  w:(x,p)=>{ const lo=qa(qm(qsub(Q(1),p.u),x),qm(p.u,Q(p.b))), hi=qa(qm(qsub(Q(1),p.u),Q(p.c)),qm(p.u,Q(p.d))), r=qa(qm(qsub(Q(1),p.v),lo),qm(p.v,hi));
    const lo2=qa(qm(qsub(Q(1),p.v),x),qm(p.v,Q(p.b))), hi2=qa(qm(qsub(Q(1),p.v),Q(p.c)),qm(p.v,Q(p.d)));
    return W3_r31math4(r,[['the four corners are averaged evenly',qd(qa(x,Q(p.b+p.c+p.d)),Q(4))],['the two shares are swapped',qa(qm(qsub(Q(1),p.u),lo2),qm(p.u,hi2))],['only the bottom edge is blended',lo],['only the top edge is blended',hi]]); },
  ln:(x,p,r)=>{ const lo=qa(qm(qsub(Q(1),p.u),x),qm(p.u,Q(p.b))), hi=qa(qm(qsub(Q(1),p.u),Q(p.c)),qm(p.u,Q(p.d))); return 'below '+qs(lo)+', above '+qs(hi)+'; '+qs(qsub(Q(1),p.v))+' × '+qs(lo)+' + '+qs(p.v)+' × '+qs(hi)+' = '+r; }});
/* edge-patch: corners 0, bottom an arch of height x at its middle, left an arch of height h: S(½, ½) = x/2 + h/2 */
nl('31·math4.patch',{cite:'the edge-patch technique',mk:()=>({h:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a four-sided hole has all four corners at height 0, a bottom edge that arches to '+nm+' at its middle, a left edge that arches to '+p.h+' at its middle, and two flat edges; give the patch’s height at the centre',
  f:(x,p)=>qpos(x)?qd(qa(x,Q(p.h)),Q(2)):null,
  w:(x,p)=>W3_r31math4(qd(qa(x,Q(p.h)),Q(2)),[['the blend shares of ½ are left out',qa(x,Q(p.h))],['each edge is blended twice, so a quarter of each is kept',qd(qa(x,Q(p.h)),Q(4))],['only the bottom and top blend is taken',qd(x,Q(2))],['only the side blend is taken',Q(p.h,2)]]),
  ln:(x,p,r)=>'½ × '+qs(x)+' + ½ × '+p.h+' − 0 = '+r});
/* scattered-readings: two gauges 1 and 2 km away, weighted by one over the distance squared: (x + b/4)/(5/4) */
nl('31·math4.idw',{cite:'the scattered-readings technique',mk:()=>({b:pick([4,6,8,10,12,14,16,20])}),
  say:(p,x,nm)=>'two gauges, one 1 km away reading '+nm+' and one 2 km away reading '+p.b+', are averaged with each weighted by one over its distance squared; give the filled-in reading',
  f:(x,p)=>qpos(x)?qd(qa(qm(Q(4),x),Q(p.b)),Q(5)):null,
  w:(x,p)=>W3_r31math4(qd(qa(qm(Q(4),x),Q(p.b)),Q(5)),[['the two readings are averaged plainly',qd(qa(x,Q(p.b)),Q(2))],['each is weighted by one over its distance, not its square',qd(qa(qm(Q(2),x),Q(p.b)),Q(3))],['the weighted sum is not divided by the total weight',qa(x,Q(p.b,4))]]),
  ln:(x,p,r)=>'('+qs(x)+' × 1 + '+p.b+' × ¼) ÷ (1 + ¼) = '+r});
sd('31·math4.readings','31·math4','readings, heights and chord slopes',()=>pick([pick([2,3,4,5,6,7,8,9,10,11,12]),pick([10,12,14,15,20,25,30])]));
