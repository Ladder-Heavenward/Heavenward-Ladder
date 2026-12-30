/* 31·comp8 How Does a Machine Match One Photo to Another? (computing, rung 31). Techniques: slide-match, corner, direction-count,
   best-box, word-count, window-motion, most-agree, nearest-pairs, three-light.
   Numbers only from the page: the change grid of g = (1, 1) at four dots has middle sum 8; the corner score det − k(middle sum)², k near
   0.05 (taken as 1/20); counts (3, 4) scaled to size 1 are (0.6, 0.8); overlap 24 over joint 40 dots is 0.6, against one half; a word
   weighed by the log of all photos over photos holding it (ten thousand photos, logs in tens); gx·u + gt = 0 across an upright edge;
   a slide by the average of the gaps (3 − 1 − 1)/3; a pair all good with chance 4/6 · 3/5; a stripe’s distance z = bf/d,
   0.2 × 500/50 = 2 m. Other counts, gaps and stretches are made-up cases.
   Station: the stripe (metres of gap between projector and camera to metres of distance). No link: the slide-match cosine needs roots
   of sums of squares, exact only in made-for-purpose lists; the three-light paleness is a root of a sum of squares. */
//@nl
const W_r31comp8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r31comp8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* corner: with the same change g = (a, b) at n dots, the change grid's large stretch is its middle sum n(a² + b²) */
nl('31·comp8.grid',{cite:'the corner technique',mk:()=>pick([{a:2,b:0},{a:1,b:1},{a:1,b:2},{a:2,b:2},{a:3,b:1}]),
  say:(p,x,nm)=>'a window of '+nm+' dots has the change of grey ('+p.a+', '+p.b+') at every dot, a straight edge; give the large stretch of its change grid, the other being 0',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=100?G_r31comp8(Q(n*(p.a*p.a+p.b*p.b))):null; },
  w:(x,p)=>{ const n=wh(x); return W_r31comp8(Q(n*(p.a*p.a+p.b*p.b)),[['one diagonal entry is read as the stretch',n*Math.max(p.a*p.a,p.b*p.b)],['the changes are added before squaring',n*(p.a+p.b)*(p.a+p.b)],['the dots are not counted',p.a*p.a+p.b*p.b],['the changes are not squared',n*(p.a+p.b)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+p.a+'² + '+p.b+'²) = '+r});
/* corner: score det − k(middle sum)² with k = 1/20, from the two stretches */
nl('31·comp8.score',{cite:'the corner technique',mk:()=>({s:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>'a change grid has stretches '+nm+' and '+p.s+'; give its corner score, the determinant less 1/20 of the middle sum squared',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>40) return null; const r=qa(Q(a*p.s),qn(Q((a+p.s)*(a+p.s),20))); return r.p>0?G_r31comp8(r):null; },
  w:(x,p)=>{ const a=wh(x), t=a+p.s, r=qa(Q(a*p.s),qn(Q(t*t,20))); return W_r31comp8(r,[['the middle sum is not squared',qa(Q(a*p.s),qn(Q(t,20)))],['only the determinant is given',a*p.s],['the stretches are added for the determinant',qa(Q(t),qn(Q(t*t,20)))]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.s+' − (1/20)('+qs(x)+' + '+p.s+')² = '+r});
/* direction-count: right and up counts in the ratio 3 to 4, scaled to size 1, give the right entry 3/5 */
nl('31·comp8.unit',{cite:'the direction-count technique',mk:()=>pick([{r:3,u:4},{r:4,u:3}]),
  say:(p,x,nm)=>'a patch’s edge directions count '+nm+' to the right and '+p.u+'/'+p.r+' of that upward, none left or down; give the right entry once the list is scaled to size 1',
  f:(x,p)=>x.p>0&&x.p<=600?Q(p.r,5):null,
  w:(x,p)=>W_r31comp8(Q(p.r,5),[['the counts are scaled to add to 1, not to size 1',Q(p.r,p.r+p.u)],['the right count is set against the up count',Q(p.r,p.u)],['the right count is divided by 5 without scaling',qd(x,Q(5))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √('+qs(x)+'² + ('+p.u+'/'+p.r+' × '+qs(x)+')²) = '+r});
/* best-box: overlap of two boxes, shared area over joint area */
nl('31·comp8.iou',{cite:'the best-box technique',mk:()=>({s:pick([2,3,4,6,8,12,24])}),
  say:(p,x,nm)=>'two boxes of '+nm+' dots each share '+p.s+' dots; give their overlap, shared area over joint area',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&n<=400?G_r31comp8(Q(p.s,2*n-p.s)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r31comp8(Q(p.s,2*n-p.s),[['the shared area is set against one box',Q(p.s,n)],['the shared dots are counted twice in the joint area',Q(p.s,2*n)],['the joint area is set over the shared one',Q(2*n-p.s,p.s)]]); },
  ln:(x,p,r)=>p.s+' ÷ (2 × '+qs(x)+' − '+p.s+') = '+r});
/* word-count: a patch word in n of ten thousand photos is weighed by log of ten thousand over n, logs in tens */
nl('31·comp8.idf',{cite:'the word-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a patch word turns up in '+nm+' of ten thousand stored photos; give its weight, the log in tens of all photos over the photos holding it',
  f:x=>{ const n=wh(x); return n===1?Q(4):n===10?Q(3):n===100?Q(2):n===1000?Q(1):null; },
  w:x=>{ const n=wh(x), k=Math.round(Math.log10(n)); return W_r31comp8(Q(4-k),[['the log of the photos holding it is taken',k],['every word is weighed the same, by the log of all photos',4],['the ratio is not logged',10000/n],['the log is taken of the photos without the word',null]]); },
  ln:(x,p,r)=>'log (10000 ÷ '+qs(x)+') = '+r});
/* window-motion: across an upright edge gx·u + gt = 0, so u = −gt/gx */
nl('31·comp8.motion',{cite:'the window-motion technique',mk:()=>({g:pick([1,2,3,4])}),
  say:(p,x,nm)=>'at an upright edge the grey rises '+p.g+' a dot to the right, and from one frame to the next the grey at a dot falls by '+nm+'; give how many dots the edge moved to the right',
  f:(x,p)=>x.p>0&&x.p<=200?G_r31comp8(qd(x,Q(p.g))):null,
  w:(x,p)=>W_r31comp8(qd(x,Q(p.g)),[['the change in time is multiplied by the slope of grey',qm(x,Q(p.g))],['the ratio is turned upside down',qd(Q(p.g),x)],['the change in time is taken as the motion',x]]),
  ln:(x,p,r)=>'u = '+qs(x)+' ÷ '+p.g+' = '+r});
/* nearest-pairs: for a slide only, the best move for the pairs is the average of their gaps */
nl('31·comp8.slide',{cite:'the nearest-pairs technique',mk:()=>pick([{a:1,b:1},{a:3,b:2},{a:2,b:4},{a:1,b:4},{a:3,b:3}]),
  say:(p,x,nm)=>'three points along a wall are paired with their nearest in the other scan, the gaps being '+nm+', '+p.a+' and '+p.b+'; give the best slide for those pairs',
  f:(x,p)=>x.p>0&&x.p<=300?G_r31comp8(qd(qa(x,Q(p.a+p.b)),Q(3))):null,
  w:(x,p)=>W_r31comp8(qd(qa(x,Q(p.a+p.b)),Q(3)),[['the gaps are added and not averaged',qa(x,Q(p.a+p.b))],['the sum is halved',qd(qa(x,Q(p.a+p.b)),Q(2))],['the largest gap is taken',qlt(x,Q(Math.max(p.a,p.b)))?Q(Math.max(p.a,p.b)):x]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.a+' + '+p.b+') ÷ 3 = '+r});
/* most-agree: a sample of two is all good with chance g/n × (g − 1)/(n − 1) */
nl('31·comp8.good',{cite:'the most-agree technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'of '+nm+' matches, '+p.b+(p.b===1?' is':' are')+' wild; give the chance that a random pair of them, two different matches, is all good',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b+1&&n<=40?G_r31comp8(Q((n-p.b)*(n-p.b-1),n*(n-1))):null; },
  w:(x,p)=>{ const n=wh(x), g=n-p.b; return W_r31comp8(Q(g*(g-1),n*(n-1)),[['the second draw is taken from all the matches again',Q(g*g,n*n)],['only one draw is counted',Q(g,n)],['the wild share is given',Q(p.b,n)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return (n-p.b)+'/'+n+' × '+(n-p.b-1)+'/'+(n-1)+' = '+r; }});
sd('31·comp8.counts','31·comp8','counts of dots, matches and gaps',()=>pick([pick([4,5,6,8,10,12]),pick([10,16,20,32,40]),pick([1,10,100,1000]),pick([2,3,4,6])]));
//@st
const ok_r31comp8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r31comp8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r31comp8(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* three-light / stripe: metres of gap between projector and camera to metres of distance, z = bf/d */
const ST_r31comp8=[{f:500,d:50},{f:500,d:100},{f:600,d:40},{f:800,d:100},{f:400,d:100},{f:600,d:200}];
const WS_r31comp8=(x,c)=>V_r31comp8(qm(x,Q(c.f,c.d)),[[qm(x,Q(c.d,c.f)),'the stripe’s place and the lens distance are swapped'],[qm(x,Q(c.f)),'the stripe’s place across the photo is left out'],[qd(x,Q(c.d)),'the lens distance is left out'],[qm(x,Q(c.f,2*c.d)),'the gap is halved, as if the projector sat on the camera’s centre line']]);
T('31·comp8.stripe','31·comp8','metres','metres','the stripe technique',
  q=>{ const c=pk(ST_r31comp8.filter(c=>{ const v=qm(q.v,Q(c.f,c.d)); return ok_r31comp8(v)&&nice(v)&&qf(v)>=0.2&&qf(v)<=60&&WS_r31comp8(q.v,c).length===3; })); return c?{c:{f:c.f,d:c.d}}:null; },
  p=>'that is the gap between a stripe projector and the camera beside it; the camera’s lens sits '+p.c.f+' dots from its image, and a point on the stripe shows '+p.c.d+' dots across from where a very far point would: by similar triangles, find the point’s distance in metres',
  (p,x)=>qm(x,Q(p.c.f,p.c.d)),
  (p,x)=>WS_r31comp8(x,p.c));
//@src
S('31·comp8.s_gap','31·comp8','metres','a stripe scanner',()=>{ const n=pk([[1,10,'0.1'],[1,5,'0.2'],[1,4,'0.25'],[3,10,'0.3'],[2,5,'0.4'],[1,2,'0.5']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' sets up a stripe scanner at '+AT()+': its projector sits '+n[2]+' m beside the camera.'}; });
