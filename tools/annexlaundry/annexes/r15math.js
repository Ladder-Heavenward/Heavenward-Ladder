/* 15·math Which Way Does an Inequality Bend? (mathematics, rung 15). Techniques: sorting, race, average, trap, spread, symmetric, swap.
   No amount with a unit that the page computes with beyond its teaching cases, so number links only, on what the page counts:
   prices 2, 3, 5 against slots 10, 20, 40 (280 and 190); floors 2 and 4 against 3 (20 against 18); t² and the trap's middle value and end
   mean; 6 = ⅔·8 + ⅓·2; a² + b² + c² − ab − bc − ca as half a sum of squares; 3⁴ = 81 against 4³ = 64. Other lists are made-up cases.
   No link: the race technique compares slopes of whole functions; its one number, the bound 1 + rx, is a single product. */
//@nl
const F_r15math=a=>a.p/a.q;
const W_r15math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SUM_r15math=(a,b)=>a.reduce((s,v,i)=>qa(s,qm(v,b[i])),Q(0));
const SRT_r15math=a=>a.slice().sort((u,v)=>u.p*v.q-v.p*u.q);
/* sorting: three prices against three slots' sales; the largest sum pairs both lists sorted the same way */
nl('15·math.sort',{cite:'the sorting technique',mk:()=>pick([{a:[2,3],b:[10,20,40]},{a:[1,4],b:[5,10,20]},{a:[2,5],b:[3,6,9]},{a:[3,4],b:[10,12,15]},{a:[1,2],b:[4,8,12]}]),
  say:(p,x,nm)=>'three goods priced '+p.a[0]+', '+p.a[1]+' and '+nm+' go into three slots that sell '+p.b.join(', ')+' a week whatever is in them; give the most the week can earn',
  f:(x,p)=>{ if(!qpos(x)||F_r15math(x)>60||p.a.some(v=>qe(Q(v),x))) return null; const A=SRT_r15math([Q(p.a[0]),Q(p.a[1]),x]); const r=SUM_r15math(A,p.b.map(v=>Q(v))); return r; },
  w:(x,p)=>{ const A=SRT_r15math([Q(p.a[0]),Q(p.a[1]),x]), B=p.b.map(v=>Q(v)); return W_r15math(SUM_r15math(A,B),[['the lists are sorted opposite ways, which gives the least',SUM_r15math(A,B.slice().reverse())],['the goods are paired in the order listed',SUM_r15math([Q(p.a[0]),Q(p.a[1]),x],B)],['the total price is taken times the average sales',qm(qa(qa(A[0],A[1]),A[2]),Q((p.b[0]+p.b[1]+p.b[2])/3))],['the dearest good is paired with the middle slot',SUM_r15math([A[0],A[2],A[1]],B)]]); },
  ln:(x,p,r)=>{ const A=SRT_r15math([Q(p.a[0]),Q(p.a[1]),x]); return 'sorted alike: '+A.map((v,i)=>qs(v)+'('+p.b[i]+')').join(' + ')+' = '+r; }});
/* average: two squares against two squares of the mean side; the area lost by averaging first is half the square of the gap */
nl('15·math.floors',{cite:'the average technique',mk:()=>({s:pick([2,3,4,5,6,1])}),
  say:(p,x,nm)=>'two square floors have sides '+p.s+' m and '+nm+' m, and two floors of the average side are tiled instead; give how many square metres less tile they take',
  f:(x,p)=>{ if(!qpos(x)||qe(x,Q(p.s))||F_r15math(x)>40) return null; const d=qa(x,Q(-p.s)); return qm(qm(d,d),Q(1,2)); },
  w:(x,p)=>{ const d=qa(x,Q(-p.s)), m=qd(qa(x,Q(p.s)),Q(2)); return W_r15math(qm(qm(d,d),Q(1,2)),[['the gap is squared but not halved',qm(d,d)],['half the gap is squared, for one floor only',qm(qm(d,d),Q(1,4))],['the two floors of average side are given',qm(Q(2),qm(m,m))]]); },
  ln:(x,p,r)=>p.s+'² + '+qs(x)+'² − 2('+qs(qd(qa(x,Q(p.s)),Q(2)))+')² = ½('+qs(x)+' − '+p.s+')² = '+r});
