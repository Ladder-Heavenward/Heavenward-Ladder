/* 31·stat11 Can a Few Hidden Axes Explain a Big Table? (statistics, rung 31). Techniques: distance-map, count-map, fixed-pattern,
   agreement-key, balanced-groups, answer-led, crossing-path, own-path. Numbers only from the page: squared distances 16, 9, 25, each row
   averaging 12.5, b₁₁ = 6.25, stretches 16 and 9, farms at two and one and a half either way; squared stretch sizes 0.244 and 0.095;
   loadings .9, .8, .7, .6 with r₁₂ = .72; agreement beyond chance m = 2P − 1 = dᵢdⱼ, P(right) = (1 + d)/2, odds 19 at d = .9;
   panel σ₁ = 6, laboratory σ₁ = 2; path (.45 − .6 × .5)/(1 − .5²) = .20; four quarters, Σ(t − 1.5)² = 5, 1.4 − 2/5 = 1.0.
   Other rows, loadings, shares and spreads are made-up cases.
   No station: the only amount with a unit is the kilometre table, and the distance map turns it into a grid of products, not into
   another amount. No link: the answer-led technique picks a direction from co-spreads of whole columns, which a single number cannot carry. */
//@nl
const W3_r31stat11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* distance-map: a diagonal entry of the products grid, −½(0 − row − col + all) = row average − all/2 */
nl('31·stat11.centre',{cite:'the distance-map technique',mk:()=>({a:pick([Q(25,2),Q(10),Q(8),Q(6),Q(12),Q(20)])}),
  say:(p,x,nm)=>'in a table of squared distances, one farm’s row (and so its column) averages '+nm+' and the whole table averages '+qs(p.a)+'; its own squared distance is 0, so centring twice, halving and flipping the sign gives its diagonal entry of the products grid: give that entry',
  f:(x,p)=>{ const r=qsub(x,qm(p.a,Q(1,2))); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>{ const r=qsub(x,qm(p.a,Q(1,2))); return W3_r31stat11(r,[['the result is not halved',qsub(qm(x,Q(2)),p.a)],['the overall average is not added back',x],['the row is taken off but not the column',qm(qsub(x,p.a),Q(1,2))],['only the overall average is halved, the rows taken off whole',qsub(qm(Q(2),x),qm(p.a,Q(1,2)))]]); },
  ln:(x,p,r)=>'−½(0 − '+qs(x)+' − '+qs(x)+' + '+qs(p.a)+') = '+r});
/* distance-map: a coordinate is the root of the stretch times the square axis's entry; four farms at ±1/2 on the axis */
nl('31·stat11.coord',{cite:'the distance-map technique',mk:()=>pick([{e:Q(1,2),n:4},{e:Q(1,3),n:9}]),
  say:(p,x,nm)=>'a products grid of farm positions has a stretch of '+nm+' along one square axis, whose unit-length entries are ±'+qs(p.e)+' for the '+p.n+' farms; give how far either way along that axis the farms sit, the entry times the root of the stretch',
  f:(x,p)=>{ if(!qpos(x)) return null; const a=isq(x.p), b=isq(x.q); return a&&b?qm(Q(a,b),p.e):null; },
  w:(x,p)=>{ const a=isq(x.p), b=isq(x.q); if(!a||!b) return []; const rt=Q(a,b); return W3_r31stat11(qm(rt,p.e),[['the stretch is not rooted',qm(x,p.e)],['the axis entry is left off, the root alone taken',rt],['the root is divided by the entry',qd(rt,p.e)],['the stretch is halved, not rooted',qd(x,Q(2))]]); },
  ln:(x,p,r)=>'√'+qs(x)+' × '+qs(p.e)+' = '+r});
/* count-map: one axis's share of the whole link, its squared stretch size over the sum of the squared stretch sizes */
nl('31·stat11.share',{cite:'the count-map technique',mk:()=>({s:pick([Q(1),Q(2),Q(3),Q(1,2),Q(1,4),Q(4)])}),
  say:(p,x,nm)=>'the scaled gaps of a count table, turned, stretched and turned, have squared stretch sizes '+nm+' on the first axis and '+qs(p.s)+' on the second, and no others; give the first axis’s share of the whole link',
  f:(x,p)=>qpos(x)?qd(x,qa(x,p.s)):null,
  w:(x,p)=>W3_r31stat11(qd(x,qa(x,p.s)),[['the first is put over the second, not over the whole',qd(x,p.s)],['the second axis’s share is given',qd(p.s,qa(x,p.s))],['the two are averaged',qd(qa(x,p.s),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+qs(p.s)+') = '+r});
/* fixed-pattern: one hidden score makes each correlation the product of the two loadings */
nl('31·stat11.load',{cite:'the fixed-pattern technique',mk:()=>({l:pick([Q(9,10),Q(4,5),Q(7,10),Q(3,5),Q(1,2),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'one hidden skill drives two quizzes, the first tied to it by a loading of '+nm+' and the second by '+qs(p.l)+', each otherwise its own noise; give the correlation the pattern says the two quizzes have',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qm(x,p.l):null,
  w:(x,p)=>W3_r31stat11(qm(x,p.l),[['the loadings are averaged',qd(qa(x,p.l),Q(2))],['the smaller loading is taken as the correlation',qlt(x,p.l)?x:p.l],['one loading is divided by the other',qlt(x,p.l)?qd(x,p.l):qd(p.l,x)],['the product is squared',qm(qm(x,p.l),qm(x,p.l))]]),
  ln:(x,p,r)=>'r = '+qs(x)+' × '+qs(p.l)+' = '+r});
/* agreement-key: agreement beyond chance, 2P(agree) − 1, the product of the two competences */
nl('31·stat11.beyond',{cite:'the agreement-key technique',mk:()=>({}),
  say:(p,x,nm)=>'two people marking the same questions, each knowing an answer or else tossing a coin, agree on a share '+nm+' of them; give their agreement beyond chance, twice the share less one, the product of their competences',
  f:x=>qlt(Q(1,2),x)&&qlt(x,Q(1))?qsub(qm(x,Q(2)),Q(1)):null,
  w:x=>W3_r31stat11(qsub(qm(x,Q(2)),Q(1)),[['the share of agreement is taken as it stands, luck and all',x],['a half is taken off but not doubled',qsub(x,Q(1,2))],['the share of disagreement is given',qsub(Q(1),x)]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' − 1 = '+r});
/* agreement-key: the odds that a person of competence d is right, (1 + d)/(1 − d), whose log weights their vote */
nl('31·stat11.odds',{cite:'the agreement-key technique',mk:()=>({}),
  say:(p,x,nm)=>'a person knows an answer with chance '+nm+' and otherwise tosses a coin, so is right with chance (1 + d)/2; give the odds that they are right, whose log weights their vote',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(qa(Q(1),x),qsub(Q(1),x)):null,
  w:x=>W3_r31stat11(qd(qa(Q(1),x),qsub(Q(1),x)),[['the chance of being right is given, not the odds',qd(qa(Q(1),x),Q(2))],['the odds of knowing are given, the coin forgotten',qd(x,qsub(Q(1),x))],['the odds are taken against the whole, 1 + d over 1',qa(Q(1),x)],['the chance of being wrong is put on top',qd(qsub(Q(1),x),qa(Q(1),x))]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+') ÷ (1 − '+qs(x)+') = '+r});
/* balanced-groups: each group of columns divided by its own largest stretch size */
nl('31·stat11.scale',{cite:'the balanced-groups technique',mk:()=>pick([{s:6,o:2,g:'tasting panel',h:'laboratory'},{s:2,o:6,g:'laboratory',h:'tasting panel'},{s:4,o:3,g:'tasting panel',h:'laboratory'},{s:5,o:2,g:'tasting panel',h:'laboratory'}]),
  say:(p,x,nm)=>'a '+p.g+'’s column reads '+nm+' for one cheese, and the '+p.g+'’s columns have largest stretch size '+p.s+' (the '+p.h+'’s have '+p.o+'); before common axes are taken, give that reading scaled so the group’s strongest direction counts one',
  f:(x,p)=>qpos(x)?qd(x,Q(p.s)):null,
  w:(x,p)=>W3_r31stat11(qd(x,Q(p.s)),[['the reading is multiplied by the stretch size',qm(x,Q(p.s))],['the other group’s stretch size is used',qd(x,Q(p.o))],['the reading is divided by the stretch size squared, as if it were a spread',qd(x,Q(p.s*p.s))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* crossing-path: the path from one earlier measure to the later other one, holding the earlier value of the later one fixed */
nl('31·stat11.path',{cite:'the crossing-path technique',mk:()=>pick([{a:Q(3,5),b:Q(1,2)},{a:Q(1,2),b:Q(1,2)},{a:Q(1,3),b:Q(1,2)},{a:Q(1,2),b:Q(1,3)},{a:Q(2,3),b:Q(1,3)}]),
  say:(p,x,nm)=>'in standard units, a shop’s later sales correlate '+nm+' with its earlier shelf space and '+qs(p.a)+' with its earlier sales, and earlier sales and space correlate '+qs(p.b)+'; give the path from earlier space to later sales, the plain correlation less the part through earlier sales, over 1 − '+qs(p.b)+'²',
  f:(x,p)=>{ const r=qd(qsub(x,qm(p.a,p.b)),qsub(Q(1),qm(p.b,p.b))); return qpos(x)&&qlt(x,Q(1))&&qpos(r)?r:null; },
  w:(x,p)=>{ const t=qsub(x,qm(p.a,p.b)), r=qd(t,qsub(Q(1),qm(p.b,p.b))); return W3_r31stat11(r,[['the plain correlation is taken as the path',x],['the difference is not divided by 1 − r²',t],['the correlation is not squared below',qd(t,qsub(Q(1),p.b))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+qs(p.a)+' × '+qs(p.b)+') ÷ (1 − '+qs(p.b)+'²) = '+r});
/* own-path: the true spread of slopes, the fitted lines' spread less the noise over the sum of squared times */
nl('31·stat11.slopes',{cite:'the own-path technique',mk:()=>pick([{t:4,s:5,e:2},{t:4,s:5,e:1},{t:3,s:2,e:1},{t:5,s:10,e:2},{t:5,s:10,e:4}]),
  say:(p,x,nm)=>'each shop’s line is fitted to '+p.t+' readings at times 0 to '+(p.t-1)+', whose squared gaps from their average add to '+p.s+'; the fitted slopes have spread '+nm+' and the noise about each line has spread '+p.e+': give the spread of the true slopes',
  f:(x,p)=>{ const r=qsub(x,Q(p.e,p.s)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r31stat11(qsub(x,Q(p.e,p.s)),[['the noise is taken off whole, not over the sum of squared times',qsub(x,Q(p.e))],['the fitted spread is taken as the true one',x],['the noise share is added',qa(x,Q(p.e,p.s))],['the noise is divided by the count of times',qsub(x,Q(p.e,p.t))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.e+'/'+p.s+' = '+r});
sd('31·stat11.counts','31·stat11','averages, stretches, loadings and shares',()=>pick([pick([Q(25,2),10,12,16,9,25,36,4]),pick([Q(9,10),Q(4,5),Q(3,4),Q(2,3),Q(3,5),Q(1,2)]),pick([Q(7,5),Q(6,5),2,3,6,8])]));
