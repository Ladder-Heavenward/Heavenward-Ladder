/* 41·logic How Does a Machine Hunt for a Proof? (proof and deduction). Techniques: gate-letter, rule-clause, most-kept, specialist,
   middle-statement, match, pattern-cancel, equal-swap, type-match. No amount with a real unit on the page, so no stations and no
   sources: number links on the counts the page works with. Numbers only from the page: three clauses an and gate or an or gate of two
   inputs, two a not gate, one for the output (nine for the alarm circuit); an or of n ands of two letters multiplies out to 2ⁿ clauses;
   seven eighths of clauses of three different letters met by coins (35 of 40), three quarters of clauses of two, as the edge question
   asks; each letter taken out of a middle statement may double its size. The other counts are made-up teaching cases.
   No link: rule-clause, specialist, match, pattern-cancel, equal-swap and type-match decide which letters are forced, which claims
   clash, or which term goes in a gap; their work is a list of letters or a substitution, not an amount. */
//@nl
const W_r41logic=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* gate-letter: three clauses an and or or gate, two a not gate, one for the output */
nl('41·logic.clauses',{cite:'the gate-letter technique',mk:()=>({k:pick([0,1,2,3])}),
  say:(p,x,nm)=>'a circuit has '+nm+' and or or gates of two inputs'+(p.k?' and '+p.k+' not gate'+(p.k===1?'':'s'):' and no not gate')+'; each gate gets a new letter, and one clause says the output is on: give how many clauses there are',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&3*n+2*p.k+1<=999?Q(3*n+2*p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r41logic(Q(3*n+2*p.k+1),[['the clause that the output is on is forgotten',3*n+2*p.k],['a not gate is given three clauses too',3*n+3*p.k+1],['one clause is taken for each gate',n+p.k+1],['an and or or gate is given two clauses',2*n+2*p.k+1]]); },
  ln:(x,p,r)=>'3 × '+qs(x)+' + 2 × '+p.k+' + 1 = '+r});
/* gate-letter: multiplied out, an or of n ands of two letters each gives 2ⁿ clauses */
nl('41·logic.blowup',{cite:'the gate-letter technique',mk:()=>({}),
  say:(p,x,nm)=>'an or of '+nm+' ands, each of two letters, is multiplied out into clauses, one for each way of picking a letter from every and; give how many clauses it makes',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41logic(Q(Math.pow(2,n)),[['one clause is taken for each letter',2*n],['the ands are squared',n*n],['one clause is taken for each and',n],['the twos are added, not multiplied',2+n]]); },
  ln:(x,p,r)=>'2 choices in each of '+qs(x)+' ands: 2 to the power '+qs(x)+' = '+r});
/* most-kept: a coin row meets 1 − 1/2ᵏ of clauses of k different letters on average, so some row meets that many */
nl('41·logic.kept',{cite:'the most-kept technique',mk:()=>({k:pick([2,3,3])}),
  say:(p,x,nm)=>'a list of '+nm+' clauses, each an or of '+p.k+' different letters, cannot all be met; give how many of them some row is sure to meet, by the average of a row chosen by coins',
  f:(x,p)=>{ const n=wh(x), d=Math.pow(2,p.k); return n!==null&&n>=d&&n%d===0&&n<=999?Q(n*(d-1)/d):null; },
  w:(x,p)=>{ const n=wh(x), d=Math.pow(2,p.k); return n===null?[]:W_r41logic(Q(n*(d-1)/d),[['the clauses that fail on average are given',n/d],['a clause is taken as met with chance one half',n/2],['the floor is taken as the best, all met',n],['the chance of failing is taken as one over '+p.k,n-n/p.k]]); },
  ln:(x,p,r)=>{ const d=Math.pow(2,p.k); return qs(x)+' × (1 − 1/'+d+') = '+qs(x)+' × '+(d-1)+'/'+d+' = '+r; }});
/* middle-statement: each letter only A uses, taken out by an or over its two values, may double the size */
nl('41·logic.middle',{cite:'the middle-statement technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a premise A is '+nm+' symbols long and uses '+p.k+' letter'+(p.k===1?'':'s')+' that the conclusion does not; the middle statement is the or of A over both values of each such letter: give the most symbols it can reach before tidying, doubling for each letter',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*Math.pow(2,p.k)<=999?Q(n*Math.pow(2,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r41logic(Q(n*Math.pow(2,p.k)),[['the size is doubled once for all the letters',2*n],['the letters are multiplied in, not doubled for',n*p.k],['two is added for each letter',n+2*p.k],['the size is taken to stay as it was, since letters are only taken out',n],['the doubling is squared, not repeated',n*Math.pow(p.k,2)]]); },
  ln:(x,p,r)=>qs(x)+' × 2 to the power '+p.k+' = '+r});
sd('41·logic.counts','41·logic','counts of gates, ands, clauses and symbols',()=>pick([pick([2,3,4,5,6,8,9]),pick([8,16,24,40,48,64,80]),pick([5,7,10,12,20])]));
