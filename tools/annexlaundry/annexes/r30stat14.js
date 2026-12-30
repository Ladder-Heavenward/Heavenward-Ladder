/* 30·stat14 How Do You Design a Fair Experiment on People? (statistics, rung 30). Techniques: group-arm, missing-control,
   attention-arm, bored-line, crossing, slot-store, shape.
   Numbers only from the page: arms 40 to 48, 45 and 41 (layout 3, being watched 4); bored line half the average of the first three
   looks (12, 10, 8 s, average 10, line 5 s); crossed cells 81, 42, 75, 56, gap 20, each cell width 3, gap width √(4 × 3²) = 6;
   slot store of 3: first word 2 + 3 = 5, second 1 + 3 = 4, then 3; still held: one before the last 2/3, two before 4/9;
   soup ratings, lines parallel when the facts add.
   Station: the bored line on seconds (looking times). Other steps are number links.
   No link: group-arm (the share with its interval needs 1.96 and a root, not exact); missing-control asks questions of a design,
   not amounts; the bell test for the looking recovery needs roots of sums of squares that are not exact. */
//@nl
const W_r30stat14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r30stat14=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* attention-arm: the treatment's effect is the treated arm's change less the attention arm's change */
nl('30·stat14.attend',{cite:'the attention-arm technique',mk:()=>{ const u=pick([1,2]); return {u,a:u+pick([2,3,4,5])}; },
  say:(p,x,nm)=>'three drawn arms start level: the treated arm, with visits, changes by '+nm+', the arm with the same visits but no treatment by '+p.a+', and the arm with neither by '+p.u+'; give the treatment’s own effect',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=999?Q(n-p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat14(Q(n-p.a),[['the treated arm is set against the untouched arm, so being watched is credited to the treatment',n-p.u],['the effect of being studied is given instead',p.a-p.u],['the treated arm’s change is taken with no comparison',n]]); },
  ln:(x,p,r)=>'treated change less attention change = '+qs(x)+' − '+p.a+' = '+r});
/* slot-store: with r slots, word k of the list (k up to r) is held (r − k) free steps plus r on average */
nl('30·stat14.hold',{cite:'the slot-store technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'a store of '+nm+' slots takes one word a step, and once it is full each new word bumps a word chosen at random; give the steps on average that the '+(p.k===1?'first':'second')+' word of a list is held, counting its free steps while the slots fill',
  f:(x,p)=>{ const r=wh(x); return r&&r>p.k&&r<=40?Q(2*r-p.k):null; },
  w:(x,p)=>{ const r=wh(x); return W_r30stat14(Q(2*r-p.k),[['the word is given the flat middle’s hold, as if the store were full when it came',r],['only the free steps are counted',r-p.k],['every slot is counted as a free step',2*r]]); },
  ln:(x,p,r)=>{ const n=wh(x); return (n-p.k)+' free steps + '+n+' = '+r; }});
