/* 39·comp9 Which Job Comes Next? (data structures). Techniques: carry-join, right-edge, lazy-join, wide-and-two-ends, bucket,
   half-key, next-event, promise-repair. Numbers only from the page: 13 + 11 jobs join in four carries; reach r ≤ log₂ (n + 1);
   a top with k children holds at least the (k + 2)th rabbit number; height log₂ n / log₂ d; a value goes to the line of the highest
   binary place where it differs from the last taken (8: 9 to line 1, 13 to line 3, 20 to line 5); about log₂ b steps for b-bit keys;
   one counter, 3 minutes a customer; runners meet at gap ÷ (v₁ − v₂) (10 m at 6 and 4 m/s: 5 s).
   The one real amount is the runners' gap and speeds, so promise-repair gets a station (metres to seconds) and a source;
   the rest are number links. All techniques linked. */
//@nl
const W_r39comp9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PC_r39comp9=n=>n.toString(2).split('1').length-1, BL_r39comp9=n=>n.toString(2).length;
/* carry-join: joining two heaps is adding their numerals, one join for each carry */
nl('39·comp9.carries',{cite:'the carry-join technique',mk:()=>({b:pick([3,5,6,7,11,12,13])}),
  say:(p,x,nm)=>'a heap of '+nm+' jobs, kept as trees of power-of-two sizes, at most one of each, is joined with such a heap of '+p.b+' jobs; give how many joins of two trees the adding makes, one for each carry',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>9999) return null; const j=PC_r39comp9(a)+PC_r39comp9(p.b)-PC_r39comp9(a+p.b); return j>0?Q(j):null; },
  w:(x,p)=>{ const a=wh(x), j=PC_r39comp9(a)+PC_r39comp9(p.b)-PC_r39comp9(a+p.b); return W_r39comp9(Q(j),[['the trees left after the adding are counted',PC_r39comp9(a+p.b)],['every tree of both heaps is taken to be joined',PC_r39comp9(a)+PC_r39comp9(p.b)],['every place of the sum is taken as a join',BL_r39comp9(a+p.b)]]); },
  ln:(x,p,r)=>{ const a=wh(x); return a.toString(2)+' + '+p.b.toString(2)+' = '+(a+p.b).toString(2)+': '+PC_r39comp9(a)+' + '+PC_r39comp9(p.b)+' trees become '+PC_r39comp9(a+p.b)+', so joins = '+r; }});
/* right-edge: the right edge has r places with 2ʳ − 1 ≤ n */
nl('39·comp9.edge',{cite:'the right-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'a heap tree of '+nm+' items keeps, at every place, the side of smaller reach on the right; give the most places its right edge can have, the largest r with 2ʳ − 1 not past the count',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=99999?Q(BL_r39comp9(n+1)-1):null; },
  w:x=>{ const n=wh(x), r=BL_r39comp9(n+1)-1; return W_r39comp9(Q(r),[['log₂ of the count is rounded up',Math.ceil(Math.log2(n+1)-1e-9)],['the gap below is counted as a place',r+1],['both edges are counted',2*r],['the items are halved, as if the edge took half',Q(n,2)]]); },
  ln:(x,p,r)=>'2^'+r+' − 1 = '+(Math.pow(2,+r)-1)+' ≤ '+qs(x)+' < 2^'+(+r+1)+' − 1, so r = '+r});
/* lazy-join: a top with k children holds at least the (k + 2)th rabbit number */
nl('39·comp9.bushy',{cite:'the lazy-join technique',mk:()=>({}),
  say:(p,x,nm)=>'a top in a lazy-join heap has '+nm+' children, and every place has lost at most one child of its own; give the fewest items its tree can hold, the rabbit number two places on, counting 1, 1, 2, 3, 5 from the first',
  f:x=>{ const k=wh(x); if(!k||k<2||k>14) return null; const F=[0,1,1]; for(let i=3;i<=k+3;i++) F.push(F[i-1]+F[i-2]); return Q(F[k+2]); },
  w:x=>{ const k=wh(x), F=[0,1,1]; for(let i=3;i<=k+3;i++) F.push(F[i-1]+F[i-2]); return W_r39comp9(Q(F[k+2]),[['the rabbit number one place on is taken',F[k+1]],['every child is taken to hold a full tree, as if none were cut',Math.pow(2,k)],['the rabbit number three places on is taken',F[k+3]],['each child is taken as one item, with the top',k+1]]); },
  ln:(x,p,r)=>'size ≥ F('+qs(x)+' + 2) = '+r});
