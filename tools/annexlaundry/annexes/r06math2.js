/* 6·math2 What Can Careful Counting Say About a Game Not Yet Finished? (probability, rung 6). Techniques: stopped-game,
   choosing-table, empty-bag, exactly-k, at-least-k. Numbers only from the page: a pot of 24 coins at 4 rounds to 3 (needs 1 and 2,
   chances 3/4 and 1/4, shares 18 and 6); a pot of 32 coins, needs 2 and 3, 4 rounds, 6 + 4 + 1 = 11 of 16, shares 22 and 10;
   3 treats a bag, 20/64, 20/64, 16/64, 8/64; S₁ = 39, S₂ = 15, S₃ = 2 give 15, 9 and 2; three letters, at least one right 2/3.
   The pots of the stations are made-up cases; a pot in dollars is the same split as a pot in coins.
   All techniques linked; the at-least-k link works on counts, since chances of n letters soon pass twelfths. */
//@nl
const W3_r06math2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r06math2=g=>({f:(x,p)=>{ const o=g(x,p); return o&&o[0].p>0&&o[0].p<=999&&W3_r06math2(o[0],o[1]).length===3?o[0]:null; },w:(x,p)=>{ const o=g(x,p); return o?W3_r06math2(o[0],o[1]):[]; }});
const C_r06math2=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
/* empty-bag: the left bag found empty with k left in the right: choose which n of the 2n − k draws were left */
nl('6·math2.orders',Object.assign({cite:'the empty-bag technique',mk:()=>({k:pick([0,1,1,2])}),
  say:(p,x,nm)=>'two bags each start with '+nm+' treats, and each treat is drawn from one bag or the other; give how many orders of draws empty the left bag with '+p.k+(p.k===1?' treat':' treats')+' left in the right, before the empty bag is reached into',
  ln:(x,p,r)=>{ const n=wh(x); return 'choose which '+n+' of the '+(2*n-p.k)+' draws were from the left: '+(2*n-p.k)+' choose '+n+' = '+r; }},
  G_r06math2((x,p)=>{ const n=wh(x); if(!(n>=2&&n<=6&&p.k<=n)) return null; const m=2*n-p.k;
    return [Q(C_r06math2(m,n)),[['both bags are counted, not the left one only',2*C_r06math2(m,n)],['every run of that many draws is counted',Math.pow(2,m)],['the treats left in the right bag are forgotten',C_r06math2(2*n,n)],['the last reach into the empty bag is counted among the draws',C_r06math2(m+1,n)],['the last draw is taken as fixed from the left, and only the others arranged',C_r06math2(m-1,n-1)===C_r06math2(m,n)?null:C_r06math2(m-1,n-1)],['the draws are counted, not their orders',m]]]; })));
const S23_r06math2=()=>{ const s3=pick([1,2,3,4]); return {s3,s2:pick([3,4,5]).valueOf()*s3+pick([0,1,2,3])}; };
/* exactly-k: exactly one of three groups is S₁ − 2S₂ + 3S₃ */
nl('6·math2.exact1',Object.assign({cite:'the exactly-k technique',mk:S23_r06math2,
  say:(p,x,nm)=>'three overlapping groups have sizes adding to '+nm+', their overlaps two at a time add to '+p.s2+', and '+p.s3+(p.s3===1?' case is':' cases are')+' in all three; give how many cases are in exactly one group',
  ln:(x,p,r)=>qs(x)+' − 2 · '+p.s2+' + 3 · '+p.s3+' = '+r},
  G_r06math2((x,p)=>{ const a=wh(x); if(!(a>=2*p.s2&&a<=999)) return null; const r=a-2*p.s2+3*p.s3; if(r<1) return null;
    return [Q(r),[['the count of at least one is taken: singles, less pairs, plus triples',a-p.s2+p.s3],['the triples are not put back',a-2*p.s2],['the sizes are added and nothing taken away',a],['the pairs are taken away once, the triples left out',a-p.s2]]]; })));
