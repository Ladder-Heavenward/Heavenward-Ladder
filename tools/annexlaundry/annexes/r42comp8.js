/* 42·comp8 Can a Hard Problem Be Easy When One Number Is Small? (computing). Techniques: branching, core, squeeze, random-colours,
   bag-table, move-if-better, coin-split. Numbers only from the page: at most 2ᵏ branch ends and about 2ᵏ · m steps for a cover of k;
   a core of at most k² links and 2k² dots; 2ᵏ⁺¹ splits of a cover of k + 1; a fixed path of k dots many-coloured in k! of the kᵏ
   colourings; at most 3ʷ⁺¹ colourings of a bag of width w (27 for the strip); a split cutting at least half the links, m/2 on
   average for coins. No unit on the page: number links only. All techniques linked. */
//@nl
const W_r42comp8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const FA_r42comp8=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
/* branching: two choices at each untouched link, depth at most k, so at most 2ᵏ ends */
nl('42·comp8.ends',{cite:'the branching technique',mk:()=>({}),
  say:(p,x,nm)=>'a search for a cover of '+nm+' dots tries both ends of an untouched link at each step, one dot fewer left each time; give the most ends the branching tree can have',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W_r42comp8(Q(Math.pow(2,k)),[['the two choices are added at each step, not multiplied',2*k],['the power is turned round',k*k],['one level too many is counted',Math.pow(2,k+1)],['every set of k dots is tried, as if there were k choices a step',Math.pow(k,k)]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* branching: about 2ᵏ · m steps, m links checked at each end */
nl('42·comp8.steps',{cite:'the branching technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a map has '+nm+' streets, and a search by branching asks whether '+p.k+' bins at corners can touch every street, checking every street at each end of the tree; give about how many steps it takes',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>=2&&Math.pow(2,p.k)*m<=999?Q(Math.pow(2,p.k)*m):null; },
  w:(x,p)=>{ const m=wh(x); return W_r42comp8(Q(Math.pow(2,p.k)*m),[['the bins multiply the streets instead of doubling the tree',p.k*m],['the streets are raised to the bins, as in trying every set',Math.pow(m,p.k)],['the tree is taken to have 2k ends',2*p.k*m],['one level too few is counted',Math.pow(2,p.k-1)*m]]); },
  ln:(x,p,r)=>'2'+['⁰','¹','²','³','⁴','⁵'][p.k]+' × '+qs(x)+' = '+r});
/* core: after the safe rules, a yes-case has at most k² links */
nl('42·comp8.core',{cite:'the core technique',mk:()=>({}),
  say:(p,x,nm)=>'a map is tidied for a cover of '+nm+' corners: every corner on more streets than that is given a bin, and corners with no street are dropped; give the most streets that can be left if the answer is still yes',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k*k<=999?Q(k*k):null; },
  w:x=>{ const k=wh(x); return W_r42comp8(Q(k*k),[['the dots of the core are given, not its links',2*k*k],['each bin is taken to touch two streets',2*k],['each bin is taken to touch one street',k],['each bin is taken to touch one more street than k',k*(k+1)]]); },
  ln:(x,p,r)=>qs(x)+' bins × '+qs(x)+' streets each = '+r});
/* core: at most k² links leave at most 2k² dots, each link with two ends */
nl('42·comp8.coredots',{cite:'the core technique',mk:()=>({}),
  say:(p,x,nm)=>'a map is tidied by the safe rules for a cover of '+nm+' corners and the answer is not yet no; give the most corners that can be left',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&2*k*k<=999?Q(2*k*k):null; },
  w:x=>{ const k=wh(x); return W_r42comp8(Q(2*k*k),[['the links are given, not their ends',k*k],['the two ends are counted for only k links',2*k],['the cover itself is given',k],['the ends are counted for one more link a bin',2*k*(k+1)]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+'² = '+r});
/* squeeze: a cover of k + 1 has 2ᵏ⁺¹ ways to keep or drop its members */
nl('42·comp8.splits',{cite:'the squeeze technique',mk:()=>({}),
  say:(p,x,nm)=>'a cover of '+nm+' corners is wanted, and after a new corner arrives the old cover with it has one corner more; give how many ways of keeping or dropping its members are tried',
  f:x=>{ const k=wh(x); return k!==null&&k>=1&&k<=8?Q(Math.pow(2,k+1)):null; },
  w:x=>{ const k=wh(x); return W_r42comp8(Q(Math.pow(2,k+1)),[['the cover of k is split, not the one of k + 1',Math.pow(2,k)],['the choices are added, not multiplied',2*(k+1)],['the power is turned round',(k+1)*(k+1)],['the ways of dropping one member only are counted',k+1]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' + 1 = '+r});
/* random-colours: of the kᵏ colourings of a fixed path of k dots, k! are many-coloured */
nl('42·comp8.many',{cite:'the random-colours technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed path of '+nm+' dots is coloured with as many colours as it has dots; give how many of the colourings give every dot a different colour',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=6?Q(FA_r42comp8(k)):null; },
  w:x=>{ const k=wh(x); return W_r42comp8(Q(FA_r42comp8(k)),[['all colourings are counted',Math.pow(k,k)],['each dot is taken to have one colour of its own',1],['the colours are taken as two choices a dot',Math.pow(2,k)],['the last dot is taken to have a free choice',FA_r42comp8(k)*k]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* random-colours: the chance a fixed path comes out many-coloured is k!/kᵏ */
nl('42·comp8.chance',{cite:'the random-colours technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed path of '+nm+' dots has its dots coloured at random with as many colours as dots; give the chance that every dot gets a different colour',
  f:x=>{ const k=wh(x); if(k!==3) return null; return Q(FA_r42comp8(k),Math.pow(k,k)); },
  w:x=>{ const k=wh(x); return W_r42comp8(Q(FA_r42comp8(k),Math.pow(k,k)),[['only one colouring is taken as good',Q(1,Math.pow(k,k))],['the chance of one dot is given',Q(1,k)],['k! is taken as the whole count of colourings',Q(1,FA_r42comp8(k))],['every colouring is taken as many-coloured',Q(1)],['each dot after the first is taken to miss only one colour',Q(Math.pow(k-1,k-1),Math.pow(k,k-1))]]); },
  ln:(x,p,r)=>qs(x)+'! ÷ '+qs(x)+' to the power '+qs(x)+' = '+r});
/* bag-table: three colours over a bag of w + 1 dots gives at most 3ʷ⁺¹ rows */
nl('42·comp8.rows',{cite:'the bag-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a graph has a bag tree of width '+nm+', and a table for colouring it in three colours keeps one row for each colouring of a bag; give the most rows a bag can need',
  f:x=>{ const w=wh(x); return w!==null&&w>=1&&w<=5?Q(Math.pow(3,w+1)):null; },
  w:x=>{ const w=wh(x); return W_r42comp8(Q(Math.pow(3,w+1)),[['the width is taken as the dots in a bag',Math.pow(3,w)],['the power is turned round',Math.pow(w+1,3)],['the colours are multiplied by the dots',3*(w+1)],['the checks between two bags are given',Math.pow(9,w+1)]]); },
  ln:(x,p,r)=>'3 to the power '+qs(x)+' + 1 = '+r});
/* move-if-better: when no move helps, a dot with d links has at least half of them across, rounded up */
nl('42·comp8.half',{cite:'the move-if-better technique',mk:()=>({}),
  say:(p,x,nm)=>'pupils are moved between two rooms until no move splits more friends, and one pupil has '+nm+' friends; give the fewest of them that must be in the other room',
  f:x=>{ const d=wh(x); return d!==null&&d>=2&&d<=999?Q(Math.ceil(d/2)):null; },
  w:x=>{ const d=wh(x); return W_r42comp8(Q(Math.ceil(d/2)),[['half is rounded down',Math.floor(d/2)],['half is taken without rounding',Q(d,2)],['every friend is taken to be across',d],['more than half is taken to be needed',Math.floor(d/2)+1===Math.ceil(d/2)?Math.ceil(d/2)+1:Math.floor(d/2)+1]]); },
  ln:(x,p,r)=>'at least '+qs(x)+' ÷ 2, a whole number of friends: '+r});
/* coin-split: each link is cut with chance one half, so m/2 on average */
nl('42·comp8.coin',{cite:'the coin-split technique',mk:()=>({}),
  say:(p,x,nm)=>'a class has '+nm+' pairs of friends, and each pupil’s room is chosen by tossing a fair coin; give the average number of pairs split between the rooms',
  f:x=>{ const m=wh(x); return m!==null&&m>=1&&m<=999?Q(m,2):null; },
  w:x=>{ const m=wh(x); return W_r42comp8(Q(m,2),[['every pair is taken to be split',m],['both coins are taken to need to land one way, a chance of a quarter',Q(m,4)],['the chance a pair is split is taken as a third',Q(m,3)]]); },
  ln:(x,p,r)=>qs(x)+' × 1/2 = '+r});
sd('42·comp8.counts','42·comp8','small sizes, widths and counts of links',()=>pick([pick([2,3,3,4,5]),pick([1,2,3,4]),pick([5,7,9,10,12,15,20,30])]));
