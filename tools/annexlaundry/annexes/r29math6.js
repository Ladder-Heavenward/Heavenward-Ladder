/* 29·math6 What Does the Order of Two Motions Change? (mathematics, rung 29). Techniques: carry, flow-slope, feed-then-slope, keeper,
   point-flat, symmetry-order, nested-bracket, splitting, bracket-total.
   Numbers from the page: the current V = (y, 0) carries the stick (0, 1) to (t, 1); V = (x, y) has spread 2, so area grows at 2 × area;
   ρ sin ψ kept along a great circle, a right angle at the top; the river 40 m wide flowing at half the swimmer's speed, k = ½, with
   y = (a/2)((x/a)^(1 − k) − (x/a)^(1 + k)); a wriggle of about t²/L and a slide of about t³/L; n split steps miss by about [A, B]/(2n);
   tips a and b make an extra turn of about ½ab about z. Other speeds, widths, sines and tips are made-up cases.
   No link: the flow-slope bracket is an arrow, not one amount (the carry link already reads the tilt it comes from); the point-flat
   shortfall πKr³/3 carries π, and its share Kr²/6 needs denominators past twelve for every small circle. */
//@nl
const W_r29math6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* carry: the current V = (ky, 0) has slope grid (1, kt; 0, 1), so a stick of length L straight out from the bank is carried to (ktL, L) */
nl('29·math6.carry',{cite:'the carry technique',mk:()=>({k:pick([1,2,3]),L:pick([2,3,4])}),
  say:(p,x,nm)=>'a stream runs along the bank at speed '+(p.k===1?'':p.k)+'y at distance y out from it, and a stick '+p.L+' long lies straight out from the bank; its slope grid carries it: give how far its far end is downstream of its near end after a time '+nm,
  f:(x,p)=>x.p>0?qm(x,Q(p.k*p.L)):null,
  w:(x,p)=>W_r29math6(qm(x,Q(p.k*p.L)),[['the tilt per unit across is given, the stick’s length left out',qm(x,Q(p.k))],['the stream’s speed factor is left out',qm(x,Q(p.L))],['the stick is taken to stay straight out from the bank, since each end moves with the stream',Q(0)],['the time is squared',qm(qm(x,x),Q(p.k*p.L))]]),
  ln:(x,p,r)=>'(1, '+p.k+'t; 0, 1)(0, '+p.L+') = ('+p.k+' · '+qs(x)+' · '+p.L+', '+p.L+'): '+r});
/* feed-then-slope: for V = (ax, by) the flow slope of the area form is the spread a + b times the area */
nl('29·math6.area',{cite:'the feed-then-slope technique',mk:()=>({a:pick([1,2,3]),b:pick([1,2,3])}),
  say:(p,x,nm)=>'water spreads from a spring with V = ('+(p.a===1?'':p.a)+'x, '+(p.b===1?'':p.b)+'y); feeding V to the area form and taking d gives the spread times the area: give the rate at which a patch of area '+nm+' grows',
  f:(x,p)=>x.p>0?qm(x,Q(p.a+p.b)):null,
  w:(x,p)=>W_r29math6(qm(x,Q(p.a+p.b)),[['the two parts are multiplied, not added',qm(x,Q(p.a*p.b))],['only the first part of V is counted',qm(x,Q(p.a))],['the area is left out, so the spread alone is given',Q(p.a+p.b)],['the spread is halved',qd(qm(x,Q(p.a+p.b)),Q(2))]]),
  ln:(x,p,r)=>'d(P dy − Q dx) = ('+p.a+' + '+p.b+') dx dy: '+(p.a+p.b)+' · '+qs(x)+' = '+r});