/* wide-and-two-ends: a heap with d children a cell is log₂ n / log₂ d tall */
nl('39·comp9.tall',{cite:'the wide-and-two-ends technique',mk:()=>({b:pick([2,3,4])}),
  say:(p,x,nm)=>'a heap laid in a list gives each cell '+Math.pow(2,p.b)+' children and holds '+nm+' items; give about its height, log₂ of the count over log₂ '+Math.pow(2,p.b),
  f:(x,p)=>{ const n=wh(x); if(!n||n<4||n>65536||(n&(n-1))!==0) return null; return Q(Math.round(Math.log2(n)),p.b); },
  w:(x,p)=>{ const n=wh(x), k=Math.round(Math.log2(n)), d=Math.pow(2,p.b); return W_r39comp9(Q(k,p.b),[['two children a cell are assumed',k],['the two logs are multiplied',k*p.b],['the count is divided by the children',Q(n,d)],['log₂ of the count is divided by the children, not by their log',Q(k,d)]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' ÷ log₂ '+Math.pow(2,p.b)+' = '+Math.round(Math.log2(wh(x)))+' ÷ '+p.b+' = '+r});
/* bucket: a value goes to the line of the highest binary place where it differs from the last value taken */
nl('39·comp9.line',{cite:'the bucket technique',mk:()=>({L:pick([8,16,24,40,64,100])}),
  say:(p,x,nm)=>'the last value taken from the lines is '+p.L+', and a waiting value of '+nm+' is placed by the highest binary place where it differs from '+p.L+'; give its line, the ones place being line 1',
  f:(x,p)=>{ const v=wh(x); return v&&v>p.L&&v<=999?Q(BL_r39comp9(v^p.L)):null; },
  w:(x,p)=>{ const v=wh(x), r=BL_r39comp9(v^p.L); return W_r39comp9(Q(r),[['the value’s own highest place is read',BL_r39comp9(v)],['the difference of the values is placed, not the places where they differ',BL_r39comp9(v-p.L)],['the places where they differ are counted',PC_r39comp9(v^p.L)],['the lines are counted from 0',r-1]]); },
  ln:(x,p,r)=>{ const v=wh(x); return v.toString(2)+' against '+p.L.toString(2)+': highest differing place is line '+r; }});
/* half-key: one question to a store of half the bits, about log₂ b steps */
nl('39·comp9.halves',{cite:'the half-key technique',mk:()=>({}),
  say:(p,x,nm)=>'keys of '+nm+' bits are split into top and bottom halves, each half kept the same way, down to one bit; give about how many steps finding the next key takes, one question for each halving',
  f:x=>{ const b=wh(x); if(!b||b<4||b>4096||(b&(b-1))!==0) return null; return Q(Math.round(Math.log2(b))); },
  w:x=>{ const b=wh(x), k=Math.round(Math.log2(b)); return W_r39comp9(Q(k),[['the bits are halved once and the half counted',b/2],['one step a bit',b],['the last one-bit store is counted as a further step',k+1]]); },
  ln:(x,p,r)=>qs(x)+' → … → 1 by halving: log₂ '+qs(x)+' = '+r});
/* next-event: customers all there at the start, one counter, s minutes each */
nl('39·comp9.wait',{cite:'the next-event technique',mk:()=>({s:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'customers are all waiting when one counter opens, served in turn, '+p.s+' minutes each, and the clock jumps from each finish to the next; give the minutes the customer at place '+nm+' in the line waits',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=100?Q((n-1)*p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp9(Q((n-1)*p.s),[['the customer’s own service is counted as waiting',n*p.s],['one customer too few is counted ahead',(n-2)*p.s],['one minute a customer is counted',n-1]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) · '+p.s+' = '+r});
sd('39·comp9.counts','39·comp9','counts of jobs, children, bits and places',()=>pick([pick([2,3,4,5,6,7,8,9,10,12,13]),pick([16,32,64,256,1024]),pick([9,13,20,30,50,70,101])]));
//@st
const OK_r39comp9=v=>{ if(!v||!(v.p>0)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)/10-f)<1e-7; };
const EQ_r39comp9=(a,b)=>a.p*b.q===b.p*a.q;
const V_r39comp9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r39comp9(v)||EQ_r39comp9(v,r)||o.some(z=>EQ_r39comp9(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* promise-repair: a gap in metres closed at the difference of the speeds, in seconds */
T('39·comp9.meet','39·comp9','metres','seconds','the promise-repair technique',
  q=>{ const c=pk([[6,4],[4,3],[6,3],[5,3],[8,5],[10,6],[9,8],[7,5]].filter(([a,b])=>{ const y=qd(q.v,Q(a-b)); return nice(y)&&OK_r39comp9(y)&&qf(y)<=3600; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the gap between two runners on a straight track, the one behind running at '+p.a+' metres a second and the one ahead at '+p.b+'; the promise that the one ahead stays ahead fails when the gap is closed, the gap over the difference of the speeds: find when, in seconds',
  (p,x)=>qd(x,Q(p.a-p.b)),
  (p,x)=>V_r39comp9(qd(x,Q(p.a-p.b)),[[qd(x,Q(p.a)),'the speed of the one behind is used alone'],[qd(x,Q(p.a+p.b)),'the speeds are added, as if they ran toward each other'],[qm(x,Q(p.a-p.b)),'the gap is multiplied by the difference'],[qd(x,Q(p.b)),'the speed of the one ahead is used alone']]));
//@src
S('39·comp9.s_track','39·comp9','metres','a gap on a straight track',()=>{ const n=pk([10,12,20,24,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' films a race on a straight track at '+AT()+': one runner is '+n+' metres behind another.'}; });
