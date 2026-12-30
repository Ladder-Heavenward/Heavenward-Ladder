/* 46·comp4 How Do Machines Agree Without a Boss? (computing). Techniques: clash-graph, old-copy, log-first, stamp-order, undo-step,
   turn-taking, self-settling, fold-back, bit-place, chance-meeting, split. No amount with a unit on the page: number links only, on
   the counts the page works with. Numbers only from the page: 2(n − 1) messages a turn by asking, at most n by the token; tokens at
   machine i weighed n − i; one answer for every message of a spreading job; new colour 2i plus the own bit at the lowest differing
   place (15 and 4 give 1), colours of L bits become colours below 2L, log* n; expected meetings Σ n(n − 1)/(k(n − k)); read and write
   quorums sharing a machine (46n1).
   No link: clash-graph, old-copy and stamp-order decide whether a run equals a serial order, a yes or no from arrows and stamps;
   log-first and undo-step fix the order of writes and undos, not an amount (the undo count is only one less than the failed step); the split
   technique is a yes or no about promises, and its quorum count is already linked in the live web as 46g.quorum. */
//@nl
const W_r46comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* turn-taking: asking every other machine and waiting for every reply costs 2(n − 1) messages a turn */
nl('46·comp4.asks',{cite:'the turn-taking technique',mk:()=>({t:pick([1,2,3,5])}),
  say:(p,x,nm)=>'machines take turns at one printer with no keeper, '+nm+' of them, each asking every other machine with a stamped request and waiting for every reply; give the messages '+(p.t===1?'one turn costs':p.t+' turns cost'),
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&2*p.t*(n-1)<=999?Q(2*p.t*(n-1)):null; },
  w:(x,p)=>{ const n=wh(x), t=p.t; return W_r46comp4(Q(2*t*(n-1)),[['the replies are left out',t*(n-1)],['the asker is counted among those it asks',2*t*n],['the token’s cost, at most n a turn, is given',t*n]]); },
  ln:(x,p,r)=>(p.t===1?'':p.t+' · ')+'2('+qs(x)+' − 1) = '+r});