/* exactly-k: exactly two of three groups is S₂ − 3S₃ */
nl('6·math2.exact2',Object.assign({cite:'the exactly-k technique',mk:()=>({s3:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'three overlapping groups have overlaps two at a time adding to '+nm+', and '+p.s3+(p.s3===1?' case is':' cases are')+' in all three; give how many cases are in exactly two groups',
  ln:(x,p,r)=>qs(x)+' − 3 · '+p.s3+' = '+r},
  G_r06math2((x,p)=>{ const a=wh(x); if(!(a>3*p.s3&&a<=999)) return null;
    return [Q(a-3*p.s3),[['the triples are taken away once',a-p.s3],['the triples are taken away twice',a-2*p.s3],['the overlaps two at a time are taken as the answer',a],['the triples are added',a+3*p.s3]]]; })));
/* at-least-k: at least one of three groups is S₁ − S₂ + S₃ */
nl('6·math2.atleast',Object.assign({cite:'the at-least-k technique',mk:S23_r06math2,
  say:(p,x,nm)=>'three overlapping groups have sizes adding to '+nm+', their overlaps two at a time add to '+p.s2+', and '+p.s3+(p.s3===1?' case is':' cases are')+' in all three; give how many cases are in at least one group',
  ln:(x,p,r)=>qs(x)+' − '+p.s2+' + '+p.s3+' = '+r},
  G_r06math2((x,p)=>{ const a=wh(x); if(!(a>=2*p.s2&&a<=999)) return null;
    return [Q(a-p.s2+p.s3),[['the sizes are added, so a case in two groups is counted twice',a],['the triples are not put back',a-p.s2],['the count of exactly one is taken',a-2*p.s2+3*p.s3],['every overlap is added on',a+p.s2+p.s3]]]; })));
sd('6·math2.counts','6·math2','treats, group sizes and overlaps',()=>pick([pick([2,3,4,5,6]),pick([2,3,4,5]),pick([39,30,24,40,45]),pick([15,9,12,20])]));
//@st
const C_r06math2s=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
/* the first player's chance, needing a with the other needing b, playing out m rounds and winning at least a of them */
const P_r06math2=(a,b,m)=>{ let s=0; for(let j=a;j<=m;j++) s+=C_r06math2s(m,j); return Q(s,Math.pow(2,m)); };
const E_r06math2=(a,b)=>a.p===b.p&&a.q===b.q;
const V3_r06math2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||!nice(v)||E_r06math2(v,r)||o.some(z=>E_r06math2(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const R_r06math2=(a,b)=>a+(a===1?' round':' rounds')+' and the other '+b;
const SW_r06math2=(p,x)=>[[qm(x,qa(Q(1),qn(P_r06math2(p.a,p.b,p.a+p.b-1)))),'the other player’s share is given'],[qm(x,Q(p.b,p.a+p.b)),'the pot is split by the rounds each still needs, in the ratio '+p.b+' to '+p.a],[qm(x,Q(1,2)),'the pot is halved, as if the score did not matter'],[qm(x,P_r06math2(p.a,p.b,p.a+p.b)),p.a+p.b+' rounds are played out, so both may reach their target'],[qm(x,P_r06math2(p.a+1,p.b,p.a+p.b-1)),'the entries are added from '+(p.a+1)+' rounds won, not from '+p.a]];
/* stopped-game: a pot of coins, split by the chance of winning over the ways the rounds still needed can fall */
T('6·math2.split','6·math2','coins','coins','the stopped-game technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>9999) return null; const m=pk([[1,2],[2,1],[1,3],[3,1],[2,2],[1,1]].filter(([a,b])=>{ const v=qm(q.v,P_r06math2(a,b,a+b-1)); return v.q===1&&V3_r06math2(v,SW_r06math2({a,b},q.v)).length===3; })); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is the pot of a game stopped part way, each round as likely to go to either player; the first player still needs '+R_r06math2(p.a,p.b)+', so play out the '+(p.a+p.b-1)+(p.a+p.b-1===1?' round':' rounds')+' that settle it in the mind and give each player the pot times their chance of winning: find the first player’s share, in coins',
  (p,x)=>qm(x,P_r06math2(p.a,p.b,p.a+p.b-1)),
  (p,x)=>V3_r06math2(qm(x,P_r06math2(p.a,p.b,p.a+p.b-1)),SW_r06math2(p,x)));
/* choosing-table: a pot of dollars, the first player winning with the row a + b − 1 of the choosing table from a on, over 2 to the row */
T('6·math2.table','6·math2','dollars','dollars','the choosing-table technique',
  (q,c)=>{ if(!nice(q.v)||qf(q.v)>9999) return null; const m=pk([[2,3],[3,2],[2,4],[4,2],[3,3],[1,4],[4,1],[3,4],[4,3]].filter(([a,b])=>{ const v=qm(q.v,P_r06math2(a,b,a+b-1)); return nice(v)&&V3_r06math2(v,SW_r06math2({a,b},q.v)).length===3; })); return m?{a:m[0],b:m[1]}:null; },
  p=>{ const m=p.a+p.b-1; return 'that is the pot of a game stopped part way, each round as likely to go to either player; the first player still needs '+R_r06math2(p.a,p.b)+', so play out '+m+' rounds and take the entries of row '+m+' of the choosing table from '+p.a+' on, added, over 2 to the power '+m+', as the first player’s chance: find the first player’s share, in dollars'; },
  (p,x)=>qm(x,P_r06math2(p.a,p.b,p.a+p.b-1)),
  (p,x)=>V3_r06math2(qm(x,P_r06math2(p.a,p.b,p.a+p.b-1)),SW_r06math2(p,x)));
//@src
S('6·math2.s_pot','6·math2','coins','the pot of a stopped game',()=>{ const n=pk([8,12,16,24,32,48,64]), w=pk(WHO); return {v:Q(n),story:w+' and a friend stop a card game at '+AT()+' with '+n+' coins in the pot.'}; });
S('6·math2.s_stake','6·math2','dollars','a stake left on the table',()=>{ const n=pk([16,32,48,64,80,96,128]), w=pk(WHO); return {v:Q(n),story:w+' leaves a game of rounds unfinished at '+AT()+' with '+n+' dollars staked.'}; });
