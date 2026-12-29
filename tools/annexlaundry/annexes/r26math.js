/* 26·math How Do Loops in the Complex Plane Evaluate Real Sums? (mathematics, rung 26). Techniques: balanced-value, detour, two-branch,
   scale, pole, coefficient-reading, alternating-loop.
   No amount with a unit on the page, so no stations and no sources: number links only, on what the page computes exactly.
   Numbers from the page: the balanced value of 1/x from −1 to 2 is ln 2, ln of b over a; u = x − a/x has slope 1 + a/x²;
   S[f(2x)] = 2^(−s) Sf; the sum of C(n, k)(−1)^k/(k + 1) is 1/(n + 1).
   No link: the detour and the whole-line answers carry π; the pole and coefficient-reading residues are (−1)^k/k!, signed and soon
   beyond twelfths, and Γ(s)Γ(1 − s) = π/sin πs carries π. */
//@nl
const W_r26math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26math=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* balanced-value: the balanced value of 1/x from −a to b, a centred gap cut round 0, is ln b − ln a = ln(b/a) */
nl('26·math.bal',{cite:'the balanced-value technique',mk:()=>({b:pick([2,3,4,6,8,12])}),
  say:(p,x,nm)=>'the area under 1/x runs from a point '+nm+' to the left of 0 to '+p.b+', straight through the bad point 0; cut out a gap from −ε to ε and let it close: the balanced value is the log of a number, so give that number',
  f:(x,p)=>x.p>0?G_r26math(qd(Q(p.b),x)):null,
  w:(x,p)=>W_r26math(qd(Q(p.b),x),[['the ends are multiplied, as if the two pieces added',qm(Q(p.b),x)],['the share is put upside down',qd(x,Q(p.b))],['the left piece is taken to vanish, leaving ln b alone',Q(p.b)]]),
  ln:(x,p,r)=>'ln ε − ln '+qs(x)+' + ln '+p.b+' − ln ε = ln('+p.b+'/'+qs(x)+'), the number '+r});
/* two-branch: the substitution u = x − a/x climbs on each half line with slope 1 + a/x² */
nl('26·math.slope',{cite:'the two-branch technique',mk:()=>({a:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'the substitution u = x − '+p.a+'/x is used on the whole line; give its slope at x = '+nm+', the stretch it puts on that point',
  f:(x,p)=>x.p>0?G_r26math(qa(Q(1),qd(Q(p.a),qm(x,x)))):null,
  w:(x,p)=>W_r26math(qa(Q(1),qd(Q(p.a),qm(x,x))),[['the slope of −a/x is taken as −a/x², so it is taken away',qsub(Q(1),qd(Q(p.a),qm(x,x))).p>0?qsub(Q(1),qd(Q(p.a),qm(x,x))):null],['x is not squared',qa(Q(1),qd(Q(p.a),x))],['the slope of x, 1, is left out',qd(Q(p.a),qm(x,x))],['the stretch is put upside down',qd(Q(1),qa(Q(1),qd(Q(p.a),qm(x,x))))]]),
  ln:(x,p,r)=>'1 + '+p.a+'/'+qs(x)+'² = '+r});
/* scale: squeezing the input by c multiplies the scale integral at s by c^(−s) */
nl('26·math.squeeze',{cite:'the scale technique',mk:()=>({s:pick([1,2,3])}),
  say:(p,x,nm)=>'a function f is squeezed to f(cx) with c = '+nm+'; give what its scale integral, the integral from 0 to ∞ of x^(s − 1) f(x), is multiplied by at s = '+p.s,
  f:(x,p)=>{ if(!(x.p>0)||x.p===x.q) return null; let v=Q(1); for(let i=0;i<p.s;i++) v=qd(v,x); return G_r26math(v); },
  w:(x,p)=>{ let v=Q(1), u=Q(1); for(let i=0;i<p.s;i++){ v=qd(v,x); u=qm(u,x); } return W_r26math(v,[['the power is taken as +s, not −s',u],['the squeeze is taken to divide by c, whatever s',qd(Q(1),x)],['the power is taken as 1 − s',p.s===1?Q(1):(()=>{ let t=Q(1); for(let i=0;i<p.s-1;i++) t=qd(t,x); return t; })()],['the power is taken as s − 1',p.s===1?null:(()=>{ let t=Q(1); for(let i=0;i<p.s-1;i++) t=qm(t,x); return t; })()]]); },
  ln:(x,p,r)=>'y = cx: c^(−s) = '+qs(x)+'^(−'+p.s+') = '+r});
/* alternating-loop: the sum of C(n, k)(−1)^k/(k + 1) is minus the residue at −1, 1/(n + 1) */
nl('26·math.alt',{cite:'the alternating-loop technique',mk:()=>({}),
  say:(p,x,nm)=>'the sum of C(n, k)(−1)^k/(k + 1) over k from 0 to n is taken with n = '+nm+'; f(z) = 1/(z + 1) has one pole, at −1, and the loop turns the sum into its residue: give the sum',
  f:x=>{ const n=wh(x); return n&&n<=11?Q(1,n+1):null; },
  w:x=>{ const n=wh(x); return W_r26math(Q(1,n+1),[['the residue at −1 is given without its sign and power, as 1 over n',Q(1,n)],['the answer is taken from 1, as if the first term stood alone',Q(n,n+1)],['the last term alone, 1/(n + 1), is doubled for both ends',Q(2,n+1)],['the sum is taken to be 1 over n + 2',Q(1,n+2)]]); },
  ln:(x,p,r)=>'residue at −1 gives (−1)^n · (−(−1)^(n + 1))/(n + 1) = 1/('+qs(x)+' + 1) = '+r});
sd('26·math.counts','26·math','ends, squeezes and counts',()=>pick([pick([1,2,3,4,5,6,7,8,9,10]),pick([2,3,Q(1,2)]),pick([Q(1,2),Q(3,2),Q(2,3),1,2,3])]));