/* trap: the average height of t² over 0 to the number in hand, trapped between the middle value and the mean of the ends */
nl('15·math.trap',{cite:'the trap technique',mk:()=>({}),
  say:(p,x,nm)=>'the curve y = t², which bends up, runs from t = 0 to t = '+nm+'; give its average height there, which the trap technique puts between its value at the middle and the mean of its ends',
  f:x=>qpos(x)&&F_r15math(x)<=30?qd(qm(x,x),Q(3)):null,
  w:x=>W_r15math(qd(qm(x,x),Q(3)),[['the value at the middle is given, the low end of the trap',qd(qm(x,x),Q(4))],['the mean of the ends is given, the high end of the trap',qd(qm(x,x),Q(2))],['the area under the curve is given, not the average height',qd(qm(x,qm(x,x)),Q(3))]]),
  ln:(x,p,r)=>'area '+qs(x)+'³ ÷ 3, over the width '+qs(x)+': '+qs(x)+'² ÷ 3 = '+r});
/* spread: a point between two ends as a weighted average of them; the weight on the upper end */
nl('15·math.weight',{cite:'the spread technique',mk:()=>pick([{lo:2,hi:8},{lo:0,hi:12},{lo:1,hi:5},{lo:2,hi:10},{lo:3,hi:9},{lo:0,hi:6}]),
  say:(p,x,nm)=>'a point '+nm+' lies between '+p.lo+' and '+p.hi+', and is written as a weighted average of them with weights at least 0 adding to 1; give the weight on '+p.hi,
  f:(x,p)=>qpos(x)&&F_r15math(x)>p.lo&&F_r15math(x)<p.hi?qd(qa(x,Q(-p.lo)),Q(p.hi-p.lo)):null,
  w:(x,p)=>W_r15math(qd(qa(x,Q(-p.lo)),Q(p.hi-p.lo)),[['the weight on '+p.lo+' is given',qd(qa(Q(p.hi),qn(x)),Q(p.hi-p.lo))],['the point is divided by the upper end',qd(x,Q(p.hi))],['equal weights are taken, as for the mean',Q(1,2)]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.lo+') ÷ ('+p.hi+' − '+p.lo+') = '+r});
/* symmetric: a² + b² + c² − ab − bc − ca, as half the sum of the squared gaps */
nl('15·math.sym',{cite:'the symmetric technique',mk:()=>pick([{b:1,c:2},{b:2,c:4},{b:1,c:3},{b:3,c:5},{b:2,c:2},{b:1,c:1}]),
  say:(p,x,nm)=>'three square panels have sides '+nm+', '+p.b+' and '+p.c+', and three oblong panels pair the sides round; give how much more the squares cover than the oblongs',
  f:(x,p)=>{ if(!qpos(x)||F_r15math(x)>30) return null; const r=qa(qa(qa(qm(x,x),Q(p.b*p.b+p.c*p.c)),qn(qm(x,Q(p.b+p.c)))),Q(-p.b*p.c)); return r.p>0?r:null; },
  w:(x,p)=>{ const sq=qa(qm(x,x),Q(p.b*p.b+p.c*p.c)), ob=qa(qm(x,Q(p.b+p.c)),Q(p.b*p.c)), r=qa(sq,qn(ob)); return W_r15math(r,[['the half is left off the sum of squared gaps',qm(r,Q(2))],['the squares’ area is given',sq],['the oblongs’ area is given',ob]]); },
  ln:(x,p,r)=>'½[('+qs(x)+' − '+p.b+')² + ('+p.b+' − '+p.c+')² + ('+p.c+' − '+qs(x)+')²] = '+r});
/* swap: of nᵐ and mⁿ with whole n < m, the larger count of codes; from 3 up the smaller base with the larger power wins, 2 and 3 the exception, 2 and 4 equal */
nl('15·math.swap',{cite:'the swap technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'one code lock has '+nm+' symbols on each dial and '+p.k+' more dial'+(p.k===1?'':'s')+' than symbols; another swaps the two counts, as many dials as the first has symbols; give the larger count of codes',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const a=Math.pow(n,n+p.k), b=Math.pow(n+p.k,n); return Math.max(a,b)<=999?Q(Math.max(a,b)):null; },
  w:(x,p)=>{ const n=wh(x), a=Math.pow(n,n+p.k), b=Math.pow(n+p.k,n); return W_r15math(Q(Math.max(a,b)),[['the larger base is taken to win',b],['the smaller base with the larger power is taken to win always',a],['dials and symbols are multiplied, not raised',n*(n+p.k)],['the two counts are added',a+b],['one dial too few is counted',Math.pow(n,n+p.k-1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n+' to the power '+(n+p.k)+' is '+Math.pow(n,n+p.k)+', '+(n+p.k)+' to the power '+n+' is '+Math.pow(n+p.k,n)+': the larger is '+r; }});
sd('15·math.counts','15·math','prices, sides and points',()=>pick([pick([2,3,4,5,6]),pick([1,2,3,4,5,6,7,8,9,10]),pick([Q(1,2),Q(3,2),Q(5,2)])]));
