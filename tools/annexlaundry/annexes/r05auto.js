/* 5·auto In What Order Do the Cylinders Fire? (car, rung 5: kept to whole numbers). Techniques: even-gap, crank, neighbour,
   bank-angle, ring.
   Numbers only from the page: a cycle is two turns, 720 degrees, each cylinder firing once in it, so the gap is 720 ÷ n (180, 120, 90);
   pairs of throws: four in a row 2 orders, six in a row 4 orders (two choices, then two); a V-twin at 45 degrees on one throw fires
   at 45 + 360 = 405, gaps 405 and 315; a ring of nine on one throw, 40 degrees apart, fired every other one, every gap 80; stepping by two
   round an even ring comes back after half of it. The bank angles 60 and 90 in the source are made-up cases for a V-twin.
   No link: the neighbour technique sifts orders by whether neighbours follow each other, an answer of yes or no on a list. */
//@nl
const W_r05auto=(r,c)=>{ const o=[]; for(const [why,v] of c.concat([['one too many is counted at the end',r+1],['one too few is counted',r-1],['the count is doubled',2*r],['two too many are counted',r+2]])){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>99999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* even-gap: n cylinders each firing once in 720 degrees fire 720 ÷ n apart */
nl('5·auto.gap',{cite:'the even-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'an engine has '+nm+' cylinders, each firing once in two turns of the crank; give the even firing gap in degrees',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=24&&720%n===0?Q(720/n):null; },
  w:x=>{ const n=wh(x); return W_r05auto(720/n,[['the cylinders are taken to fire every turn, 360 ÷ n',360/n],['one gap fewer than the cylinders is shared out',720/(n-1)],['two turns are taken as 360 degrees each, counted twice',1440/n],['the count is multiplied by 90, as for an eight',90*n]]); },
  ln:(x,p,r)=>'720 ÷ '+qs(x)+' = '+r});
/* crank: pairs of throws pointing the same way; cylinder 1 starts, each later pair chooses which of its two fires first */
nl('5·auto.orders',{cite:'the crank technique',mk:()=>({}),
  say:(p,x,nm)=>'a straight engine’s crank pairs its cylinders by throws that point the same way, '+nm+' pairs, each pair coming to the top at its own gap; starting from cylinder 1, give how many firing orders the crank allows',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=8?Q(Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x); return W_r05auto(Math.pow(2,n-1),[['the pair with cylinder 1 is given a choice too',Math.pow(2,n)],['the choices are added, not multiplied in stages',2*(n-1)],['every order of the pairs is counted',[1,1,2,6,24,120,720,5040,40320][n]],['one order is counted for each pair',n]]); },
  ln:(x,p,r)=>'two choices at each of '+(wh(x)-1)+' pairs after cylinder 1’s: 2 to the '+(wh(x)-1)+' = '+r});
/* ring: fire every other cylinder; an odd ring is all reached, an even ring only half */
nl('5·auto.ring',{cite:'the ring technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring of '+nm+' cylinders round one throw is fired every other one, starting from cylinder 1; give how many cylinders fire before the step comes back to cylinder 1',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=40?Q(n%2?n:n/2):null; },
  w:x=>{ const n=wh(x), r=n%2?n:n/2; return W_r05auto(r,[n%2?['only every other cylinder is taken to be reached',(n+1)/2]:['every cylinder is taken to be reached, as in an odd ring',n],['the first cylinder is counted again on the way back',r+1],['the step of two is counted, not the cylinders',2],['one cylinder is left out',r-1]]); },
  ln:(x,p,r)=>wh(x)%2?qs(x)+' is odd: stepping by two reaches all '+r:qs(x)+' is even: stepping by two reaches only the odd cylinders, '+r});
