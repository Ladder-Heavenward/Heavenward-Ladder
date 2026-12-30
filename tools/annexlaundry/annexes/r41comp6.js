/* 41·comp6 Which Puzzles Are Hard, and Why? (theory of computing). Techniques: pile-split, number-size, side-condition, grid-fold,
   six-test, count-not-find. Numbers only from the page: jobs 8, 7, 6, 5, 4, gap 4 by largest first and 2 by differencing, the totals
   table of about n × S/2 cells; a number M takes about log₂ M bits, the table about n × nM/2; 9 cakes, 270 grams on 3 plates of 90;
   a cap of k hangs k − 2 new dots on every dot; walks of 1 to 7 steps 4, 12, 36, 100, 284, 780, 2172; score at most twice the
   smaller parity count plus two; exactly one and odd rules; the permanent counts perfect pairings. Other sizes are made-up cases.
   All techniques linked; the equal-share station carries the pile-split and number-size cases with real weights. */
//@nl
const W_r41comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const KK_r41comp6=a=>{ let s=a.slice(); while(s.length>1){ s.sort((u,v)=>v-u); const d=s[0]-s[1]; s=s.slice(2); s.push(d); } return s[0]; };
const SD_r41comp6=a=>{ let s=a.slice(); while(s.length>1){ s.sort((u,v)=>u-v); const d=s[1]-s[0]; s=s.slice(2); s.push(d); } return s[0]; };
const LF_r41comp6=a=>{ let A=0,B=0; a.slice().sort((u,v)=>v-u).forEach(v=>{ if(A<=B) A+=v; else B+=v; }); return Math.abs(A-B); };
/* pile-split: the totals table has about n × S/2 cells */
nl('41·comp6.cells',{cite:'the pile-split technique',mk:()=>({n:pick([3,4,5,6])}),
  say:(p,x,nm)=>'the exact table for splitting '+p.n+' numbers into two piles lists the totals some of them can make, up to half their sum, one row a number; the numbers add to '+nm+': give about how many cells it has, n × S/2',
  f:(x,p)=>{ const S=wh(x); return S!==null&&S>=2&&S%2===0&&p.n*S/2<=999?Q(p.n*S/2):null; },
  w:(x,p)=>{ const S=wh(x); return W_r41comp6(Q(p.n*S/2),[['the table is run to the whole sum',p.n*S],['one row is taken for all the numbers',S/2],['the rows are added to the columns',p.n+S/2],['the sum is halved twice',S%4===0?p.n*S/4:null]]); },
  ln:(x,p,r)=>p.n+' × '+qs(x)+' ÷ 2 = '+r});
/* pile-split: differencing replaces the two largest by their difference until one number, the gap, is left */
nl('41·comp6.diff',{cite:'the pile-split technique',mk:()=>({L:pick([[7,6,5,4],[6,5,4],[5,4,3],[9,7,4],[6,4,3,2]])}),
  say:(p,x,nm)=>'the numbers '+nm+', '+p.L.join(', ')+' are split into two piles by differencing: the two largest are replaced by their difference until one number is left; give that gap',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>99) return null; const g=KK_r41comp6([n,...p.L]); return g>=1?Q(g):null; },
  w:(x,p)=>{ const n=wh(x), a=[n,...p.L], s=a.reduce((u,v)=>u+v,0); return W_r41comp6(Q(KK_r41comp6(a)),[['largest first is used instead',LF_r41comp6(a)],['the sum is given, not a gap',s],['the largest is set against all the rest',Math.abs(2*Math.max(...a)-s)],['the two smallest are paired first',SD_r41comp6(a)]]); },
  ln:(x,p,r)=>{ let s=[wh(x),...p.L], o=[]; while(s.length>1){ s.sort((u,v)=>v-u); o.push(s.join(', ')); s=[...s.slice(2),s[0]-s[1]]; } return o.join(' → ')+' → '+r; }});