/* self-settling: tokens at machines 1 to n − 1 weighed n − i; the most the total weight can be */
nl('46·comp4.weight',{cite:'the self-settling technique',mk:()=>({}),
  say:(p,x,nm)=>'a self-settling ring has '+nm+' machines numbered from 0, and a token held at machine i, other than 0, is weighed n − i; give the largest the total weight can be, which bounds the moves the others make while machine 0 waits',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=44?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r46comp4(Q(n*(n-1)/2),[['machine 0 is weighed too',n*(n+1)/2],['the sum is not halved',n*(n-1)],['each token is weighed 1',n-1]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) + … + 1 = '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* fold-back: one answer for every message of the job */
nl('46·comp4.answers',{cite:'the fold-back technique',mk:()=>({}),
  say:(p,x,nm)=>'a spreading job sends '+nm+' work messages in all, and the fold-back technique answers each one, at once or when the woken machine leaves the tree; give the messages sent in all, work and answers',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r46comp4(Q(2*n),[['the answers are left out',n],['only the first wakings are taken to be answered',n+1],['the starter’s own answer is counted on top',2*n+1]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+r});
/* bit-place: a machine's new colour, 2i plus its own bit at the lowest place i where its name and its neighbour's differ */
nl('46·comp4.colour',{cite:'the bit-place technique',mk:()=>({b:pick([3,4,5,6,7,8,9,10,11,12,13,14,15])}),
  say:(p,x,nm)=>'a machine on a ring has the name '+nm+', and its clockwise neighbour the name '+p.b+', '+p.b.toString(2)+' in twos; give its new colour, 2i plus its own bit at the lowest place i where the two names differ',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>255||a===p.b) return null; let i=0; while((((a^p.b)>>i)&1)===0) i++; const v=2*i+((a>>i)&1); return v>0?Q(v):null; },
  w:(x,p)=>{ const a=wh(x); let i=0; while((((a^p.b)>>i)&1)===0) i++; let j=0; while((a^p.b)>>(j+1)) j++; const own=(a>>i)&1; return W_r46comp4(Q(2*i+own),[['the place alone is given',i],['the neighbour’s bit is used, not its own',2*i+1-own],['the highest differing place is used, not the lowest',2*j+((a>>j)&1)],['the place is not doubled',i+own]]); },
  ln:(x,p,r)=>{ const a=wh(x); let i=0; while((((a^p.b)>>i)&1)===0) i++; return qs(x)+' is '+a.toString(2)+', '+p.b+' is '+p.b.toString(2)+': lowest differing place '+i+', own bit '+((a>>i)&1)+', 2 · '+i+' + '+((a>>i)&1)+' = '+r; }});
/* bit-place: colours of L bits become colours below 2L */
nl('46·comp4.shrink',{cite:'the bit-place technique',mk:()=>({}),
  say:(p,x,nm)=>'the machines of a ring hold a proper colouring in '+nm+' bits, and each takes 2i plus its own bit at the lowest differing place i; give how many colours the new colouring can use',
  f:x=>{ const L=wh(x); return L&&L>=2&&L<=64?Q(2*L):null; },
  w:x=>{ const L=wh(x); return W_r46comp4(Q(2*L),[['the colours are counted as names of L bits',L<=9?Math.pow(2,L):null],['only the places are counted',L],['the own bit is left out, so one colour a place',L+1]]); },
  ln:(x,p,r)=>'places 0 to '+qs(x)+' − 1, each with bit 0 or 1: 2 · '+qs(x)+' = '+r});
/* bit-place: log* n, how many times log₂ is taken from n to reach 2 or less */
nl('46·comp4.logstar',{cite:'the bit-place technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring holds '+nm+' different names; give log* of that count, the times log₂ must be taken, starting from it, to reach 2 or less',
  f:x=>{ const n=wh(x); if(!n||n<3||n>99999) return null; let c=0, v=n; while(v>2){ v=Math.log2(v); c++; } return Q(c); },
  w:x=>{ const n=wh(x); let c=0, v=n; while(v>2){ v=Math.log2(v); c++; } return W_r46comp4(Q(c),[['log₂ is taken once and its value given, rounded up',Math.ceil(Math.log2(n))],['one more log is taken, to reach 1 or less',c+1],['the last log is not counted',c-1]]); },
  ln:(x,p,r)=>{ let v=wh(x), s=qs(x); while(v>2){ v=Math.log2(v); s+=' → '+(Number.isInteger(v)?v:v.toFixed(2)); } return 'log₂ again and again: '+s+', so '+r; }});
/* chance-meeting: the spreading stretch takes Σ n(n − 1)/(k(n − k)) meetings on average */
nl('46·comp4.meet',{cite:'the chance-meeting technique',mk:()=>({}),
  say:(p,x,nm)=>'a crowd of '+nm+' nameless agents starts with one of the winning side and the rest blank, and a random ordered pair meets at each step; give the meetings expected before all say the same, the sum of n(n − 1)/(k(n − k)) over k from 1 to n − 1',
  f:x=>{ const n=wh(x); if(!n||n<3||n>8) return null; let s=Q(0); for(let k=1;k<n;k++) s=qa(s,Q(n*(n-1),k*(n-k))); return s; },
  w:x=>{ const n=wh(x); let H=Q(0); for(let k=1;k<n;k++) H=qa(H,Q(1,k)); return W_r46comp4(qm(Q(2*(n-1)),H),[['one meeting is taken to turn each blank',n-1],['only one of the two sums is kept',qm(Q(n-1),H)],['every ordered pair is taken to meet once',n*(n-1)]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=[]; for(let k=1;k<n;k++) t.push('1/'+k); return '('+n+' − 1) · 2 · ('+t.join(' + ')+') = '+r; }});
sd('46·comp4.counts','46·comp4','counts of machines, copies and bits',()=>pick([3,4,5,6,7,8,10,12,15,16,20]));