/* ring: cylinder k of a ring of n on one throw fires (k − 1) · 360 ÷ n after cylinder 1, and a turn later if k is even */
nl('5·auto.when',{cite:'the ring technique',mk:()=>({n:pick([5,9])}),
  say:(p,x,nm)=>'a ring of '+p.n+' cylinders on one throw is fired every other one, starting from cylinder 1, the throw passing under the cylinders '+(360/p.n)+' degrees apart; give how many degrees after cylinder 1 fires the cylinder whose number is '+nm+' fires',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=2&&k<=p.n?Q((k-1)*360/p.n+(k%2?0:360)):null; },
  w:(x,p)=>{ const k=wh(x), g=360/p.n, r=(k-1)*g+(k%2?0:360); return W_r05auto(r,[k%2?['the turn is added though the cylinder is odd',r+360]:['the extra turn for an even cylinder is left out',r-360],['the cylinders are counted from 1, not from 0',k*g+(k%2?0:360)],['the even gap of the whole engine is used for each cylinder',(k-1)*720/p.n],['the firing order is taken as round the ring',(k-1)*720/p.n+(k%2?360:0)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) · '+(360/p.n)+(wh(x)%2?'':' + 360')+' = '+r});
sd('5·auto.counts','5·auto','counts of cylinders and pairs',()=>pick([pick([2,3,4]),pick([3,4,5,6,8,9,12]),pick([5,7,8,9,14])]));
//@st
/* even-gap: the crank's turns a minute to firings a second, k cylinders each firing once in two turns */
T('5·auto.hz','5·auto','turns a minute','hertz','the even-gap technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<300||q.v.p>12000) return null; const k=pk([2,4,6,8,12].filter(k=>(q.v.p*k)%120===0)); return k?{k}:null; },
  p=>'that is how fast the crank of a '+p.k+'-cylinder engine turns, each cylinder firing once in two turns, and a minute is 60 seconds: find the firings each second, in hertz',
  (p,x)=>qm(x,Q(p.k,120)),
  (p,x)=>{ const r=qm(x,Q(p.k,120)), o=[]; [[qm(x,Q(p.k,60)),'each cylinder is taken to fire every turn'],[qm(x,Q(p.k,2)),'the minute is not turned into seconds'],[qd(x,Q(120)),'only one cylinder is counted'],[qd(x,Q(60)),'the turns a second are given, not the firings'],[qm(r,Q(2)),'the cylinders are taken to fire twice in two turns'],[qm(x,Q(p.k)),'the turns a minute are multiplied by the cylinders and nothing else']].forEach(([v,why])=>{ if(o.length<3&&v.q===1&&v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o; });
/* bank-angle: a V-twin on one throw, the second firing the bank angle and a turn after the first */
T('5·auto.vtwin','5·auto','degrees of angle','degrees of angle','the bank-angle technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=180?{}:null,
  ()=>'that is the bank angle of a V-twin whose two cylinders share one throw, each firing once in two turns; the second fires the bank angle and a whole turn of 360 degrees after the first: find that gap in degrees',
  (p,x)=>qa(x,Q(360)),
  (p,x)=>[[x,'the whole turn is left out'],[qa(x,Q(720)),'two turns are added, not one'],[Q(360),'the bank angle is left out, as if the twin fired evenly']],{par:1});
/* bank-angle: the other gap of a two-cylinder cycle is what is left of 720 */
T('5·auto.rest','5·auto','degrees of angle','degrees of angle','the bank-angle technique',
  (q,c)=>q.v.q===1&&q.v.p>360&&q.v.p<720?{}:null,
  ()=>'that is the gap from the first firing of a two-cylinder engine to the second, and both fire once in a cycle of 720 degrees: find the gap from the second firing back round to the first, in degrees',
  (p,x)=>Q(720-x.p),
  (p,x)=>{ const r=720-x.p, o=[]; [[1080-x.p,'the gap is taken from three turns, 1080'],[x.p-360,'one turn is taken off the gap'],[360,'the second gap is taken as half the cycle'],[x.p,'the gaps are taken as equal'],[x.p+360,'a turn is added to the gap']].forEach(([v,why])=>{ if(o.length<3&&v>0&&v!==r&&!o.some(z=>z[0].p===v)) o.push([Q(v),why]); }); return o; },{par:1});
//@src
S('5·auto.s_rev','5·auto','turns a minute','an engine on a rev counter',()=>{ const n=pk([1200,1800,2400,3000,3600,4800,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads the rev counter of an engine running at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('5·auto.s_bank','5·auto','degrees of angle','a V-twin’s bank angle',()=>{ const n=pk([45,45,60,90]), w=pk(WHO); return {v:Q(n),story:w+' looks at a V-twin motorcycle at '+AT()+': its two cylinders are set '+n+' degrees apart.'}; });
