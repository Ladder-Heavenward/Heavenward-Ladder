/* 27·eng How Do You Weigh Criteria by Comparing Pairs? (engineering, rung 27). Techniques: pair-weights, strain, one-job-one-setting, staircase.
   Numbers from the page: judged ratios on a scale from 1 to 9, each mirror entry one over its mirror; four criteria answer six pairs;
   two criteria whose judgement agrees give weights x/(x + 1) and 1/(x + 1); the strain of a pair is half of x + 1/x, less 1;
   the strain score is (λ − n)/(n − 1); cocoa is set water first, then powder at 4 g in every 100 mL (250 mL takes 10 g; 3.2 g is the old strength).
   No link: the one-job-one-setting technique reads which marks a grid has (on the middle, a staircase, tangled), not an amount. */
//@nl
const W_r27eng=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27eng=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* pair-weights: the mirror entry of a comparison grid is one over its mirror */
nl('27·eng.mirror',{cite:'the pair-weights technique',mk:()=>({}),
  say:(p,x,nm)=>'in a comparison grid one criterion is judged '+nm+' times as important as another, on the scale from 1 to 9; give the mirror entry, the second criterion over the first',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W_r27eng(Q(1,n),[['the mirror entry is copied, as if the grid were the same both ways',Q(n)],['the scale is read from the top, 10 less the judgement',Q(10-n)],['the judgement is turned into a share of the pair, 1 over x + 1',Q(1,n+1)]]); },
  ln:(x,p,r)=>'mirror entry = 1 ÷ '+qs(x)+' = '+r});
/* pair-weights: a full grid of n criteria asks one judgement for each pair above the middle */
nl('27·eng.pairs',{cite:'the pair-weights technique',mk:()=>({}),
  say:(p,x,nm)=>'a comparison grid is filled for '+nm+' criteria; the middle is all 1 and each entry below it is one over its mirror; give how many judgements must be asked',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r27eng(Q(n*(n-1)/2),[['each pair is asked twice, once each way',Q(n*(n-1))],['every entry is asked, the middle too',Q(n*n)],['only the first criterion is set against the others',Q(n-1)],['the middle is left out but each pair asked both ways is halved twice',Q(n*(n-1)/4)]]); },
  ln:(x,p,r)=>'pairs = '+qs(x)+' · ('+qs(x)+' − 1) ÷ 2 = '+r});
/* pair-weights: two criteria, the first judged x times the second; agreeing weights add to 1 */
nl('27·eng.share',{cite:'the pair-weights technique',mk:()=>({}),
  say:(p,x,nm)=>'a choice rests on two criteria only, and the first is judged '+nm+' times as important as the second; scale the weights to add to 1 and give the first criterion’s weight',
  f:x=>x.p>0?G_r27eng(qd(x,qa(x,Q(1)))):null,
  w:x=>W_r27eng(qd(x,qa(x,Q(1))),[['the second criterion’s weight is given',qd(Q(1),qa(x,Q(1)))],['the judgement is divided by 2, the number of criteria',qd(x,Q(2))],['the judgement is taken as the weight itself',x]]),
  ln:(x,p,r)=>'w₁ = x/(x + 1) = '+qs(x)+'/('+qs(x)+' + 1) = '+r});
/* strain: the strain of a pair, half of x + 1/x, less 1 */
nl('27·eng.strain',{cite:'the strain technique',mk:()=>({}),
  say:(p,x,nm)=>'a pair’s judged ratio over the ratio the weights imply is '+nm+'; give the pair’s strain, half of x + 1/x, less 1',
  f:x=>x.p>0&&x.p!==x.q?G_r27eng(qa(qd(qa(x,qd(Q(1),x)),Q(2)),Q(-1))):null,
  w:x=>W_r27eng(qa(qd(qa(x,qd(Q(1),x)),Q(2)),Q(-1)),[['the 1 is not taken off',qd(qa(x,qd(Q(1),x)),Q(2))],['the half is left out',qa(qa(x,qd(Q(1),x)),Q(-2))],['the strain is taken as how far x is from 1',x.p>x.q?qa(x,Q(-1)):qa(Q(1),qn(x))]]),
  ln:(x,p,r)=>'½('+qs(x)+' + 1/'+qs(x)+') − 1 = '+r});
/* strain: the strain score (λ − n)/(n − 1) of a grid of n criteria */
nl('27·eng.score',{cite:'the strain technique',mk:()=>({n:pick([3,4,5])}),
  say:(p,x,nm)=>'a comparison grid of '+p.n+' criteria has largest stretch '+nm+'; give its strain score, the stretch above the number of criteria shared over one less than that number',
  f:(x,p)=>{ const d=qa(x,Q(-p.n)); return d.p>0?G_r27eng(qd(d,Q(p.n-1))):null; },
  w:(x,p)=>{ const d=qa(x,Q(-p.n)); return W_r27eng(qd(d,Q(p.n-1)),[['the gap is shared over the number of criteria',qd(d,Q(p.n))],['the gap is not shared at all',d],['the stretch itself is shared over the criteria',qd(x,Q(p.n))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.n+') ÷ ('+p.n+' − 1) = '+r});
sd('27·eng.counts','27·eng','criteria counts and judged ratios',()=>pick([2,3,4,5,6,7,8,9]));
//@st
/* staircase: water is set first, then powder for 4 g in every 100 mL */
T('27·eng.cocoa','27·eng','millilitres','grams','the staircase technique',
  q=>{ const v=qm(q.v,Q(1,25)); return nice(v)&&qf(q.v)>=10&&qf(q.v)<=5000?{}:null; },
  p=>'that is the water a cocoa machine pours, the setting that moves every job, so it is set first; the powder is set next, for a strength of 4 grams in every 100 millilitres: find the powder in grams',
  (p,x)=>qm(x,Q(1,25)),
  (p,x)=>[[qm(x,Q(1,100)),'the 4 is forgotten: one gram in every 100 millilitres'],[qm(x,Q(4,125)),'the old strength, 3.2 grams in every 100 millilitres, is kept'],[qm(x,Q(2,5)),'the 4 grams is taken for every 10 millilitres, a place slipped']]);
//@src
S('27·eng.s_cup','27·eng','millilitres','a cup from a cocoa machine',()=>{ const n=pk([150,200,250,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' sets a cocoa machine at '+AT()+' to pour a cup of '+n+' millilitres.'}; });