/* number-size: adding k bits to every number makes each 2ᵏ times larger */
nl('41·comp6.bits',{cite:'the number-size technique',mk:()=>({}),
  say:(p,x,nm)=>'every number of a list is written with '+nm+' more bits than before, the input growing only by those bits a number; give how many times larger each number can now be',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W_r41comp6(Q(Math.pow(2,k)),[['each bit is taken to double once, and the doublings added',2*k],['the bits are squared',k*k],['one bit is taken for the sign',Math.pow(2,k-1)],['the bits are taken as the size',k]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* number-size: n numbers below M give a totals table of about n × nM/2 cells */
nl('41·comp6.table',{cite:'the number-size technique',mk:()=>({n:pick([2,3,4])}),
  say:(p,x,nm)=>p.n+' numbers each below '+nm+' are split into two equal piles by the totals table, run to half the largest possible sum; give about how many cells it has, n × nM/2',
  f:(x,p)=>{ const M=wh(x); return M!==null&&M>=2&&(p.n*M)%2===0&&p.n*p.n*M/2<=999?Q(p.n*p.n*M/2):null; },
  w:(x,p)=>{ const M=wh(x); return W_r41comp6(Q(p.n*p.n*M/2),[['the bits of M are counted instead of M',p.n*Math.ceil(Math.log2(M))],['the sum is taken to be M',p.n*M/2],['the whole possible sum is used',p.n*p.n*M],['one row is taken for all the numbers',p.n*M/2+p.n]]); },
  ln:(x,p,r)=>p.n+' × '+p.n+' × '+qs(x)+' ÷ 2 = '+r});
/* side-condition: k − 2 new dots hung on every dot */
nl('41·comp6.hang',{cite:'the side-condition technique',mk:()=>({k:pick([3,4,5])}),
  say:(p,x,nm)=>'to carry a cap of '+p.k+' links a dot back to a cap of two, '+(p.k-2)+' new '+(p.k===3?'dot is':'dots are')+' hung on every dot of a map of '+nm+' dots; give how many dots the new map has',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*(p.k-1)<=999?Q(n*(p.k-1)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r41comp6(Q(n*(p.k-1)),[['the old dots are forgotten',n*(p.k-2)],['the new dots are hung once, not on every dot',n+p.k-2],['k new dots are hung on each',n*(p.k+1)],['k − 2 is taken as k',n*p.k]]); },
  ln:(x,p,r)=>qs(x)+' + '+qs(x)+' × '+(p.k-2)+' = '+r});
/* grid-fold: walks of n steps on the square grid that never come back to a crossing */
nl('41·comp6.walks',{cite:'the grid-fold technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain is laid on a square grid as a walk of '+nm+' steps that never comes back to a crossing; give how many such walks there are from a fixed first bead',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=6?Q([0,4,12,36,100,284,780][n]):null; },
  w:x=>{ const n=wh(x); return W_r41comp6(Q([0,4,12,36,100,284,780][n]),[['only stepping straight back is ruled out',4*Math.pow(3,n-1)],['every step is taken to have four ways',Math.pow(4,n)],['each walk’s turned and mirrored copies are taken out',[0,4,12,36,100,284,780][n]%8===0?[0,4,12,36,100,284,780][n]/8:null],['three ways a step are taken from the start',Math.pow(3,n)],['four ways are taken once and then added',4*n]]); },
  ln:(x,p,r)=>'4, 12, 36, 100, 284, 780: at '+qs(x)+' steps '+r});
/* grid-fold: score at most twice the smaller parity count of H beads, plus two */
nl('41·comp6.bound',{cite:'the grid-fold technique',mk:()=>({o:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a chain folded on the square grid has '+p.o+' water-shunning beads at odd places and '+nm+' at even places; give the most its fold can score by the chessboard bound',
  f:(x,p)=>{ const e=wh(x); return e!==null&&e>=1&&e<=400?Q(2*Math.min(e,p.o)+2):null; },
  w:(x,p)=>{ const e=wh(x); return W_r41comp6(Q(2*Math.min(e,p.o)+2),[['the larger count is used',2*Math.max(e,p.o)+2],['the two for the ends is left off',2*Math.min(e,p.o)],['every H bead is taken to touch one other',e+p.o],['each bead is given one free crossing, not two',Math.min(e,p.o)+2]]); },
  ln:(x,p,r)=>'2 × min('+p.o+', '+qs(x)+') + 2 = '+r});
/* six-test: the rule “an odd number of n letters are yes” has 2ⁿ⁻¹ true rows */
nl('41·comp6.odd',{cite:'the six-test technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule says an odd number of its '+nm+' yes-or-no letters are yes; give how many rows of its table make it true',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=10?Q(Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x); return W_r41comp6(Q(Math.pow(2,n-1)),[['only the rows with exactly one yes are counted',n],['every row is counted',Math.pow(2,n)],['every row but the all-no row is counted',Math.pow(2,n)-1],['the rows with an even number of yeses are counted too',Math.pow(2,n)]]); },
  ln:(x,p,r)=>'half of the 2^'+qs(x)+' rows: 2^('+qs(x)+' − 1) = '+r});
/* count-not-find: an all-1 grid of n helpers and n jobs has n! perfect pairings, its permanent */
nl('41·comp6.perm',{cite:'the count-not-find technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid of '+nm+' helpers and as many jobs has a 1 in every place: each helper can do every job; give its permanent, the number of perfect pairings',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W_r41comp6(Q(f),[['the grid’s entries are counted',n*n],['each helper is taken to have two choices',Math.pow(2,n)],['the determinant is taken, signs and all',null],['the last helper is given a choice too',f*n],['the diagonal alone is counted',1]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
sd('41·comp6.counts','41·comp6','counts of numbers, steps and beads',()=>pick([pick([2,3,4,5,6]),pick([8,10,12,20,30,40,60,90])]));
//@st
const B_r41comp6=BigInt, PR_r41comp6=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r41comp6={grams:[-6,3]};
const OK_r41comp6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r41comp6){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r41comp6[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r41comp6[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r41comp6(Math.round(v.p)), d=B_r41comp6(v.q); if(k>=0) n*=B_r41comp6(10)**B_r41comp6(k); else d*=B_r41comp6(10)**B_r41comp6(-k); if(n%d!==B_r41comp6(0)) continue; const t=n/d; if(t>=B_r41comp6(10)&&t<B_r41comp6(10000)) return true; } return false; };
const V_r41comp6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r41comp6(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pile-split and number-size: a total weight shared out equally over k plates or piles */
T('41·comp6.share','41·comp6','grams','grams','the pile-split technique',
  q=>{ const k=pk([2,3,4,5,6].filter(k=>{ const v=qd(q.v,Q(k)); return nice(v)&&OK_r41comp6(v,'grams'); })); return k?{k}:null; },
  p=>'that is the total weight of a set of cakes shared out over '+p.k+' plates so that every plate weighs the same, as in a perfect split: find what each plate holds, in grams',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r41comp6(qd(x,Q(p.k)),'grams',[[qm(x,Q(p.k)),'the total is multiplied by the plates'],[qd(x,Q(3*p.k)),'the cakes, three a plate, are counted in place of the plates'],[qd(x,Q(p.k+1)),'one plate too many is counted'],[p.k>2?qd(x,Q(p.k-1)):qd(x,Q(4)),p.k>2?'one plate too few is counted':'the total is halved twice'],[qd(x,Q(2)),'the total is halved as for two piles']]));
//@src
S('41·comp6.s_cakes','41·comp6','grams','a tray of cakes to share',()=>{ const n=pk([240,270,360,450,540,600,720,900]), w=pk(WHO); return {v:Q(n),story:w+' weighs a tray of cakes to share out at '+AT()+': '+n+' grams in all.'}; });
