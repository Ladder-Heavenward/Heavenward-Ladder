/* 22·crypt5 Can One Secret Grow a Tree of Keys? (cryptography). Techniques: spent-from-the-end, keyed-count, key-tree, shared-start,
   marked-copy, shut-out. Numbers only from the page: a chain of 100 fingerprints, 99 logins; steps of 30 seconds, six digits; the
   counter tree (parent: the last 1 cleared; one step per 1 bit); 16 shops, 4 places, log₂ n; 16 boxes, 5 keys each, 4 messages,
   r log₂(n/r) for r shut out. No link for shared-start: it keeps every count it is given (j shared bits stay j), so a link would
   be the same number back. */
//@nl
/* spent-from-the-end: a seed fingerprinted n times gives n − 1 logins before a new seed */
nl('22·crypt5.chain',{cite:'the spent-from-the-end technique',mk:()=>({}),
  say:(p,x,nm)=>'a secret seed is fingerprinted '+nm+' times over and the checker keeps only the last link; the links are spent from the far end, and the seed itself is never typed; give how many logins the chain gives before a new seed',
  f:x=>{ const n=wh(x); return n!==null&&n>=2?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['the last link, which the checker keeps, is counted as a login',Q(n)],['the seed is counted as two more links',Q(n+1)],['only every other link is taken as usable',n%2===0?Q(n/2):Q((n-1)/2)]]; },
  ln:(x,p,r)=>qs(x)+' links, the last kept by the checker: '+qs(x)+' − 1 = '+r});
/* key-tree: a counter's parent is the counter with its last 1 cleared */
nl('22·crypt5.parent',{cite:'the key-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a payment counter has value '+nm+'; give the value of its parent in the key tree, the counter with its last 1 bit, written in twos, turned to 0',
  f:x=>{ const n=wh(x); if(n===null||n<2||n%2||!(n&(n-1))) return null; return Q(n&(n-1)); },
  w:x=>{ const n=wh(x); if(n===null||n<2) return []; const hb=1<<Math.floor(Math.log2(n)); return [['one is taken off the value instead of its last 1 bit cleared',Q(n-1)],['the first 1 bit is cleared instead of the last',Q(n-hb)],['the bits are shifted one place right',Q(n>>1)]]; },
  ln:(x,p,r)=>qs(x)+' = '+wh(x).toString(2)+'₂, last 1 cleared: '+(wh(x)&(wh(x)-1)).toString(2)+'₂ = '+r});
/* key-tree: the steps from the starting key to a counter's key, one per 1 bit */
nl('22·crypt5.steps',{cite:'the key-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a payment counter has value '+nm+'; give how many one-way steps lead from the starting key, at the all-zero root, to that counter’s key',
  f:x=>{ const n=wh(x); return n!==null&&n>=1?Q(n.toString(2).split('').filter(c=>c==='1').length):null; },
  w:x=>{ const n=wh(x); if(n===null||n<1) return []; const b=n.toString(2), r=b.split('').filter(c=>c==='1').length, out=[];
    [['every bit, 0 or 1, is taken as a step',b.length],['the starting key is counted as a step too',r+1],['the 0 bits are counted instead of the 1 bits',b.length-r],['one step is taken for each place below the first 1',b.length-1],['the counter itself is taken as the number of steps',n]].forEach(([why,v])=>{ if(v>0&&v!==r&&!out.some(o=>wh(o[1])===v)) out.push([why,Q(v)]); }); return out.slice(0,3); },
  ln:(x,p,r)=>qs(x)+' = '+wh(x).toString(2)+'₂ has '+r+' 1 bits, one step each: '+r});
/* shut-out: messages to shut out r boxes of n */
nl('22·crypt5.shut',{cite:'the shut-out technique',mk:()=>({r:pick([1,2])}),
  say:(p,x,nm)=>'a sender has '+nm+' receiver boxes at the bottom of a binary tree with a key at every point; give how many messages shut out '+(p.r===1?'one box':p.r+' boxes side by side under one point')+', one under each branch hanging off the shut-out path',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<4||n&(n-1)) return null; return Q(Math.log2(n/p.r)); },
  w:(x,p)=>{ const n=wh(x); if(n===null||n<4) return []; const r=Math.log2(n/p.r), out=[];
    [['one message is sent to each box left in',n-p.r],['the keys each box holds are counted, not the messages',Math.log2(n)+1],['the levels of the whole tree are counted for each box shut out',p.r*Math.log2(n)],['a message is sent to every point of the tree below the root',2*n-2]].forEach(([why,v])=>{ if(v!==r&&!out.some(o=>wh(o[1])===v)) out.push([why,Q(v)]); }); return out.slice(0,3); },
  ln:(x,p,r)=>'one message a level below the shared point: log₂('+qs(x)+(p.r===1?'':'/'+p.r)+') = '+r});
sd('22·crypt5.seed','22·crypt5','counter values, box counts and chain lengths',()=>pick([6,10,12,16,32,64,100,20,52]));
//@st
/* keyed-count: seconds on the clock to the step number */
T('22·crypt5.step','22·crypt5','seconds','steps','the keyed-count technique',
  (q,c)=>q.v.q===1&&q.v.p>=30?{}:null,
  ()=>'that is the time since a code fob’s clock count began; each step is 30 seconds, and the step number is the whole steps passed: find the step number',
  (p,x)=>Q(Math.floor(qf(x)/30)),
  (p,x)=>[[Q(Math.floor(qf(x)/60)),'the seconds are turned into minutes'],[Q(Math.floor(qf(x)/30)+1),'the step under way is counted as passed'],[qm(x,Q(30)),'the seconds are multiplied by 30']]);
/* marked-copy: readers to the places that spell each one's number in twos */
T('22·crypt5.marks','22·crypt5','people','places','the marked-copy technique',
  (q,c)=>{ const n=q.v.q===1?q.v.p:0; return n>=4&&n<=4096&&!(n&(n-1))?{}:null; },
  ()=>'that is the number of readers each sent a copy of a report, and each copy differs from the others at some places written one of two ways, spelling its reader’s number in twos: find how many places are needed',
  (p,x)=>Q(Math.log2(qf(x))),
  (p,x)=>[[qd(x,Q(2)),'each place is taken to tell two readers apart, not to double the copies'],[qa(x,qn(Q(1))),'one place is used for each reader but the first'],[Q(Math.log2(qf(x))+1),'one place more is added for the reader numbered 0']]);
//@src
S('22·crypt5.s_fob','22·crypt5','seconds','a code fob’s clock',()=>{ const n=pk([90,150,300,600,900,3600,7200]), w=pk(WHO); return {v:Q(n),story:w+' sets up a code fob at '+AT()+'; its clock has counted '+n.toLocaleString('en-US')+' seconds.'}; });
S('22·crypt5.s_shops','22·crypt5','people','readers of a quiet sheet',()=>{ const n=pk([8,16,32,64,128]), w=pk(WHO); return {v:Q(n),story:w+' sends a private report from '+AT()+' to '+n+' readers.'}; });
