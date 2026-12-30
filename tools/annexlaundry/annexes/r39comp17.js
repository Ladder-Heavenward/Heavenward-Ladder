/* 39·comp17 How Does Software Keep Track of Every Version? (computing, rung 39). Techniques: line-change, weave, arrows-back,
   three-way, name-by-content, version-search. Numbers from the page: F E M S to F M S B is 2 changes (a changed line is one
   dropped and one added); the kept lines are (n + m − d)/2, the work about (n + m) times d; version v needs v − 1 forward changes
   (or the newest less v backward); states 1 to 5 and 6, 7 joined at 8; 1000 blocks backed up 100 times with 10 changed each time:
   1000 + 99 × 10 = 1990 blocks by name against 100 000 as copies; k letters give a table of 2ᵏ rows.
   No amount with a unit on the page (blocks, lines and states are counts): number links only. No link: the three-way technique
   sorts stretches into taken, shared and clashing, which no count of lines decides. */
//@nl
const W_r39comp17=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* line-change: an old file of n lines and a new one of m lines, d changes apart, keep (n + m − d)/2 lines */
nl('39·comp17.kept',{cite:'the line-change technique',mk:()=>pick([{n:20,m:22},{n:30,m:26},{n:40,m:40},{n:50,m:46},{n:12,m:16}]),
  say:(p,x,nm)=>'an old file of '+p.n+' lines and a new one of '+p.m+' lines are '+nm+' changes apart, each change one line dropped or added; give how many lines are kept',
  f:(x,p)=>{ const d=wh(x); return d&&d>=Math.abs(p.n-p.m)&&d<p.n+p.m&&(p.n+p.m-d)%2===0?Q((p.n+p.m-d)/2):null; },
  w:(x,p)=>{ const d=wh(x); return d?W_r39comp17(Q((p.n+p.m-d)/2),[['the kept lines are not halved',Q(p.n+p.m-d)],['the changes are taken off the old file',Q(p.n-d)],['each change is taken as one changed line, kept once',Q(Math.min(p.n,p.m)-d)]]):[]; },
  ln:(x,p,r)=>'('+p.n+' + '+p.m+' − '+qs(x)+') ÷ 2 = '+r});
/* line-change: searching in rounds, the work is about (n + m) times d */
nl('39·comp17.work',{cite:'the line-change technique',mk:()=>pick([{n:20,m:22},{n:30,m:26},{n:12,m:16},{n:40,m:40}]),
  say:(p,x,nm)=>'files of '+p.n+' and '+p.m+' lines are '+nm+' changes apart, and the search runs outward in rounds of changes; give its work, about (n + m) times d steps',
  f:(x,p)=>{ const d=wh(x); return d&&d>=1&&(p.n+p.m)*d<=999?Q((p.n+p.m)*d):null; },
  w:(x,p)=>{ const d=wh(x); return d?W_r39comp17(Q((p.n+p.m)*d),[['the whole table is filled',Q(p.n*p.m)],['the lengths and the changes are added',Q(p.n+p.m+d)],['only the old file’s length is used',Q(p.n*d)]]):[]; },
  ln:(x,p,r)=>'('+p.n+' + '+p.m+') × '+qs(x)+' = '+r});
