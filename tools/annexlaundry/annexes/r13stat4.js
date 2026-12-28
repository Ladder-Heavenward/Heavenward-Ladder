/* 13·stat4 What Else Can a Line Through the Points Say? (statistics, rung 13). Techniques: eye, long-axis, start-and-change,
   sorted-groups, ceiling. Numbers only from the page: r of 0.3, 0.6, 0.8 and 0.95 read as heights in spreads; mothers and
   daughters with equal spreads of 6 cm and r of 0.5 (long axis 12 up, best line 6 up, gap 6); a pulse read twice with error 4
   (changes of 8); guesses 60 + 0.3 × (rank − 50); the ceiling fruit ≤ 5 × (water − 2), 20 kg needing 6 litres.
   Other heights above the mean and readings are cases. All techniques linked. */
//@nl
const W_r13stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* eye: in standard scores the best line's slope is r, so points k spreads right sit r·k spreads up on average */
nl('13·stat4.eye',{cite:'the eye technique',mk:()=>({r:pick([Q(3,10),Q(3,5),Q(4,5),Q(19,20)])}),
  say:(p,x,nm)=>'a cloud with a correlation of '+qs(p.r)+' is put in standard scores, each list’s spread 1; give how many spreads up, on average, sit the points '+nm+' spreads right of the middle',
  f:(x,p)=>qpos(x)&&x.p<=40?qm(x,p.r):null,
  w:(x,p)=>W_r13stat4(qm(x,p.r),[['the long-axis line, slope 1, is read instead',x],['the slope is taken as one over r',qd(x,p.r)],['the share of the spread the line holds, r², is used',qm(x,qm(p.r,p.r))],['r is given whatever the distance',p.r]]),
  ln:(x,p,r)=>qs(p.r)+' · '+qs(x)+' = '+r});
/* start-and-change: a change set against the mean of the two readings, not the first */
nl('13·stat4.mean2',{cite:'the start-and-change technique',mk:()=>({d:pick([8,-8,4,-4,6,-6])}),
  say:(p,x,nm)=>'a pulse is read '+nm+' at one visit and '+(p.d>0?p.d+' more':(-p.d)+' less')+' at the next; give the mean of the two readings, the value the change should be set against',
  f:(x,p)=>{ const n=wh(x); return n&&n>10&&n<=200?qa(x,Q(p.d,2)):null; },
  w:(x,p)=>W_r13stat4(qa(x,Q(p.d,2)),[['the first reading is used as the start',x],['the second reading is used',qa(x,Q(p.d))],['the change is halved and the readings left out',Q(Math.abs(p.d),2)],['the sum is not halved',qa(qm(x,Q(2)),Q(p.d))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(qa(x,Q(p.d)))+') ÷ 2 = '+r});
/* sorted-groups: a quarter's mean guess with equal insight, 60 + 0.3 × (rank − 50) */
nl('13·stat4.guess',{cite:'the sorted-groups technique',mk:()=>({}),
  say:(p,x,nm)=>'every member guesses their rank the same way, 60 plus 0.3 of their distance from the middle rank of 50, plus luck; give the mean guess of a quarter whose mean real rank is '+nm,
  f:x=>qpos(x)&&qlt(x,Q(101))?qa(Q(60),qm(Q(3,10),qsub(x,Q(50)))):null,
  w:x=>W_r13stat4(qa(Q(60),qm(Q(3,10),qsub(x,Q(50)))),[['each guess is taken to be the real rank',x],['the 0.3 of the distance is left out',Q(60)],['the shared hopefulness is left out, so the middle 50 is used',qa(Q(50),qm(Q(3,10),qsub(x,Q(50))))],['0.3 of the rank itself is added',qa(Q(60),qm(Q(3,10),x))]]),
  ln:(x,p,r)=>'60 + 0.3 · ('+qs(x)+' − 50) = '+r});
sd('13·stat4.counts','13·stat4','spreads, readings and ranks',()=>pick([pick([1,2,Q(1,2),Q(3,2),3]),pick([66,70,74,60,80]),pick([10,40,60,90,50])]));
//@st
const OK_r13stat4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],litres:[-3,0]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13stat4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13stat4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r13stat4=(a,b)=>qa(a,qn(b)), F_r13stat4=v=>v.p/v.q;
/* long-axis: how far a mother stands above the mean to the drift back, the gap between long axis and best line, (1 − r) × that */
T('13·stat4.gap','13·stat4','centimetres','centimetres','the long-axis technique',
  q=>{ const r=pk([Q(1,2),Q(3,10),Q(3,5),Q(4,5)].filter(r=>OK_r13stat4(qm(q.v,S_r13stat4(Q(1),r)))&&F_r13stat4(q.v)<=30)); return r?{r}:null; },
  p=>'that is how far a mother stands above the mean of mothers’ heights, and mothers and grown daughters have the same mean and the same spread, with a correlation of '+qs(p.r)+'; the long-axis line puts her daughter as far above the daughters’ mean, the best line '+qs(p.r)+' times as far: find the gap between the two lines there, the drift back, in centimetres',
  (p,x)=>qm(x,S_r13stat4(Q(1),p.r)),
  (p,x)=>V_r13stat4(qm(x,S_r13stat4(Q(1),p.r)),'centimetres',[[qm(x,p.r),'the best line’s rise is taken as the gap'],[x,'the long axis’s rise is taken as the gap'],[qd(x,p.r),'the best line is taken as steeper by the factor r'],[qa(x,qm(x,p.r)),'the two rises are added']]));
/* ceiling: a crop to the least water that allows it, along fruit ≤ 5 × (water − 2) */
T('13·stat4.ceil','13·stat4','kilograms','litres','the ceiling technique',
  (q,c)=>{ const f=F_r13stat4(q.v); return f>0&&f<=60&&OK_r13stat4(qa(qd(q.v,Q(5)),Q(2)),'litres')?{}:null; },
  ()=>'that is the fruit wanted from an apple tree in a season, and the line along the empty corner of trees’ water against fruit is fruit ≤ 5 × (water − 2), with water in litres a week; read across to the least water that allows that crop: find it in litres a week',
  (p,x)=>qa(qd(x,Q(5)),Q(2)),
  (p,x)=>V_r13stat4(qa(qd(x,Q(5)),Q(2)),'litres',[[qd(x,Q(5)),'the 2 litres where the edge starts are left off'],[qd(qa(x,Q(2)),Q(5)),'the 2 is added before dividing'],[qa(qm(x,Q(5)),Q(2)),'the line is read the wrong way, fruit taken as the water'],[S_r13stat4(qd(x,Q(5)),Q(2)),'the 2 is taken off instead of added']]));
//@src
S('13·stat4.s_tall','13·stat4','centimetres','a mother’s height above the mean',()=>{ const n=pk([2,4,6,10,12]), w=pk(WHO); return {v:Q(n),story:w+' measures at '+AT()+' that a mother stands '+n+' cm above the mean height of the mothers in a study.'}; });
S('13·stat4.s_crop','13·stat4','kilograms','fruit wanted from a tree',()=>{ const n=pk([5,10,15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' hopes to pick '+n+' kilograms of apples from one tree at '+AT()+'.'}; });
