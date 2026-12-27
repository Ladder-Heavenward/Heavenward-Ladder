/* 4·eng How Are Loops and Knots Counted Into Cloth? (textiles, rung 4: whole numbers only). Techniques: knot-pair, fineness,
   loop-yarn, wrap, bead-grid, side-bead, repeat, lock, seam-thread. Numbers only from the page: a knot round a pair of warps
   (240 warps, 120 knots; 60 round two pairs); 40 knots across and 40 rows up in ten centimetres, fineness 1600 (80 by 80, 6400);
   a square ten centimetres on a side; about 8000 knots a day; loops 8 mm high, 4 mm apart, 25 rows of 25, a loop costs 2 · 8 + 4;
   forward four, back two; a brick-stitch point on 10 beads holds 55; a mat 3 by 2 holds 17 beads; a rope 6 round; a seam 600 mm,
   stitches 3 mm, cloth 2 mm, 2000 mm of thread. Other knot counts, day rates, loop spacings and stitch sizes are made-up cases.
   No link: the lock technique says which seam runs out, a yes or no about how loops hold, not an amount. */
//@nl
const W_r04eng=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* knot-pair: a knot round one pair of warps, or round two pairs at once */
nl('4·eng.pairs',{cite:'the knot-pair technique',mk:()=>({k:pick([2,2,4])}),
  say:(p,x,nm)=>'a row of a knotted rug has '+nm+' warps, and every knot is tied round '+(p.k===2?'one pair of warps':'two pairs at once, the four-warp knot')+'; give the knots in the row',
  f:(x,p)=>{ const n=wh(x); return n&&n>=8&&n<=480&&n%4===0?Q(n/p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04eng(Q(n/p.k),[['one knot is counted for each warp',n],[p.k===2?'each knot is taken round two pairs, as the four-warp knot is':'each knot is taken round one pair only',p.k===2?n/4:n/2],['the warps are doubled, not halved',2*n]]); },
  ln:(x,p,r)=>'knots = warps ÷ '+p.k+' = '+qs(x)+' ÷ '+p.k+' = '+r});
/* fineness: knots across times rows up in a square ten centimetres on a side */
nl('4·eng.fineness',{cite:'the fineness technique',mk:()=>({b:pick([10,20,30,40])}),
  say:(p,x,nm)=>'a pile rug is tied '+nm+' knots across every ten centimetres and '+p.b+' rows up every ten centimetres; give its fineness, the knots in a square ten centimetres on a side',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n!==p.b&&n*p.b<=999?Q(n*p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04eng(Q(n*p.b),[['the knots across and the rows up are added, not multiplied',n+p.b],['the rows up are taken to be as many as the knots across',n*n],['each knot is counted once for each warp of its pair',2*n*p.b],['only the knots across are counted',n]]); },
  ln:(x,p,r)=>'fineness = knots across × rows up = '+qs(x)+' · '+p.b+' = '+r});
/* wrap: forward over f warps, back under b, gains f − b a wrap */
nl('4·eng.wrap',{cite:'the wrap technique',mk:()=>pick([{f:4,b:2},{f:3,b:1},{f:5,b:3},{f:6,b:2},{f:5,b:2}]),
  say:(p,x,nm)=>'a wrapped weft goes forward over '+p.f+' warps and back under '+p.b+', and the row has '+nm+' warps; give how many wraps the row takes',
  f:(x,p)=>{ const n=wh(x), g=p.f-p.b; return n&&n>=2*g&&n%g===0?Q(n/g):null; },
  w:(x,p)=>{ const n=wh(x), g=p.f-p.b, d=k=>n%k===0?n/k:null; return W_r04eng(Q(n/g),[['the gain is taken as the warps passed going forward',d(p.f)],['the gain is taken as all the warps passed, forward and back',d(p.f+p.b)],['the gain is taken as the warps passed going back',d(p.b)],['one wrap is counted for each warp',n]]); },
  ln:(x,p,r)=>'gain = '+p.f+' − '+p.b+' = '+(p.f-p.b)+'; wraps = '+qs(x)+' ÷ '+(p.f-p.b)+' = '+r});
/* bead-grid: a brick-stitch point on n beads holds 1 + 2 + … + n */
nl('4·eng.point',{cite:'the bead-grid technique',mk:()=>({}),
  say:(p,x,nm)=>'a brick-stitch point is started on a row of '+nm+' beads, and each row worked inside the one below has one bead fewer, down to a single bead; give the beads in the point',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=44?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r04eng(Q(n*(n+1)/2),[['every row is taken as long as the first, as in square stitch',n*n],['the doubled sum is not halved',n*(n+1)],['the first row is left out',n*(n-1)/2]]); },
  ln:(x,p,r)=>'1 + 2 + … + '+qs(x)+' = '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* side-bead: a right-angle weave mat a across and b up holds (b + 1) · a + (a + 1) · b beads */
nl('4·eng.sides',{cite:'the side-bead technique',mk:()=>({b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a right-angle weave mat is '+nm+' units across and '+p.b+' up, four beads round each unit and every shared bead counted once; give the beads in the mat',
  f:(x,p)=>{ const a=wh(x), b=p.b; return a&&a>=2&&a<=60&&(b+1)*a+(a+1)*b<=999?Q((b+1)*a+(a+1)*b):null; },
  w:(x,p)=>{ const a=wh(x), b=p.b; return W_r04eng(Q((b+1)*a+(a+1)*b),[['each unit is counted alone with its four beads',4*a*b],['only the beads lying across are counted',(b+1)*a],['only the beads standing up are counted',(a+1)*b],['the outer row and column are left off',2*a*b]]); },
  ln:(x,p,r)=>'('+p.b+' + 1) · '+qs(x)+' + ('+qs(x)+' + 1) · '+p.b+' = '+r});
/* repeat: a rope n round, a repeat of r, slides by the remainder of n by r */
nl('4·eng.slide',{cite:'the repeat technique',mk:()=>({r:pick([3,4,5,6,7,8])}),
  say:(p,x,nm)=>'a bead rope is crocheted '+nm+' beads round from a stringing that repeats every '+p.r+' beads; give how many places the pattern slides each round',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.r&&n<=99?Q(n%p.r):null; },
  w:(x,p)=>{ const n=wh(x), m=n%p.r; return W_r04eng(Q(m),[['the times the repeat goes into the round is given, not what is left',Math.floor(n/p.r)],['the round itself is taken as the slide',n],['the remainder is taken away from the repeat',p.r-m],['the repeat is taken as the slide',p.r]]); },
  ln:(x,p,r)=>'slide = remainder of '+qs(x)+' by '+p.r+': '+qs(x)+' − '+p.r+' · '+Math.floor(wh(x)/p.r)+' = '+r});
sd('4·eng.counts','4·eng','counts of warps, knots and beads',()=>pick([pick([8,12,16,20,24,40,120,240]),pick([4,5,6,8,10,12,14]),pick([3,4,5,6,9,10])]));
//@st
const V_r04eng=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['pile knots']='pile knot';
/* fineness: a rug's area in square centimetres to its knots, (area ÷ 100) squares of ten centimetres times knots across times rows up */
T('4·eng.fine','4·eng','square centimetres','pile knots','the fineness technique',
  q=>{ if(q.v.q!==1||!(q.v.p>0)||q.v.p%100) return null; const s=q.v.p/100; const c=pk([[40,40],[20,20],[30,40],[20,30],[80,80]].filter(([a,b])=>s*a*b<=60000)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the area of a knotted pile rug tied '+p.a+' knots across and '+p.b+' rows up in every square ten centimetres on a side, and such a square is 100 square centimetres: find the pile knots in the rug',
  (p,x)=>qm(qd(x,Q(100)),Q(p.a*p.b)),
  (p,x)=>V_r04eng(qm(qd(x,Q(100)),Q(p.a*p.b)),[[qm(qd(x,Q(100)),Q(p.a+p.b)),'the knots across and the rows up are added, not multiplied'],[qm(qd(x,Q(100)),Q(p.a)),'only the knots across one square are counted'],[qm(qd(x,Q(10)),Q(p.a*p.b)),'a square ten centimetres on a side is taken as 10 square centimetres']]));
/* fineness: knots to days at the loom, at so many knots tied in a day */
T('4·eng.days','4·eng','pile knots','days','the fineness technique',
  q=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const r=pk([8000,4000,2000,1000].filter(r=>q.v.p%r===0&&q.v.p/r<=400)); return r?{r}:null; },
  p=>'those are the knots of a pile rug, and its weaver ties about '+p.r.toLocaleString('en-US')+' knots in a day; the days are the knots split by the knots tied in a day: find the days at the loom',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>{ const d=qd(x,Q(p.r)); return V_r04eng(d,[[qm(d,Q(10)),'a nought is dropped from the knots tied in a day'],[qm(d,Q(2)),'each knot is counted once for each warp of its pair'],[qd(d,Q(2)),'the knots are taken as four-warp knots, which halve the work again'],[qa(d,Q(1)),'a day is added for the last knots, though they fill the last day']]); });
/* loop-yarn: loop height to the yarn for a square ten centimetres on a side, (2h + step) a loop */
T('4·eng.loop','4·eng','millimetres','millimetres','the loop-yarn technique',
  q=>{ if(q.v.q!==1) return null; const h=q.v.p; if(!(h>=2&&h<=40)) return null; const c=pk([[4,25],[5,20]]); return {h,s:c[0],n:c[1]}; },
  p=>'that is the height of the loops of a hooked rug, pulled through a backing '+p.s+' mm apart each way, so a square ten centimetres on a side holds '+p.n+' rows of '+p.n+'; each loop costs twice its height plus the '+p.s+' mm step underneath: find the yarn for that square in millimetres',
  (p,x)=>qm(qa(qm(x,Q(2)),Q(p.s)),Q(p.n*p.n)),
  (p,x)=>V_r04eng(qm(qa(qm(x,Q(2)),Q(p.s)),Q(p.n*p.n)),[[qm(qm(x,Q(2)),Q(p.n*p.n)),'the step underneath is left out'],[qm(qa(x,Q(p.s)),Q(p.n*p.n)),'the loop is counted going up but not coming down'],[qm(qa(qm(x,Q(2)),Q(p.s)),Q(p.n)),'one row is counted, not the whole square']]),{par:1});
/* seam-thread: a locked seam's length to its thread, (L ÷ s) stitches of (s + t) on top and the same from the bobbin */
T('4·eng.seam','4·eng','millimetres','millimetres','the seam-thread technique',
  q=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const L=q.v.p; const c=pk([[3,2],[4,2],[2,1],[3,1],[5,2],[6,2]].filter(([s,t])=>L%s===0&&L/s>=10&&2*(L/s)*(s+t)<=60000)); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the length of a locked seam sewn with stitches '+p.s+' mm long through cloth '+p.t+' mm thick; each stitch takes its length plus the thickness on top, and the same again from the bobbin: find the thread in millimetres',
  (p,x)=>qm(qd(x,Q(p.s)),Q(2*(p.s+p.t))),
  (p,x)=>V_r04eng(qm(qd(x,Q(p.s)),Q(2*(p.s+p.t))),[[qm(qd(x,Q(p.s)),Q(p.s+p.t)),'the bobbin thread is forgotten'],[qm(x,Q(2)),'the thickness is left out'],[qm(qd(x,Q(p.s)),Q(2*(p.s+2*p.t))),'the whole thickness is counted going down and again coming up, not half each way']]));
//@src
S('4·eng.s_mat','4·eng','square centimetres','a small knotted mat',()=>{ const [a,b]=pk([[30,30],[30,40],[40,50],[20,30],[50,60],[60,90]]), w=pk(WHO); return {v:Q(a*b),story:w+' plans a small knotted mat at '+AT()+', '+a+' cm by '+b+' cm: '+(a*b).toLocaleString('en-US')+' square centimetres.'}; });
S('4·eng.s_seam','4·eng','millimetres','a seam to sew',()=>{ const n=pk([300,480,600,900,1200]), w=pk(WHO); return {v:Q(n),story:w+' marks out a seam to sew at '+AT()+': it is '+n.toLocaleString('en-US')+' mm long.'}; });
