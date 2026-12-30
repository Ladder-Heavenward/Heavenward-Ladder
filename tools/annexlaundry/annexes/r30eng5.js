/* 30·eng5 Why Do Random Errors Add Up to Less? (design methods, rung 30). Techniques: likely-case, square-sum, square-share,
   misfit.
   Numbers only from the page: four parts each in its top tenth with chance (1/10)⁴, one in 10 000; 16 joints shrinking 1.5 mm on
   average (24 mm, an allowance) with width 0.3 mm stack to width 1.2 mm, not 4.8; a part known only by ±t has spread t²/3; nine
   plates share 0.3 mm as 0.1 mm each by squares, 0.033 as a worst case; a plate fixed at 0.2 mm takes its square first; within
   1, 2, 3 widths 0.683, 0.954, 0.9973, so 27 in 10 000 outside three widths; the spread-bound 1/9; errors that lean wholly
   together add their widths straight. Made-up cases: the other counts of parts, budgets and fixed parts in the links.
   All techniques linked. */
//@nl
const W_r30eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r30eng5=r=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999?r:null;
/* likely-case: n independent parts all in their top tenth, out of 10 000 assemblies */
nl('30·eng5.allhigh',{cite:'the likely-case technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain has '+nm+' parts from different machines, each in the top tenth of its range with chance 1/10, independently; give how many of 10,000 assemblies have every part in its top tenth',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=4?Q(Math.pow(10,4-n)):null; },
  w:x=>{ const n=wh(x); return W_r30eng5(Q(Math.pow(10,4-n)),[['the tenths are added, not multiplied',1000*n],['the chance is taken as a tenth however many parts',1000],['one part too few is counted in the product',n>1?Math.pow(10,5-n):null],['one part too many is counted in the product',n<4?Math.pow(10,3-n):null]]); },
  ln:(x,p,r)=>'10,000 × (1/10)^'+qs(x)+' = '+r});
/* square-sum: two independent widths a and b stack to √(a² + b²) */
nl('30·eng5.pair',{cite:'the square-sum technique',mk:()=>pick([{r:Q(3,4),t:Q(5,4)},{r:Q(4,3),t:Q(5,3)},{r:Q(5,12),t:Q(13,12)},{r:Q(12,5),t:Q(13,5)}]),
  say:(p,x,nm)=>'two parts’ errors are independent; one has a spread width of '+nm+' hundredths of a millimetre and the other '+qs(p.r)+' of that; give the stack’s spread width in hundredths of a millimetre',
  f:(x,p)=>qpos(x)?R_r30eng5(qm(x,p.t)):null,
  w:(x,p)=>W_r30eng5(qm(x,p.t),[['the widths are added straight, as for errors that lean wholly together',qm(x,qa(Q(1),p.r))],['the spreads are added but the root is not taken',qm(x,qa(Q(1),qm(p.r,p.r)))],['the second width alone is kept',qm(x,p.r)],['the first width alone is kept',x]]),
  ln:(x,p,r)=>qs(x)+' · √(1 + ('+qs(p.r)+')²) = '+qs(x)+' · '+qs(p.t)+' = '+r});
/* square-sum: a part known only as ±t has spread t²/3 */
nl('30·eng5.flat',{cite:'the square-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a part is made to within '+nm+' hundredths of a millimetre either way, its error anywhere in that range with none likelier; give its spread, the average of the squared error, in square hundredths',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=30?R_r30eng5(Q(n*n,3)):null; },
  w:x=>{ const n=wh(x); return W_r30eng5(Q(n*n,3),[['the tolerance is taken as the spread width, so its square is the spread',n*n],['the range is taken as twice the tolerance',Q(4*n*n,3)],['the square is halved, not divided by 3',Q(n*n,2)],['the tolerance is not squared',Q(n,3)]]); },
  ln:(x,p,r)=>'∫ x²/(2t) dx from −t to t = t²/3 = '+qs(x)+'²/3 = '+r});
/* square-share: a fixed part takes its square of the budget first; one other part gets the root of the rest */
nl('30·eng5.fixed',{cite:'the square-share technique',mk:()=>pick([{r:Q(3,5),t:Q(4,5)},{r:Q(4,5),t:Q(3,5)}]),
  say:(p,x,nm)=>'a stack’s budget is '+nm+' hundredths of a millimetre either way, the errors independent; one part is bought at '+qs(p.r)+' of the budget and takes its square first, and one other part shares the rest; give that part’s tolerance in hundredths',
  f:(x,p)=>qpos(x)?R_r30eng5(qm(x,p.t)):null,
  w:(x,p)=>W_r30eng5(qm(x,p.t),[['the fixed part’s width is taken off straight',qm(x,qsub(Q(1),p.r))],['the squares are taken off but the root is not taken',qm(x,qsub(Q(1),qm(p.r,p.r)))],['the budget is shared in half, ignoring the fixed part',qm(x,Q(1,2))],['the fixed part’s own tolerance is given',qm(x,p.r)]]),
  ln:(x,p,r)=>qs(x)+' · √(1 − ('+qs(p.r)+')²) = '+qs(x)+' · '+qs(p.t)+' = '+r});
