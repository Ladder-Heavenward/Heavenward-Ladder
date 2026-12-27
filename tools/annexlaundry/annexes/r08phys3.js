/* 8·phys3 How Do You Put Things in Order When Nothing Is Labelled? (physics: earth and weather, rung 8). Techniques: order-of-layers,
   matching, newest-content, arrow-chart, fewest-animals, overlap, molecule-ratio, straight-rule. Numbers only from the page: bone
   counts 3, 5, 4, 2 and one skull (floor 5); beetle stretches 10 to 18, 13 to 22, 8 to 15 °C (overlap 13 to 15); a dig chart with arrows
   that longer paths repeat stripped; ratios 6 : 2 and 1 : 4; pipe holes 3 of 5, 6 of 6, 3 of 7 sixty-fourths (mean 6).
   No stations: the page's amounts with units (years, °C, sixty-fourths of an inch) are taken as greatest, least or mean, not turned
   from one unit into another; the pipe rule year = 1931.85 − 38.26 x gives years past what a small rational can hold. So number links.
   No link: order-of-layers and matching give orders of named layers and kinds, not numbers; newest-content takes the latest year,
   and years such as 1887 are past what a number link may carry. */
//@nl
const W3_r08phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fewest-animals: the largest count of one bone from one side */
nl('8·phys3.bones',{cite:'the fewest-animals technique',mk:()=>({a:rint(1,6),b:rint(1,6),c:rint(1,6)}),
  say:(p,x,nm)=>'one layer of a dig holds '+nm+' right lower ends of the upper foreleg bone and '+p.a+' left, and '+p.b+' left lower '+(p.b===1?'end':'ends')+' of the thigh bone and '+p.c+' right; give the fewest animals that can have left them',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=30?Q(Math.max(n,p.a,p.b,p.c)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08phys3(Q(Math.max(n,p.a,p.b,p.c)),[['every end is counted as an animal',n+p.a+p.b+p.c],['the left and right ends of one bone are added',Math.max(n+p.a,p.b+p.c)],['the smallest count is taken',Math.min(n,p.a,p.b,p.c)],['the thigh bone is left out',Math.max(n,p.a)],['the two bones are added side by side',Math.max(n+p.c,p.a+p.b)]]); },
  ln:(x,p,r)=>'the greatest of '+qs(x)+', '+p.a+', '+p.b+' and '+p.c+' = '+r});
/* overlap: two stretches of warmest-month temperature; the overlap runs from the greatest low to the least high */
nl('8·phys3.overlap',{cite:'the overlap technique',mk:()=>({l:pick([8,10,12,13]),h1:pick([15,16,18]),h2:pick([20,22,24])}),
  say:(p,x,nm)=>'two kinds of beetle in one layer of peat live today only where the warmest month’s mean is from '+nm+' to '+p.h1+' °C, and from '+p.l+' to '+p.h2+' °C; give how many degrees wide the overlap of the two stretches is',
  f:(x,p)=>{ const n=wh(x); if(!n||n>=p.h1) return null; const lo=Math.max(n,p.l), hi=Math.min(p.h1,p.h2); return hi>lo?Q(hi-lo):null; },
  w:(x,p)=>{ const n=wh(x), lo=Math.max(n,p.l), hi=Math.min(p.h1,p.h2); return W3_r08phys3(Q(hi-lo),[['the stretch covering both is taken, from the least low to the greatest high',Math.max(p.h1,p.h2)-Math.min(n,p.l)],['the least low is used',hi-Math.min(n,p.l)],['the first stretch alone is taken',p.h1-n],['the second stretch alone is taken',p.h2-p.l],['the greatest high is used',Math.max(p.h1,p.h2)-lo]]); },
  ln:(x,p,r)=>{ const n=wh(x), lo=Math.max(n,p.l), hi=Math.min(p.h1,p.h2); return 'from the greater low, '+lo+', to the lesser high, '+hi+': '+hi+' − '+lo+' = '+r; }});
/* arrow-chart: a single stack of n layers with every arrow written; stripping keeps the n − 1 one-step arrows */
nl('8·phys3.strip',{cite:'the arrow-chart technique',mk:()=>({}),
  say:(p,x,nm)=>'a dig finds '+nm+' layers lying one on another in a single stack, and an arrow is written from each layer to every layer below it; give how many arrows the stripping removes, those whose end a longer path reaches',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q((n-1)*(n-2)/2):null; },
  w:x=>{ const n=wh(x); return W3_r08phys3(Q((n-1)*(n-2)/2),[['all the arrows written are counted',n*(n-1)/2],['the arrows left are counted, not those stripped',n-1],['the pairs are not halved',(n-1)*(n-2)],['each layer is taken to lose one arrow',n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'written: '+n+' · '+(n-1)+' ÷ 2 = '+(n*(n-1)/2)+'; left: '+(n-1)+'; stripped: '+(n*(n-1)/2)+' − '+(n-1)+' = '+r; }});
/* molecule-ratio: four-ring to five-ring */
nl('8·phys3.ratio',{cite:'the molecule-ratio technique',mk:()=>({k:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'a dark mud rock holds '+nm+' parts of four-ring molecules, made by cells with a nucleus, to '+p.k+' parts of five-ring ones, made by bacteria; give the ratio of four-ring to five-ring',
  f:(x,p)=>qpos(x)&&x.p<=200?qd(x,Q(p.k)):null,
  w:(x,p)=>W3_r08phys3(qd(x,Q(p.k)),[['the ratio is turned over, five-ring to four-ring',qd(Q(p.k),x)],['the two amounts are multiplied',qm(x,Q(p.k))],['the five-ring parts are taken from the four-ring',qa(x,Q(-p.k))],['the five-ring parts are added',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' : '+p.k+' = '+r});
/* straight-rule: the mean hole of a batch of pipe stems, each stem counted once */
nl('8·phys3.stems',{cite:'the straight-rule technique',mk:()=>({a:pick([2,3,4,6]),b:pick([1,2,3])}),
  say:(p,x,nm)=>'a batch of clay pipe stems has '+nm+' holes of 5 sixty-fourths of an inch, '+p.a+' of 6 and '+p.b+' of 7; give the mean hole, in sixty-fourths of an inch, the size a straight rule turns into a year',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>20) return null; const v=Q(5*n+6*p.a+7*p.b,n+p.a+p.b); return v.q<=12?v:null; },
  w:(x,p)=>{ const n=wh(x), t=5*n+6*p.a+7*p.b; return W3_r08phys3(Q(t,n+p.a+p.b),[['the three sizes are averaged, not the stems',6],['the total is divided by the three sizes, not the stems',Q(t,3)],['the stems are counted, not their holes',Q(n+p.a+p.b,3)],['the total is not divided',t]]); },
  ln:(x,p,r)=>'(5 · '+qs(x)+' + 6 · '+p.a+' + 7 · '+p.b+') ÷ '+(wh(x)+p.a+p.b)+' = '+r});
sd('8·phys3.counts','8·phys3','counts of bone ends, layers and stems',()=>pick([3,4,5,6,7,8,9,10,12]));
