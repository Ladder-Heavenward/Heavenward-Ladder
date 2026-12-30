/* 29·math7 What Happens When You Double a Number System? (mathematics, rung 29). Techniques: doubling, give-up, sandwich,
   boost-sandwich, mirror-algebra, carry-over, screw, screw-number.
   Numbers from the page: each doubling doubles the parts, 1, 2, 4, 8, 16; a pair's undo is its conjugate over its size squared,
   |a|² + |b|²; q = cos(θ/2) + sin(θ/2) n turns by θ; u = ln 2 gives cosh u = 1.25, sinh u = 0.75, speed 0.6c; two mirrors at angle α
   turn by 2α; the grid with rows (2, 1) and (0, 1) makes area 2; a bolt of pitch 1.5 mm. Other grids, pitches and angles are made-up cases.
   No link: the screw-number technique composes turns and slides as arrows (t₂ + r₂t₁r₂*), not as one amount. */
//@nl
const W_r29math7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* give-up: each doubling doubles the parts: 1, 2, 4, 8, 16 */
nl('29·math7.parts',{cite:'the give-up technique',mk:()=>({}),
  say:(p,x,nm)=>'the real numbers are doubled again and again, '+nm+' times over; give how many real parts each number of the result has',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=4?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return n?W_r29math7(Q(Math.pow(2,n)),[['two parts are added at each doubling',Q(2*n)],['the count of doublings is squared',Q(n*n)],['one part is added at each doubling',Q(n+1)],['the real numbers are counted as the first doubling',Q(Math.pow(2,n-1))]]):[]; },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* doubling: the undo of the pair (a, b) is (a*, −b) over |a|² + |b|²; for real a and b its first part is a/(a² + b²) */
nl('29·math7.undo',{cite:'the doubling technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'a pair of real numbers (a, b) has a = '+nm+' and b = '+p.b+'; its undo is its conjugate (a, −b) over its size squared, a² + b²: give the first part of the undo',
  f:(x,p)=>x.p>0?qd(x,qa(qm(x,x),Q(p.b*p.b))):null,
  w:(x,p)=>W_r29math7(qd(x,qa(qm(x,x),Q(p.b*p.b))),[['the pair is undone part by part',qd(Q(1),x)],['the size is taken unsquared, as a + b',qd(x,qa(x,Q(p.b)))],['the conjugate is left out, so 1 over the size squared is given',qd(Q(1),qa(qm(x,x),Q(p.b*p.b)))]]),
  ln:(x,p,r)=>qs(x)+' / ('+qs(x)+'² + '+p.b+'²) = '+r});
/* sandwich: q = cos(θ/2) + sin(θ/2) n turns space by θ, twice the angle written in q */
nl('29·math7.half',{cite:'the sandwich technique',mk:()=>({}),
  say:(p,x,nm)=>'a four-part number of size 1 is written cos α + sin α n, with α = '+nm+' degrees and n an axis of length 1; give, in degrees, the turn its sandwich q v q* makes about n',
  f:x=>x.p>0&&qlt(x,Q(181))?qm(x,Q(2)):null,
  w:x=>W_r29math7(qm(x,Q(2)),[['the angle written in q is taken as the turn',x],['the angle is halved again',qd(x,Q(2))],['each side of the sandwich is taken to double it',qm(x,Q(4))]]),
  ln:(x,p,r)=>'θ = 2α = 2 · '+qs(x)+' = '+r});
/* boost-sandwich: u = ln k gives cosh u = (k² + 1)/(2k), and speed c tanh u, tanh u = (k² − 1)/(k² + 1) */
nl('29·math7.boost',{cite:'the boost-sandwich technique',mk:()=>({w:pick(['speed','stretch'])}),
  say:(p,x,nm)=>'a boost number turns spacetime by u = ln of '+nm+'; give '+(p.w==='speed'?'the boost’s speed as a share of c, tanh u':'its stretch cosh u, the γ of the boost'),
  f:(x,p)=>{ if(!(x.p>0)||!qlt(Q(1),x)) return null; const k2=qm(x,x); return p.w==='speed'?qd(qa(k2,Q(-1)),qa(k2,Q(1))):qd(qa(k2,Q(1)),qm(Q(2),x)); },
  w:(x,p)=>{ if(!qlt(Q(1),x)) return []; const k2=qm(x,x), th=qd(qa(k2,Q(-1)),qa(k2,Q(1))), ch=qd(qa(k2,Q(1)),qm(Q(2),x)), sh=qd(qa(k2,Q(-1)),qm(Q(2),x));
    return p.w==='speed'?W_r29math7(th,[['the half angle is used, as inside the boost number: tanh(u/2)',qd(qa(x,Q(-1)),qa(x,Q(1)))],['sinh u is given, not tanh u',sh],['1 over the number is taken as the share',qd(Q(1),x)]])
      :W_r29math7(ch,[['sinh u is given, not cosh u',sh],['the 1/k half of cosh is dropped',qd(x,Q(2))],['the 2 below is dropped',qm(Q(2),ch)]]); },
  ln:(x,p,r)=>p.w==='speed'?'tanh(ln k) = (k² − 1)/(k² + 1) = ('+qs(x)+'² − 1)/('+qs(x)+'² + 1) = '+r:'cosh(ln k) = (k + 1/k)/2 = ('+qs(x)+' + 1/'+qs(x)+')/2 = '+r});
sd('29·math7.nums','29·math7','doublings, parts and angles',()=>pick([1,2,3,4,2,3,30,45,60,90,Q(3,2)]));
//@st
const S4_r29math7=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* mirror-algebra: degrees between two mirrors on a hinge to degrees of the turn they make, 2α */
T('29·math7.mirror','29·math7','degrees of angle','degrees of angle','the mirror-algebra technique',
  q=>q.v.p>0&&qf(q.v)<=90&&nice(qm(q.v,Q(2)))?{}:null,
  ()=>'that is the angle between two mirrors hung on a hinge; an image in one and then in the other is turned about the hinge, and the product of the two mirror lines is a turn by twice their angle: find the turn in degrees',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>[[x,'the turn is taken as the angle between the mirrors'],[qd(x,Q(2)),'the angle is halved, as inside a four-part number'],[qm(x,Q(4)),'each mirror is taken to turn the image by twice the angle, and the two turns are added']]);
/* carry-over: square centimetres of a printed patch to square centimetres after a stretch by a grid, times its determinant */
T('29·math7.wedge','29·math7','square centimetres','square centimetres','the carry-over technique',
  q=>{ if(!(q.v.p>0)) return null; const g=pk([[2,1,0,1],[3,1,1,1],[2,1,1,3],[3,0,1,2],[2,1,1,2],[4,1,2,3]].filter(([a,b,c,d])=>{ const v=qm(q.v,Q(a*d-b*c)); return nice(v)&&S4_r29math7(v)&&qf(v)<=5000; })); return g?{a:g[0],b:g[1],c:g[2],d:g[3]}:null; },
  p=>'that is the area of a patch printed on a rubber sheet, which is then stretched by the grid with rows ('+p.a+', '+p.b+') and ('+p.c+', '+p.d+'); the carry-over multiplies a top wedge by the determinant: find the patch’s area after, in square centimetres',
  (p,x)=>qm(x,Q(p.a*p.d-p.b*p.c)),
  (p,x)=>{ const r=p.a*p.d-p.b*p.c, c=[[p.a*p.d+p.b*p.c,'the cross product bc is added, not taken off'],[p.a*p.d,'only the diagonal ad is used'],[p.a+p.d,'the diagonal is added, not multiplied'],[p.a*p.b+p.c*p.d,'the rows’ own products are used']], o=[];
    for(const [k,why] of c){ if(k!==r&&k>0&&!o.some(z=>z[2]===k)) o.push([qm(x,Q(k)),why,k]); } return o.slice(0,3).map(z=>[z[0],z[1]]); });
/* screw: degrees a bolt is turned to millimetres it moves along its axis, pitch p mm a whole turn */
T('29·math7.screw','29·math7','degrees of angle','millimetres','the screw technique',
  q=>{ if(!(q.v.p>0)) return null; const pt=pk([Q(3,2),Q(1),Q(5,4),Q(2),Q(1,2)].filter(pt=>{ const v=qd(qm(q.v,pt),Q(360)); return nice(v)&&S4_r29math7(v)&&qf(v)>=0.1; })); return pt?{pt}:null; },
  p=>'that is how far a bolt is turned in its nut, a turn about its axis with a slide along that same line; the pitch is '+qs(p.pt)+' mm, the slide for each whole turn: find how far the bolt moves along its axis, in millimetres',
  (p,x)=>qd(qm(x,p.pt),Q(360)),
  (p,x)=>[[qm(x,p.pt),'the degrees are taken as whole turns'],[qd(qm(x,p.pt),Q(180)),'a half turn is taken as a whole one'],[qd(x,qm(Q(360),p.pt)),'the turns are divided by the pitch, not multiplied']]);
//@src
S('29·math7.s_bolt','29·math7','degrees of angle','a bolt turned in its nut',()=>{ const n=pk([90,180,270,360,540,720]), w=pk(WHO); return {v:Q(n),story:w+' turns a bolt in its nut at '+AT()+': '+n+' degrees.'}; });
S('29·math7.s_patch','29·math7','square centimetres','a patch on a rubber sheet',()=>{ const n=pk([4,6,10,12,20,25]), w=pk(WHO); return {v:Q(n),story:w+' prints a patch on a rubber sheet at '+AT()+': its area is '+n+' square centimetres.'}; });