/* misfit: the share outside k spread widths, read from the bell, times the assemblies */
nl('30·eng5.misfit',{cite:'the misfit technique',mk:()=>({k:pick([2,3,3])}),
  say:(p,x,nm)=>'a line builds '+nm+' thousand assemblies a year to a budget set at '+p.k+' spread widths of a stack of many independent errors; the bell holds '+(p.k===3?'0.9973':'0.954')+' of them within that; give how many a year fall outside',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?R_r30eng5(Q(n*(p.k===3?27:460),10)):null; },
  w:(x,p)=>{ const n=wh(x), o=p.k===3?27:460; return W_r30eng5(Q(n*o,10),[['the share inside is used, not outside',Q(n*(p.k===3?9973:9540),10)],['the spread-bound ceiling, 1/'+(p.k*p.k)+', is taken as the count',Q(1000*n,p.k*p.k)],['the thousands are left off',Q(o,10000)],['one tail only is counted',Q(n*o,20)]]); },
  ln:(x,p,r)=>qs(x)+' × 1000 × (1 − '+(p.k===3?'0.9973':'0.954')+') = '+r});
sd('30·eng5.counts','30·eng5','parts, widths and budgets in hundredths',()=>pick([pick([1,2,3,4]),pick([3,4,5,6,8,9,10,12,13,15,16,20]),pick([5,10,13,15,20,25]),pick([1,2,5,10,20])]));
//@st
const D1_r30eng5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-7; };
const V_r30eng5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!D1_r30eng5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* square-sum: millimetres of one part's spread width to the stack's width for n equal independent parts, √n times */
const SS_r30eng5=(p,x)=>[[qm(x,Q(p.n)),'the widths are added straight, the worst case'],[x,'the stack is taken to scatter no more than one part'],[qd(x,Q(p.r)),'the root is divided by, not multiplied']];
T('30·eng5.stack','30·eng5','millimetres','millimetres','the square-sum technique',
  q=>{ const n=pk([4,9,16,25].filter(n=>{ const r=qm(q.v,Q(Math.sqrt(n))); return nice(r)&&qf(r)<=100&&D1_r30eng5(r)&&V_r30eng5(r,SS_r30eng5({n,r:Math.sqrt(n)},q.v)).length===3; })); return n?{n,r:Math.sqrt(n)}:null; },
  p=>'in a ring of '+p.n+' welded joints, each shrinking independently of the others, the spreads add, so the ring’s spread width is the root of '+p.n+', '+p.r+', times one joint’s: find the ring’s spread width in millimetres',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r30eng5(qm(x,Q(p.r)),SS_r30eng5(p,x)));
/* square-share: millimetres of budget to each of n equal parts' tolerance, the budget over √n */
const SQ_r30eng5=(p,x)=>[[qd(x,Q(p.n)),'the budget is shared as a worst case, by n'],[x,'every part is given the whole budget'],[qm(x,Q(p.r)),'the root is multiplied, not divided by']];
T('30·eng5.share','30·eng5','millimetres','millimetres','the square-share technique',
  q=>{ const n=pk([4,9,16,25].filter(n=>{ const r=qd(q.v,Q(Math.sqrt(n))); return nice(r)&&qf(r)<=100&&D1_r30eng5(r)&&V_r30eng5(r,SQ_r30eng5({n,r:Math.sqrt(n)},q.v)).length===3; })); return n?{n,r:Math.sqrt(n)}:null; },
  p=>'a stack of '+p.n+' plates whose errors are independent shares its height budget by squares, the squared shares adding to the squared budget, so each plate may have the budget over the root of '+p.n+', '+p.r+': find each plate’s tolerance in millimetres',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r30eng5(qd(x,Q(p.r)),SQ_r30eng5(p,x)));
/* square-sum: millimetres of one joint's average shrinking to the ring's allowance, the averages adding straight */
const AL_r30eng5=(p,x)=>[[qm(x,Q(Math.sqrt(p.n))),'the averages are added by squares too'],[x,'one joint’s average is taken for the ring'],[qd(x,Q(p.n)),'the average is shared out over the joints']];
T('30·eng5.allow','30·eng5','millimetres','millimetres','the square-sum technique',
  q=>{ const n=pk([4,9,16,25].filter(n=>{ const r=qm(q.v,Q(n)); return nice(r)&&qf(r)<=200&&D1_r30eng5(r)&&V_r30eng5(r,AL_r30eng5({n},q.v)).length===3; })); return n?{n}:null; },
  p=>'in a ring of '+p.n+' welded joints the average shrinking of each joint adds straight to the others’ and is met by an allowance: find the ring’s allowance for shrinking in millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r30eng5(qm(x,Q(p.n)),AL_r30eng5(p,x)));
//@src
S('30·eng5.s_joint','30·eng5','millimetres','a welded joint',()=>{ const c=pk([[Q(3,10),'0.3'],[Q(1,5),'0.2'],[Q(1,2),'0.5'],[Q(3,2),'1.5']]), n=c[0], w=pk(WHO); return {v:n,story:w+' measures the shrinking of welded joints at '+AT()+': one joint scatters with a spread width of '+c[1]+' mm.'}; });
S('30·eng5.s_budget','30·eng5','millimetres','a stack’s budget',()=>{ const c=pk([[Q(3,10),'0.3'],[Q(1,2),'0.5'],[Q(6,5),'1.2'],[Q(2),'2']]), n=c[0], w=pk(WHO); return {v:n,story:w+' is given a budget for a stack of plates at '+AT()+': its height may vary by '+c[1]+' mm either way.'}; });
