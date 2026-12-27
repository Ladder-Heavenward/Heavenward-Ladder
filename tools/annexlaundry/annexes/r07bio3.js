/* 7·bio3 How Different Are Two Woods? (ecology). Techniques: same-pick, equal-effort, unseen-kinds, shared-list, shared-count, turnover,
   breadth, cover-class, nesting, choice. Numbers only from the page: shares a half, a quarter, an eighth; 15 ways to choose 2 of 6;
   40 kinds, 8 once-seen, 4 twice-seen; lists of 12 and 10 with 6 shared; smaller counts 10 of 32 snails; 8, 6 and 10 kinds, 16 in all;
   cover classes 1 to 5 with mid-points 2.5, 15, 37.5, 62.5, 87.5 percent; diet a half, a quarter, a quarter over offer.
   Counts of kinds and animals, no amounts with units, so number links only. Rung 7: fractions as the page uses them.
   No link: the nesting technique scores a whole yes and no table pair by pair, which a single number in hand cannot carry. */
//@nl
const W3_r07bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* same-pick: n kinds equally common give a same-pick chance of 1/n */
nl('7·bio3.even',{cite:'the same-pick technique',mk:()=>({}),
  say:(p,x,nm)=>'a wood holds '+nm+' kinds of tree, all equally common; give the chance that two random picks, the first put back, are the same kind',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W3_r07bio3(Q(1,n),[['one kind’s squared share is taken, not the sum over the kinds',Q(1,n*n)],['the even count is given, not the chance',Q(n)],['the chance is counted twice, once for each pick',Q(2,n)],['the shares are added, not squared',Q(1)]]); },
  ln:(x,p,r)=>qs(x)+' × (1/'+qs(x)+')² = '+r});
/* breadth: half the food from one use and the rest spread evenly over n others: 1 ÷ (1/4 + (1/2)²/n) */
nl('7·bio3.breadth',{cite:'the breadth technique',mk:()=>({}),
  say:(p,x,nm)=>'a bird takes half its food from one use and the other half evenly from '+nm+' other '+(/^1$/.test(String(nm))?'use':'uses')+'; give its diet’s breadth, one over the sum of the squared shares',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=11?Q(4*n,n+1):null; },
  w:x=>{ const n=wh(x), r=Q(4*n,n+1); return W3_r07bio3(r,[['the uses are counted, not weighed',Q(n+1)],['the shares are added, not squared',Q(1)],['the one over is forgotten',qi(r)],['only the other uses are counted, the half forgotten',Q(4*n)]]); },
  ln:(x,p,r)=>'1 ÷ (1/4 + '+qs(x)+' × (1/(2·'+qs(x)+'))²) = '+r});
/* unseen-kinds: seen + once-seen² ÷ (2 × twice-seen); with no twice-seen, once-seen × (once-seen − 1) ÷ 2 */
nl('7·bio3.unseen',{cite:'the unseen-kinds technique',mk:()=>{ const [f,t]=pick([[8,4],[6,3],[4,2],[6,2],[10,5],[4,1],[2,1],[9,3],[5,0],[4,0],[3,0]]); return {f,t}; },
  say:(p,x,nm)=>'a hill’s list holds '+nm+' kinds of beetle, of which '+p.f+' were found exactly once and '+(p.t===0?'none':p.t)+' exactly twice; give the rule of thumb’s estimate of the kinds present',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.f+p.t+2) return null; return p.t?qa(x,Q(p.f*p.f,2*p.t)):Q(n+p.f*(p.f-1)/2); },
  w:(x,p)=>{ const n=wh(x), r=p.t?qa(x,Q(p.f*p.f,2*p.t)):Q(n+p.f*(p.f-1)/2); return W3_r07bio3(r,[['the kinds seen are taken as the count',x],['the once-seen are added as the unseen',Q(n+p.f)],p.t?['the twice-seen are not doubled',qa(x,Q(p.f*p.f,p.t))]:['the once-seen are squared and halved, the rule for a list with twice-seen',qa(x,Q(p.f*p.f,2))],p.t?['the once-seen are not squared',qa(x,Q(p.f,2*p.t))]:['the halving is forgotten',Q(n+p.f*(p.f-1))]]); },
  ln:(x,p,r)=>qs(x)+(p.t?' + '+p.f+'² ÷ (2 × '+p.t+')':' + '+p.f+' × '+(p.f-1)+' ÷ 2')+' = '+r});