/* keeper: on the globe ρ sin ψ is kept along a great circle, and at the farthest-north point ψ is a right angle */
nl('29·math6.keep',{cite:'the keeper technique',mk:()=>({s:pick([Q(1,2),Q(3,5),Q(4,5),Q(1,3),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a straightest path on a globe starts at distance '+nm+' from the axis, making an angle ψ with the meridian where sin ψ = '+qs(p.s)+'; give its distance from the axis at its farthest point north',
  f:(x,p)=>x.p>0?qm(x,p.s):null,
  w:(x,p)=>W_r29math6(qm(x,p.s),[['the distance is divided by sin ψ',qd(x,p.s)],['1 − sin ψ is used',qm(x,qa(Q(1),qn(p.s)))],['the kept number is taken as g²v′ with sin ψ squared',qm(x,qm(p.s,p.s))]]),
  ln:(x,p,r)=>'ρ sin ψ kept, ψ = 90° at the top: '+qs(x)+' · '+qs(p.s)+' = '+r});
/* nested-bracket: steer, drive, steer back, drive back for time t each wriggles by about t²/L; one more level slides by about t³/L */
nl('29·math6.wriggle',{cite:'the nested-bracket technique',mk:()=>({L:pick([2,3,4]),w:pick([2,3])}),
  say:(p,x,nm)=>'a car with axles '+p.L+' apart '+(p.w===2?'steers, drives, steers back and drives back, each leg':'runs a loop of wriggle and drive, one bracket nested deeper, each leg')+' for a time '+nm+'; give about how far it '+(p.w===2?'turns its heading':'slides sideways'),
  f:(x,p)=>x.p>0?qd(p.w===2?qm(x,x):qm(x,qm(x,x)),Q(p.L)):null,
  w:(x,p)=>{ const t2=qm(x,x), t3=qm(t2,x), r=qd(p.w===2?t2:t3,Q(p.L)); return W_r29math6(r,[[p.w===2?'one power more is taken, as for the slide':'one power less is taken, as for the wriggle',qd(p.w===2?t3:t2,Q(p.L))],['the time is taken once, as for a single leg',qd(x,Q(p.L))],['the axle gap multiplies, not divides',qm(p.w===2?t2:t3,Q(p.L))]]); },
  ln:(x,p,r)=>qs(x)+(p.w===2?'²':'³')+'/'+p.L+' = '+r});
/* splitting: n drift-then-kick steps miss the whole flow by about [A, B]/(2n) */
nl('29·math6.split',{cite:'the splitting technique',mk:()=>({}),
  say:(p,x,nm)=>'a flow e^(A + B) is stepped as (e^(A/n) e^(B/n))ⁿ, one easy half and then the other, with n = '+nm+'; give about how many brackets [A, B] the whole run misses by',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=6?Q(1,2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r29math6(Q(1,2*n),[['one step’s miss, 1/(2n²), is given for the whole run',Q(1,2*n*n)],['the half is dropped',Q(1,n)],['the symmetric split’s size 1/n² is used',Q(1,n*n)],['the miss is taken to grow with the steps',Q(n,2)]]):[]; },
  ln:(x,p,r)=>'[A, B]/(2n) = 1/(2 · '+qs(x)+') = '+r});
/* bracket-total: a tip by a about x and then b about y turns by about ½ab about z more than the added rates give */
nl('29·math6.extra',{cite:'the bracket-total technique',mk:()=>({b:pick([2,3,4])}),
  say:(p,x,nm)=>'a phone is tipped by '+nm+' tenths of a radian about its x axis and then by '+p.b+' tenths about its y axis; give, in hundredths of a radian, the extra turn about z that adding the rates misses',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<=5?Q(a*p.b,2):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r29math6(Q(a*p.b,2),[['the half is dropped',Q(a*p.b)],['the tips are added',Q(a+p.b)],['the bracket is counted twice over, as ab/4',Q(a*p.b,4)]]):[]; },
  ln:(x,p,r)=>'½ab = ½ · '+qs(x)+' · '+p.b+' = '+r+' hundredths'});
sd('29·math6.nums','29·math6','times, areas and steps',()=>pick([Q(1,2),1,2,3,4,5,6]));
//@st
const S4_r29math6=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* symmetry-order: metres of river width to metres carried downstream, k = ½: y = (a/2)(t − t³) at x/a = t² (not walked back) */
T('29·math6.drift','29·math6','metres','metres','the symmetry-order technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>600) return null; const t=pk([Q(1,2),Q(1,3)].filter(t=>{ const y=qm(qd(q.v,Q(2)),qa(t,qn(qm(t,qm(t,t))))); return nice(y)&&S4_r29math6(y); })); return t?{t}:null; },
  p=>'that is the width of a river crossed by a swimmer who always heads straight at a friend on the near bank while the river, flowing at half the swimmer’s speed, carries the swimmer along; scaling about the friend keeps the path, so y = (a/2)((x/a)^(1/2) − (x/a)^(3/2)): find how far downstream the swimmer is carried when '+(qe(p.t,Q(1,2))?'a quarter':'a ninth')+' of the width is left, in metres',
  (p,x)=>qm(qd(x,Q(2)),qa(p.t,qn(qm(p.t,qm(p.t,p.t))))),
  (p,x)=>{ const t=p.t, t2=qm(t,t); return [[qm(x,qa(t,qn(qm(t,t2)))),'the a/2 in front is taken as a'],[qd(x,Q(2)),'the drift is taken as the river’s speed times the straight crossing time'],[qm(qd(x,Q(2)),qa(t2,qn(qm(t2,t2)))),'x/a is used where its square root belongs']]; });
//@src
S('29·math6.s_river','29·math6','metres','a river to swim across',()=>{ const n=pk([16,32,40,48,64,80]), w=pk(WHO); return {v:Q(n),story:w+' looks at the river at '+AT()+' before swimming across: it is '+n+' m wide.'}; });
