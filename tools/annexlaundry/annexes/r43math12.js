/* 43·math12 When Can a Shape Be Cut Into Another? (mathematics, rung 43). Techniques: edge-tally, three-colour, odd-cut,
   corner-pyramid, bulging-rigid, flexing.
   No amount the walk could carry with a unit (lengths here are any length, tallies plain numbers), so number links only, on the
   page's counts: the regular pyramid's tally 6s for an edge s; doors counted 2 · inside + rim; two-sizes (1/4 has 4, 1/2 has 2,
   an odd m gives 1/m the two-size 1); four corners chosen among six; at most 2k − 4 sign changes round a face of k sides;
   V − E + F = 9 − 21 + 14 = 2 for 14 triangles.
   Every technique has a link. */
//@nl
const W_r43math12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* the two-size of p/q: strip twos from top and bottom; 2ᵏ · odd/odd has two-size 1/2ᵏ */
const T_r43math12=x=>{ let a=Math.abs(x.p), b=x.q, k=0; while(a%2===0){ a/=2; k++; } while(b%2===0){ b/=2; k--; } return {k,a,b}; };
const C_r43math12=(n,k)=>{ let r=1; for(let i=0;i<k;i++) r=r*(n-i)/(i+1); return r; };
/* edge-tally: the regular pyramid of edge s has six edges, each with f(θ) = 1, so tally 6s; a cube has 0 */
nl('43·math12.tally',{cite:'the edge-tally technique',mk:()=>({}),
  say:(p,x,nm)=>'a regular pyramid has edges '+nm+' long, and an angle reading gives its fold angle θ, with cos θ = 1/3, the value 1; give its edge tally for that reading',
  f:x=>x.p>0?qm(x,Q(6)):null,
  w:x=>W_r43math12(qm(x,Q(6)),[['the faces are counted, not the edges',qm(x,Q(4))],['the length is left out',Q(6)],['each edge is counted from both its faces',qm(x,Q(12))],['the tally is split between the two faces at each edge',qm(x,Q(3))]]),
  ln:(x,p,r)=>'6 · '+qs(x)+' · 1 = '+r});
/* three-colour: counted triangle by triangle, a door inside is met twice and a door on the rim once */
nl('43·math12.doors',{cite:'the three-colour technique',mk:()=>({r:pick([1,1,3,5])}),
  say:(p,x,nm)=>'a coloured triangle is cut into small triangles with '+nm+' doors inside the card and '+p.r+' on the rim; give the total of the doors counted triangle by triangle',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=400?Q(2*n+p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r43math12(Q(2*n+p.r),[['each inside door is counted once',n+p.r],['the rim doors are counted twice too',2*(n+p.r)],['the rim doors are left out',2*n]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' + '+p.r+' = '+r});
/* odd-cut: the two-size of a fraction 2ᵏ · odd/odd is 1/2ᵏ: halves are big, even numbers small */
nl('43·math12.twosize',{cite:'the odd-cut technique',mk:()=>({}),
  say:(p,x,nm)=>'a fraction written as 2ᵏ times an odd number over an odd number has two-size 1/2ᵏ, so halves are big and even numbers small; give the two-size of '+nm,
  f:x=>{ if(!(x.p>0)) return null; const t=T_r43math12(x); return Math.abs(t.k)<=9?(t.k>=0?Q(1,Math.pow(2,t.k)):Q(Math.pow(2,-t.k))):null; },
  w:x=>{ const t=T_r43math12(x), r=t.k>=0?Q(1,Math.pow(2,t.k)):Q(Math.pow(2,-t.k)); return W_r43math12(r,[['the fraction itself is taken as its two-size',x],['halves are taken as small, the power turned round',t.k>=0?Q(Math.pow(2,t.k)):Q(1,Math.pow(2,-t.k))],['the odd part is kept, not the power of 2',Q(t.a,t.b)],['one factor of 2 too many is counted',t.k+1>=0?Q(1,Math.pow(2,t.k+1)):Q(Math.pow(2,-t.k-1))],['one factor of 2 too few is counted',t.k-1>=0?Q(1,Math.pow(2,t.k-1)):Q(Math.pow(2,1-t.k))]]); },
  ln:(x,p,r)=>{ const t=T_r43math12(x); return qs(x)+' = 2^'+t.k+' · '+t.a+'/'+t.b+', so 1/2^'+t.k+' = '+r; }});
/* corner-pyramid: the sets of four corners, each checked for a pair joined outside */
nl('43·math12.fours',{cite:'the corner-pyramid technique',mk:()=>({}),
  say:(p,x,nm)=>'a solid has '+nm+' corners, and each triangle pyramid at its corners takes four of them; give how many sets of four corners must be checked for a pair joined outside',
  f:x=>{ const n=wh(x); return n!==null&&n>=5&&n<=13?Q(C_r43math12(n,4)):null; },
  w:x=>{ const n=wh(x); return W_r43math12(Q(C_r43math12(n,4)),[['the pairs of corners are counted',C_r43math12(n,2)],['sets of three are counted',C_r43math12(n,3)],['the order of the four is counted',n*(n-1)*(n-2)*(n-3)],['the corners are shared four to a piece',n%4===0?n/4:null]]); },
  ln:(x,p,r)=>qs(x)+' choose 4 = '+r});
/* bulging-rigid: round a face of k sides the marks change sign at most 2k − 4 times */
nl('43·math12.signs',{cite:'the bulging-rigid technique',mk:()=>({}),
  say:(p,x,nm)=>'a face of a solid has '+nm+' sides, and each edge is marked plus, minus or left blank by how its fold angle changed; give the most sign changes round that face',
  f:x=>{ const k=wh(x); return k!==null&&k>=3&&k<=99?Q(2*k-4):null; },
  w:x=>{ const k=wh(x); return W_r43math12(Q(2*k-4),[['every side is taken to change sign',k],['the sign may change twice at each side',2*k],['the 4 round each corner is taken',4],['the count is taken as odd',2*k-3]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 4 = '+r});
/* flexing: a closed solid of triangles has 2E = 3F, and a flat drawing has V − E + F = 2, so V = 2 + E/3 */
nl('43·math12.corners',{cite:'the flexing technique',mk:()=>({}),
  say:(p,x,nm)=>'a closed paper model made only of triangles has '+nm+' edges, each edge on two triangles; its surface is a flat drawing with V − E + F = 2: give its corners',
  f:x=>{ const e=wh(x); return e!==null&&e>=6&&e%3===0&&e<=999?Q(2+e/3):null; },
  w:x=>{ const e=wh(x); return W_r43math12(Q(2+e/3),[['the 2 is left out',e/3],['the faces are given, not the corners',2*e/3],['the faces are taken as a third of the edges',2+2*e/3]]); },
  ln:(x,p,r)=>'F = 2 · '+qs(x)+' ÷ 3, V = 2 + '+qs(x)+' − F = '+r});
sd('43·math12.counts','43·math12','edge lengths, doors, fractions, corners, sides and edges',()=>pick([pick([Q(1,2),Q(1,4),Q(3,8),Q(5,2),Q(3),Q(12)]),pick([4,7,10,15]),pick([6,8,9,10]),pick([3,4,5,6]),pick([12,21,30,18])]));
