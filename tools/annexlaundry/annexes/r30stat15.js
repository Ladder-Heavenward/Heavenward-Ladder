/* 30·stat15 How Do You Run a Fair Trial? (statistics, rung 30). Techniques: as-drawn, balanced-block, own-comparison,
   switch-back, staggered-switch, leaning-urn, two-stage, split-check.
   Numbers only from the page: 10 classes drawn new, 7 keep it (gain 8), 3 drop it (gain 3), as drawn 6.5; blocks of four,
   C(4, 2) = 6 orders; machines A then B (A − B = −3) and B then A (−2), lubricant −2.5, drift 0.5; one shop, 6 pairs of weeks,
   2⁶ = 64 coin patterns; four shops switched one a period; urn of one red, one blue, a ball added for a seal; two stages,
   S: 0.5 improve at 70, else T 60 or X 55; W: 0.4 at 72, else T 58 or X 64, values 65 and 67.2; 20,000 visitors split half
   and half, 10,000 planned on each page.
   Station: the split check on people (visitors to page A). Other steps are number links.
   No link: the split check's Z and χ² need roots that are not exact; the staggered switch's within-period gap is the
   attention arm's change of changes (30·stat14.attend), so its link counts the drawn orders instead. */
//@nl
const W_r30stat15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r30stat15=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const C_r30stat15=(n,k)=>{ let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
const F_r30stat15=n=>{ let r=1; for(let i=2;i<=n;i++) r*=i; return r; };
/* as-drawn: the drawn arm's average counts every class, those that kept the scheme and those that dropped it */
nl('30·stat15.drawn',{cite:'the as-drawn technique',mk:()=>{ const g=pick([6,7,8]); return {n:pick([4,6,8,10,12]),g,h:pick([2,3])}; },
  say:(p,x,nm)=>'a fair draw gives a new scheme to '+p.n+' classes, and the classes that keep to it number '+nm+'; those that keep it gain '+p.g+' points on average and those that drop it '+p.h+': give the drawn arm’s average gain, every class counted in its drawn arm',
  f:(x,p)=>{ const k=wh(x); if(!k||k<1||k>=p.n) return null; const v=Q(p.g*k+p.h*(p.n-k),p.n); return OK_r30stat15(v)?v:null; },
  w:(x,p)=>{ const k=wh(x); return W_r30stat15(Q(p.g*k+p.h*(p.n-k),p.n),[['only the classes that kept the scheme are counted',p.g],['the two kinds of class are averaged as if equal in number',Q(p.g+p.h,2)],['the classes that dropped it are counted as gaining nothing',Q(p.g*k,p.n)]]); },
  ln:(x,p,r)=>{ const k=wh(x); return '('+p.g+' × '+k+' + '+p.h+' × '+(p.n-k)+') ÷ '+p.n+' = '+r; }});
/* balanced-block: a block of L units, half to each arm, has C(L, L/2) orders */
nl('30·stat15.block',{cite:'the balanced-block technique',mk:()=>({}),
  say:(p,x,nm)=>'a trial draws its assignments in balanced blocks of '+nm+' units, half to the new arm and half to the old, the order drawn from all that are possible; give how many orders there are',
  f:x=>{ const L=wh(x); return L&&L>=4&&L<=12&&L%2===0?Q(C_r30stat15(L,L/2)):null; },
  w:x=>{ const L=wh(x); return W_r30stat15(Q(C_r30stat15(L,L/2)),[['every order of new and old is counted, balanced or not',Math.pow(2,L)],['the places for one arm are counted, not the ways to choose them',L/2],['every unit is told apart, so all orders of the units are counted',F_r30stat15(L)],['one order is counted for each place',L]]); },
  ln:(x,p,r)=>{ const L=wh(x); return 'choose '+(L/2)+' places of '+L+': C('+L+', '+(L/2)+') = '+r; }});
/* own-comparison: B's gain over A is the average of the two orders' gains; the drift of the second month cancels */
nl('30·stat15.own',{cite:'the own-comparison technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'half the machines run lubricant A for a month then B, half B then A; B beats A by '+nm+' in the first order and by '+p.d+' in the second: give B’s own gain over A, with the drift of the second month cancelled',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.d),x)||qlt(Q(200),x)) return null; const v=qm(qa(x,Q(p.d)),Q(1,2)); return OK_r30stat15(v)?v:null; },
  w:(x,p)=>W_r30stat15(qm(qa(x,Q(p.d)),Q(1,2)),[['one order alone is read, so the drift sits in the gain',x],['the two orders’ gains are added, not averaged',qa(x,Q(p.d))],['the drift of the second month is given instead',qm(qsub(x,Q(p.d)),Q(1,2))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.d+') ÷ 2 = '+r});
/* switch-back: n pairs of periods, a coin in each, give 2ⁿ equally likely patterns */
nl('30·stat15.coins',{cite:'the switch-back technique',mk:()=>({}),
  say:(p,x,nm)=>'a trial on one shop pairs off its weeks into '+nm+' pairs, and a coin picks which week of each pair gets the new layout; give how many coin patterns there are, each as likely as the next when the layout does nothing',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r30stat15(Q(Math.pow(2,n)),[['the coins are counted twice each, not multiplied',2*n],['the pairs are squared, not two raised to them',n*n],['only the patterns that favour the new layout one way are counted, as if half',Math.pow(2,n-1)],['the pairs are counted with one for no change',n+1],['each pair is taken to hold four patterns',Math.pow(2,n+1)]]); },
  ln:(x,p,r)=>'2 ^ '+qs(x)+' = '+r});
/* staggered-switch: n units switched one a period, in a drawn order, give n! orders */
nl('30·stat15.stagger',{cite:'the staggered-switch technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain moves '+nm+' shops to a new rota, one more shop each period, in a drawn order; give how many orders the draw chooses among',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=6?Q(F_r30stat15(n)):null; },
  w:x=>{ const n=wh(x); return W_r30stat15(Q(F_r30stat15(n)),[['the shops are squared',n*n],['each shop is taken as switched or not, two ways each',Math.pow(2,n)],['one order is counted for each shop',n],['the first shop is taken as fixed',F_r30stat15(n-1)]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* leaning-urn: a seal on red adds a red ball, so the next red chance is (r + 1)/(r + 1 + b) */
nl('30·stat15.urn',{cite:'the leaning-urn technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'an urn that picks the glue holds red balls numbering '+nm+' and blue balls numbering '+p.b+'; a box on the red glue seals, so a red ball is added: give the chance that the next box gets the red glue',
  f:(x,p)=>{ const r=wh(x); return r&&r>=1&&r+1+p.b<=12?Q(r+1,r+1+p.b):null; },
  w:(x,p)=>{ const r=wh(x); return W_r30stat15(Q(r+1,r+1+p.b),[['the ball for the seal is not added',Q(r,r+p.b)],['the red ball is added on top but not to the total',r+1<r+p.b?Q(r+1,r+p.b):null],['a blue ball is added instead',Q(r,r+p.b+1)],['the colours are taken as even',Q(1,2)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) ÷ ('+qs(x)+' + 1 + '+p.b+') = '+r});
/* two-stage: a first help's value is the improved share's score plus the rest's score under the better second step */
nl('30·stat15.stage',{cite:'the two-stage technique',mk:()=>{ const c=pick([[60,55],[58,64],[54,60],[66,60]]); return {s:pick([Q(1,2),Q(1,4),Q(3,4),Q(1,3),Q(2,3)]),t:c[0],u:c[1]}; },
  say:(p,x,nm)=>'after a first help, a share '+qs(p.s)+' of pupils improve and score '+nm+'; the rest are drawn again, and score '+p.t+' with tutoring added and '+p.u+' with a switch of help: give the first help’s value with the second step chosen well',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(100),x)) return null; const v=qa(qm(p.s,x),qm(qsub(Q(1),p.s),Q(Math.max(p.t,p.u)))); return OK_r30stat15(v)?v:null; },
  w:(x,p)=>{ const o=qsub(Q(1),p.s); return W_r30stat15(qa(qm(p.s,x),qm(o,Q(Math.max(p.t,p.u)))),[['the worse second step is used',qa(qm(p.s,x),qm(o,Q(Math.min(p.t,p.u))))],['the two second steps are averaged, not the better one chosen',qa(qm(p.s,x),qm(o,Q(p.t+p.u,2)))],['only the pupils who improved are counted',x],['the two shares are swapped',qa(qm(o,x),qm(p.s,Q(Math.max(p.t,p.u))))]]); },
  ln:(x,p,r)=>qs(p.s)+' × '+qs(x)+' + '+qs(qsub(Q(1),p.s))+' × '+Math.max(p.t,p.u)+' = '+r});
sd('30·stat15.counts','30·stat15','classes, blocks, pairs, shops and scores',()=>pick([pick([3,4,5,6,7]),pick([3,4,5,6]),pick([4,6,8]),pick([60,64,70,72]),pick([1,2,3,5])]));
//@st
const ok_r30stat15=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const W_r30stat15s=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30stat15(v)||!(v.q===1)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* split-check: visitors split half and half by the computer's coin to the planned count on page A */
T('30·stat15.split','30·stat15','people','people','the split-check technique',
  q=>{ const r=qm(q.v,Q(1,2)); return q.v.q===1&&q.v.p>=100&&q.v.p<=99999&&r.q===1&&ok_r30stat15(r)?{}:null; },
  ()=>'those are the visitors to a website, each sent to page A or page B half and half by the computer’s coin, and before any result is read the count on page A is checked against the plan: find how many people the plan sends to page A',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>W_r30stat15s(qm(x,Q(1,2)),[[x,'every visitor is counted on page A'],[qm(x,Q(1,4)),'the quarter in the count’s spread is taken as the share'],[qm(x,Q(2)),'the count is doubled, not halved']]));
//@src
S('30·stat15.s_visits','30·stat15','people','visitors to a split test',()=>{ const n=pk([2000,4000,6000,10000,20000,40000]), w=pk(WHO); return {v:Q(n),story:w+' runs a split test on a shop’s website from '+AT()+', and '+n.toLocaleString('en-US')+' people visit before it closes.'}; });
