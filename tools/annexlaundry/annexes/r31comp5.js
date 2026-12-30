/* 31·comp5 How Does a Machine Sort Things Into Kinds? (computing, rung 31). Techniques: nearest-vote, clue-product, question-tree,
   pooling, cover-and-remove, relation-rule, two-border, teaching-set, tag-chain, few-labels.
   Numbers only from the page: the clue product share × chance × chance (40 of 100 letters, 20 and 2 of the 40); the share-squared
   score one minus the sum of squared shares (0.5 for four of eight); the spread of an average of B trees ρσ² + (1 − ρ)σ²/B;
   bits gained t(log₂ p₁/(p₁ + n₁) − log₂ p₀/(p₀ + n₀)); 6 people make 30 ordered pairs; a box in d readings needs 2 + 2d examples;
   labels spread on a row of five with ends 1 and 0 settle at 3/4, 1/2, 1/4. Folder and word counts in the clue link are made-up
   cases, chosen so the product stays in twelfths; shares of rows in the relation link are powers of a half so the logs are whole.
   No station: the only amounts with units are apple weights in grams, and the nearest-vote step turns them into spreads, a unit with
   no way out. No link: the nearest-vote distances need roots that are not exact; the vote of a boosted learner is ½ ln((1 − ε)/ε),
   not rational; cover-and-remove, two-border and tag-chain work on rules and sets, not amounts. */
//@nl
const W_r31comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r31comp5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* clue-product: score a folder by its share of the letters times the chance of each word given the folder */
nl('31·comp5.clue',{cite:'the clue-product technique',mk:()=>pick([{f:4,a:4,b:2},{f:6,a:6,b:3},{f:8,a:4,b:4},{f:9,a:6,b:6},{f:12,a:9,b:8},{f:6,a:4,b:3}]),
  say:(p,x,nm)=>'of '+nm+' labelled letters, '+p.f+' went to one folder; '+p.a+' of those held one word and '+p.b+' the other, and a new letter holds both: give the folder’s clue-product score, its share times each word’s chance in it',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.f&&n<=600?G_r31comp5(Q(p.a*p.b,n*p.f)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r31comp5(Q(p.a*p.b,n*p.f),[['the folder’s share is left out',Q(p.a*p.b,p.f*p.f)],['the two chances are added, not multiplied',Q(p.a+p.b,n)],['only the folder’s share is kept',Q(p.f,n)],['the word counts are taken over all the letters',Q(p.f*p.a*p.b,n*n)]]); },
  ln:(x,p,r)=>p.f+'/'+qs(x)+' × '+p.a+'/'+p.f+' × '+p.b+'/'+p.f+' = '+r});