/* line-change: k lines changed in place and a lines added are 2k + a changes */
nl('39·comp17.edits',{cite:'the line-change technique',mk:()=>({a:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'an edit changes '+nm+' lines in place and adds '+p.a+' new line'+(p.a===1?'':'s')+', dropping nothing else; give how many changes the fewest-changes count finds',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<=400?Q(2*k+p.a):null; },
  w:(x,p)=>{ const k=wh(x); return k?W_r39comp17(Q(2*k+p.a),[['a changed line is counted as one change',Q(k+p.a)],['the added lines are left out',Q(2*k)],['the added lines are counted twice too',Q(2*(k+p.a))]]):[]; },
  ln:(x,p,r)=>'2 × '+qs(x)+' + '+p.a+' = '+r});
/* weave: kept as changes, version v takes v − 1 forward changes, or N − v backward from the newest N */
nl('39·comp17.changes',{cite:'the weave technique',mk:()=>({b:pick([0,1]),N:pick([20,30,40,60])}),
  say:(p,x,nm)=>'of '+p.N+' versions, '+(p.b?'the newest is kept whole with the changes backward':'the first is kept whole with the changes forward')+'; give how many changes are applied to pull out version '+nm,
  f:(x,p)=>{ const v=wh(x); return v&&v>=2&&v<p.N-1?Q(p.b?p.N-v:v-1):null; },
  w:(x,p)=>{ const v=wh(x); return v?W_r39comp17(Q(p.b?p.N-v:v-1),[['the changes are counted from the wrong end',Q(p.b?v-1:p.N-v)],['the version number is taken as the count',Q(v)],['the whole version is counted as one change too',Q(p.b?p.N-v+1:v)]]):[]; },
  ln:(x,p,r)=>p.b?p.N+' − '+qs(x)+' = '+r:qs(x)+' − 1 = '+r});
/* arrows-back: a line of n states, then two lines of s and m states joined: the join has n + s + m behind it */
nl('39·comp17.behind',{cite:'the arrows-back technique',mk:()=>({s:pick([1,2,3,4]),m:pick([2,3,5])}),
  say:(p,x,nm)=>'a history is a line of '+nm+' saved states; two lines of work then save '+p.s+' and '+p.m+' states after its last, and are joined in one new state; give how many states lie behind the joined state',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=900?Q(n+p.s+p.m):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp17(Q(n+p.s+p.m),[['the joined state is counted too',Q(n+p.s+p.m+1)],['only one parent’s line is followed back',Q(n+Math.max(p.s,p.m))],['the shared states are counted twice',Q(2*n+p.s+p.m)]]):[]; },
  ln:(x,p,r)=>qs(x)+' + '+p.s+' + '+p.m+' = '+r});
/* name-by-content: B blocks backed up k times, c changed each time: B + (k − 1)c stored */
nl('39·comp17.blocks',{cite:'the name-by-content technique',mk:()=>pick([{B:100,c:5},{B:200,c:10},{B:300,c:2},{B:500,c:10},{B:100,c:20}]),
  say:(p,x,nm)=>'a project of '+p.B+' blocks is backed up '+nm+' times, and '+p.c+' blocks have changed each time after the first; stored under their fingerprints, give how many blocks are kept',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&p.B+(k-1)*p.c<=999?Q(p.B+(k-1)*p.c):null; },
  w:(x,p)=>{ const k=wh(x); return k?W_r39comp17(Q(p.B+(k-1)*p.c),[['every backup is kept as a copy',Q(k*p.B)],['the first backup’s blocks are counted as changes too',Q(p.B+k*p.c)],['only the changed blocks are counted',Q(k*p.c)],['the first backup is left out',Q((k-1)*p.c)]]):[]; },
  ln:(x,p,r)=>p.B+' + ('+qs(x)+' − 1) × '+p.c+' = '+r});
/* version-search: k letters give a table of 2ᵏ rows to search */
nl('39·comp17.rows',{cite:'the version-search technique',mk:()=>({}),
  say:(p,x,nm)=>'the versions of some packages are written as '+nm+' letters, each true when that version is chosen; give how many rows the truth table has',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return k?W_r39comp17(Q(Math.pow(2,k)),[['the letters are doubled, not raised',Q(2*k)],['the letters are squared',Q(k*k)],['one letter fewer is counted',Q(Math.pow(2,k-1))]]):[]; },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
sd('39·comp17.counts','39·comp17','counts of lines, versions and backups',()=>pick([pick([2,4,6,8,10]),pick([3,4,5,6,7,8,9]),pick([5,10,12,15,20])]));