/* shared-list: the kinds on either list, a + b − shared */
nl('7·bio3.union',{cite:'the shared-list technique',mk:()=>({b:pick([6,8,10,12,15]),s:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'one wood’s list has '+nm+' kinds of bird and another’s '+p.b+', and '+p.s+' kinds are on both; give how many kinds are on either list',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&p.b>p.s&&n<=200?Q(n+p.b-p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07bio3(Q(n+p.b-p.s),[['the shared kinds are counted twice',n+p.b],['the shared kinds are taken off both lists',n+p.b-2*p.s],['only the shared kinds are counted',p.s]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.b+' − '+p.s+' = '+r});
/* shared-list: twice the shared kinds over the two list lengths added */
nl('7·bio3.twice',{cite:'the shared-list technique',mk:()=>pick([{a:5,b:7},{a:6,b:6},{a:4,b:6},{a:10,b:6},{a:12,b:8},{a:10,b:14},{a:12,b:12},{a:9,b:11}]),
  say:(p,x,nm)=>'two lists of kinds have '+p.a+' and '+p.b+' kinds, and '+nm+' '+(/^1$/.test(String(nm))?'kind is':'kinds are')+' on both; give the score of twice the shared kinds over the two lengths added',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=Math.min(p.a,p.b)?Q(2*n,p.a+p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07bio3(Q(2*n,p.a+p.b),[['the shared kinds are not doubled',Q(n,p.a+p.b)],['the other score is given, shared over all kinds',Q(n,p.a+p.b-n)],['one list’s length is used below',Q(2*n,2*Math.max(p.a,p.b))],['one less the score is given',qa(Q(1),qn(Q(2*n,p.a+p.b)))]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' ÷ ('+p.a+' + '+p.b+') = '+r});
/* shared-count: twice the sum of the smaller counts over all the animals in both places */
nl('7·bio3.counts',{cite:'the shared-count technique',mk:()=>({T:pick([12,16,20,24,32,40,48])}),
  say:(p,x,nm)=>'two ponds hold '+p.T+' snails between them, and the smaller of the two counts, kind by kind, add to '+nm+'; give how alike their counts are',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1)||2*n>=p.T) return null; const r=Q(2*n,p.T); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x), r=Q(2*n,p.T); return W3_r07bio3(r,[['the smaller counts are not doubled',Q(n,p.T)],['how unlike they are is given',qa(Q(1),qn(r))],['one pond’s total is used below',Q(4*n,p.T)]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' ÷ '+p.T+' = '+r});
/* turnover: the whole count over the place count */
nl('7·bio3.turnover',{cite:'the turnover technique',mk:()=>({m:pick([2,3,4,5,6,8,Q(15,2),Q(20,3)])}),
  say:(p,x,nm)=>'ponds in a valley hold '+qs(Q(p.m))+' kinds each on average, and '+nm+' kinds over all of them together; give the turnover',
  f:(x,p)=>{ const n=wh(x); return n&&qlt(Q(p.m),x)&&n<=200?qd(x,Q(p.m)):null; },
  w:(x,p)=>{ const r=qd(x,Q(p.m)); return W3_r07bio3(r,[['the ratio is turned over',qi(r)],['the place count is taken away, not divided in',qsub(x,Q(p.m))],['the two are multiplied',qm(x,Q(p.m))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(Q(p.m))+' = '+r});
/* cover-class: a class is turned into the mid-point of its range, in percent */
nl('7·bio3.cover',{cite:'the cover-class technique',mk:()=>({}),
  say:(p,x,nm)=>'a kind is scored in cover class '+nm+' on the scale under 5%, 5% to 25%, 25% to 50%, 50% to 75%, 75% to 100%; give the percent to compute with',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=5?[null,Q(5,2),Q(15),Q(75,2),Q(125,2),Q(175,2)][n]:null; },
  w:x=>{ const n=wh(x), lo=[0,0,5,25,50,75], hi=[0,5,25,50,75,100], r=[null,Q(5,2),Q(15),Q(75,2),Q(125,2),Q(175,2)][n]; return W3_r07bio3(r,[['the class number is read as an amount, 20% a class',20*n],['the top of the range is used',hi[n]],['the bottom of the range is used',lo[n]],['the class number itself is used',n]]); },
  ln:(x,p,r)=>'class '+qs(x)+': mid-point of its range = '+r+'%'});
/* choice: diet share over offer share */
nl('7·bio3.choice',{cite:'the choice technique',mk:()=>({g:pick([8,10,12,20]),s:pick([Q(1,4),Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'of '+p.g+' prey in a trout’s gut, '+nm+' '+(/^1$/.test(String(nm))?'is a mayfly larva':'are mayfly larvae')+', and mayflies are '+qs(p.s)+' of the prey in the stream bed; give the diet share over the share on offer',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<p.g?qd(Q(n,p.g),p.s):null; },
  w:(x,p)=>{ const n=wh(x), d=Q(n,p.g), r=qd(d,p.s); return W3_r07bio3(r,[['the diet share is read alone',d],['the ratio is turned over',qi(r)],['the shares are multiplied',qm(d,p.s)],['the share on offer is taken away',qsub(d,p.s)]]); },
  ln:(x,p,r)=>qs(x)+'/'+p.g+' ÷ '+qs(p.s)+' = '+r});
/* equal-effort: a kind with one member in a catch of n is seen in a smaller catch of k with chance k/n */
nl('7·bio3.single',{cite:'the equal-effort technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a kind turned up once in a catch of '+nm+' moths; a smaller catch of '+p.k+' is drawn from them; give the chance the smaller catch shows that kind',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=12?Q(p.k,n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07bio3(Q(p.k,n),[['only one pick is counted',Q(1,n)],['the chance it is missed is given',Q(n-p.k,n)],['the kind is taken to show for sure, since it was caught',Q(1)]]); },
  ln:(x,p,r)=>'1 − ('+(wh(x)-1)+' choose '+p.k+') ÷ ('+qs(x)+' choose '+p.k+') = '+p.k+'/'+qs(x)+' = '+r});
sd('7·bio3.kinds','7·bio3','counts of kinds and animals',()=>pick([pick([1,2,3,4,5]),pick([6,8,10,12,15,16,20,30,40])]));