/* question-tree: the share-squared score of a node, one minus the sum of the squared shares */
nl('31·comp5.gini',{cite:'the question-tree technique',mk:()=>({n:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>'a node of a question tree holds '+p.n+' examples, '+nm+' of them with one label and the rest with the other; give its share-squared score, one minus the sum of the squared shares',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<p.n?G_r31comp5(Q(2*k*(p.n-k),p.n*p.n)):null; },
  w:(x,p)=>{ const k=wh(x), n=p.n; return W_r31comp5(Q(2*k*(n-k),n*n),[['only one label’s share is squared and taken from one',qa(Q(1),qn(Q(k*k,n*n)))],['the squared shares are added and not taken from one',Q(k*k+(n-k)*(n-k),n*n)],['the shares are not squared',Q(2*k*(n-k),n)],['the share of the one label is given',Q(k,n)]]); },
  ln:(x,p,r)=>'1 − ('+qs(x)+'/'+p.n+')² − ('+(p.n-wh(x))+'/'+p.n+')² = '+r});
/* pooling: the spread of an average of B learners, each of spread σ², any two correlated ρ: ρσ² + (1 − ρ)σ²/B */
nl('31·comp5.pool',{cite:'the pooling technique',mk:()=>({r:pick([Q(1,2),Q(1,3),Q(1,4),Q(1,5),Q(2,3)])}),
  say:(p,x,nm)=>'a forest averages '+nm+' trees, each guess of spread σ², any two with correlation '+qs(p.r)+'; give the spread of the average, as a share of σ²',
  f:(x,p)=>{ const B=wh(x); return B&&B>=2&&B<=60?G_r31comp5(qa(p.r,qd(qa(Q(1),qn(p.r)),Q(B)))):null; },
  w:(x,p)=>{ const B=wh(x), r=qa(p.r,qd(qa(Q(1),qn(p.r)),Q(B))); return W_r31comp5(r,[['the correlation is left out, as if the trees were independent',Q(1,B)],['the floor ρσ² is forgotten',qd(qa(Q(1),qn(p.r)),Q(B))],['the average is taken to keep the whole spread of one tree',Q(1)],['the spread is taken to fall to ρσ² at once',p.r]]); },
  ln:(x,p,r)=>qs(p.r)+' + (1 − '+qs(p.r)+') ÷ '+qs(x)+' = '+r});
/* relation-rule: bits gained = positives covered × (log₂ of the new positive share − log₂ of the old), shares powers of a half */
nl('31·comp5.bits',{cite:'the relation-rule technique',mk:()=>pick([{a:3,b:0},{a:3,b:1},{a:2,b:0},{a:4,b:1},{a:4,b:2},{a:2,b:1}]),
  say:(p,x,nm)=>'a rule for a relation covers rows of which 1 in '+Math.pow(2,p.a)+' are positive; adding a condition leaves '+nm+' positives covered and makes '+(p.b===0?'every row':'1 in '+Math.pow(2,p.b)+' of the rows')+' positive: give the bits gained',
  f:(x,p)=>{ const t=wh(x); return t&&t>=1&&t<=200?Q(t*(p.a-p.b)):null; },
  w:(x,p)=>{ const t=wh(x); return W_r31comp5(Q(t*(p.a-p.b)),[['the positives still covered are left out',p.a-p.b],['the logs are added, not taken one from the other',t*(p.a+p.b)],['only the old share’s log is used',t*p.a],['the shares themselves are subtracted, not their logs',qm(Q(t),qa(Q(1,Math.pow(2,p.b)),qn(Q(1,Math.pow(2,p.a)))))]]); },
  ln:(x,p,r)=>qs(x)+' × (log₂ '+(p.b===0?'1':'1/'+Math.pow(2,p.b))+' − log₂ 1/'+Math.pow(2,p.a)+') = '+qs(x)+' × '+(p.a-p.b)+' = '+r});
/* relation-rule: n people make n(n − 1) ordered pairs of different people, each a yes or a no for the relation */
nl('31·comp5.pairs',{cite:'the relation-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a family of '+nm+' people is written as facts, and a rule for “X is a grandparent of Y” starts by covering every ordered pair of different people; give how many pairs it covers',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=31?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r31comp5(Q(n*(n-1)),[['each pair is counted once, not in both orders',n*(n-1)/2],['a person is paired with themselves too',n*n],['the people are counted, not the pairs',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' = '+r});
/* teaching-set: a box in d readings needs 2 + 2d labelled examples */
nl('31·comp5.teach',{cite:'the teaching-set technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule says yes inside a box in '+nm+' readings; give the size of its teaching set, two far corners shown as yes and one point just past each side shown as no',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=40?Q(2+2*d):null; },
  w:x=>{ const d=wh(x); return W_r31comp5(Q(2+2*d),[['the two corners are left out',2*d],['one point past each reading is counted, not each side',2+d],['only the two corners are shown',2],['each side is counted for both corners',2+4*d]]); },
  ln:(x,p,r)=>'2 + 2 × '+qs(x)+' = '+r});
/* few-labels: on a row of n linked points with ends fixed at 1 and 0, each settles at the average of its neighbours */
nl('31·comp5.spread',{cite:'the few-labels technique',mk:()=>({i:pick([2,3])}),
  say:(p,x,nm)=>'a row of '+nm+' photos is linked in a chain, the first labelled 1 and the last 0, and labels spread until each photo between holds the average of its two neighbours; give the settled value of photo '+p.i+' from the first',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.i&&n<=13?Q(n-p.i,n-1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r31comp5(Q(n-p.i,n-1),[['the place is counted from the end fixed at 0',Q(p.i-1,n-1)],['every photo between is taken to settle at a half',Q(1,2)],['the photos are counted, not the gaps between them',Q(n-p.i,n)]]); },
  ln:(x,p,r)=>'1 − ('+p.i+' − 1)/('+qs(x)+' − 1) = '+r});
sd('31·comp5.counts','31·comp5','counts of letters, trees, people and readings',()=>pick([pick([10,12,20,24,30,40,60]),pick([2,3,4,5,6,7,8,10]),pick([1,2,3,4,5,6]),pick([5,6,7,9])]));