/* slot-store: a full store of r slots keeps a word through j more arrivals with chance ((r − 1)/r)^j */
nl('30·stat14.stay',{cite:'the slot-store technique',mk:()=>({j:pick([1,2])}),
  say:(p,x,nm)=>'a full store of '+nm+' slots bumps one word chosen at random at each new arrival; give the chance that the word '+(p.j===1?'one':'two')+' before the last of a list is still in a slot when the list ends',
  f:(x,p)=>{ const r=wh(x); if(!r||r<2||r>12) return null; const v=Q(Math.pow(r-1,p.j),Math.pow(r,p.j)); return OK_r30stat14(v)?v:null; },
  w:(x,p)=>{ const r=wh(x), v=Q(Math.pow(r-1,p.j),Math.pow(r,p.j)); return W_r30stat14(v,[['the chance of being bumped is given',qsub(Q(1),v)],['the word is taken to stay for sure, as the last word does',1],['each arrival’s chance of a bump is taken off once, not multiplied through',qsub(Q(1),Q(p.j,r))],['one arrival is used however many come',Q(r-1,r)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '('+(n-1)+'/'+n+')'+(p.j===2?'²':'')+' = '+r; }});
/* crossing: the crossing gap is recall's advantage after a week less its advantage after five minutes */
nl('30·stat14.cross',{cite:'the crossing technique',mk:()=>{ const a=pick([70,75,80,85]); return {a,b:a-pick([2,4,6]),c:pick([40,42,45,50])}; },
  say:(p,x,nm)=>'in a two by two test, reading again scores '+p.a+' after five minutes and '+p.c+' after a week, and recalling instead scores '+p.b+' after five minutes and '+nm+' after a week; give the crossing gap, recall’s advantage after a week less its advantage after five minutes',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c&&n<=100?Q(n-p.c+p.a-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat14(Q(n-p.c+p.a-p.b),[['the two advantages are added, not subtracted',n-p.c+p.b-p.a],['only the advantage after a week is read',n-p.c],['recall’s own change from five minutes to a week is given',n-p.b]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.c+') − ('+p.b+' − '+p.a+') = '+r});
/* crossing: four independent cells of one width w give a crossing gap of width √(4w²) = 2w */
nl('30·stat14.crossw',{cite:'the crossing technique',mk:()=>({}),
  say:(p,x,nm)=>'each of the four cell averages of a two by two test has width '+nm+', and the four are independent; give the width of the crossing gap',
  f:x=>{ if(!qpos(x)) return null; const v=qm(x,Q(2)); return OK_r30stat14(v)?v:null; },
  w:x=>W_r30stat14(qm(x,Q(2)),[['the widths are added, not their squares',qm(x,Q(4))],['the width of one cell is given',x],['the squares are added but not rooted',qm(Q(4),qm(x,x))]]),
  ln:(x,p,r)=>'√(4 × '+qs(x)+'²) = 2 × '+qs(x)+' = '+r});
/* shape: with two facts added, the lines run parallel, so each fact adds its own points at every level of the other */
nl('30·stat14.add',{cite:'the shape technique',mk:()=>({g:pick([4,5,6]),k:pick([2,3])}),
  say:(p,x,nm)=>'two facts about a soup are added: it rates '+nm+' with a poor report at a high price, a good report adds '+p.g+' points at every price, and the low price adds '+p.k+' points at every report; give the rating with a good report at the low price',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qa(x,Q(p.g+p.k)); return OK_r30stat14(v)?v:null; },
  w:(x,p)=>W_r30stat14(qa(x,Q(p.g+p.k)),[['the price is left out',qa(x,Q(p.g))],['the report is left out',qa(x,Q(p.k))],['the two facts are multiplied, as in a fan',qa(x,Q(p.g*p.k))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.g+' + '+p.k+' = '+r});
sd('30·stat14.counts','30·stat14','slots, scores, widths and changes',()=>pick([pick([2,3,4]),pick([6,7,8,9,10]),pick([52,56,60,64]),pick([Q(1,2),Q(3,4),2,3])]));
//@st
const ok_r30stat14=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const W_r30stat14s=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30stat14(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bored-line: an infant's average looking time over the first three showings to the bored line, half of it */
T('30·stat14.bored','30·stat14','seconds','seconds','the bored-line technique',
  q=>{ const r=qm(q.v,Q(1,2)); return qf(q.v)>=2&&qf(q.v)<=120&&nice(r)&&ok_r30stat14(r)?{}:null; },
  ()=>'that is the average time an infant looked at one picture over its first three showings; the bored line is set at half that average, and once looking falls below it the picture is switched: find the bored line in seconds',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>W_r30stat14s(qm(x,Q(1,2)),[[x,'the average itself is taken as the line'],[qm(x,Q(3,2)),'the three times are added, not averaged, before halving'],[qm(x,Q(2)),'the average is doubled, not halved']]));
//@src
S('30·stat14.s_look','30·stat14','seconds','an infant’s first looks',()=>{ const n=pk([8,10,12,14,16,20]), w=pk(WHO); return {v:Q(n),story:w+' times how long an infant looks at a new picture over its first three showings at '+AT()+': '+n+' seconds on average.'}; });
