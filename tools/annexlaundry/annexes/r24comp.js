/* 24·comp How Does a Computer Fake Cloth, Flocks and Mountains? (computing, rung 24). Techniques: cloth, heading-copy, halving-jolt,
   even-scatter, fewest-first tile, halfway-throw. Numbers only from the page: ω = √(κ/m) (0.01 kg, 400 N/m, ω = 200), step below
   ωh = 2; order the length of the mean heading arrow, about 1/√N for random headings; jolts halving each level (400, 200, 100 m), 2ⁿ
   pieces, 2ⁿ + 1 points a side on a grid; cells of side r/√2, so of area r²/2; base-2 digits flipped about the point (1/2, 1/4, 3/4,
   1/8, 5/8); halfway to a corner at (0, 0), (8, 0) or (0, 8). Other stiffnesses, masses and counts are made-up cases.
   No link: the fewest-first tile technique crosses out tiles from sets, with no amount to carry; the golden-ratio scatter nφ mod 1 is
   not exact; the cloth's step-by-step swings are a table, not one amount. */
//@nl
const W_r24comp=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cloth: a point's ω = √(κ/m) */
nl('24·comp.omega',{cite:'the cloth technique',mk:()=>pick([{m:100,t:'0.01'},{m:25,t:'0.04'},{m:4,t:'0.25'},{m:1,t:'1'}]),
  say:(p,x,nm)=>'a point of a cloth has mass '+p.t+' kg and hangs on a spring of stiffness '+nm+' newtons a metre; give its ω = √(κ/m), in radians a second',
  f:(x,p)=>{ const k=wh(x); if(!k||k<1) return null; const s=Math.round(Math.sqrt(k*p.m)); return s*s===k*p.m&&s<=999?Q(s):null; },
  w:(x,p)=>{ const k=x.p, s=Math.round(Math.sqrt(k*p.m)); return W_r24comp(Q(s),[['the root is not taken',k*p.m],['the stiffness is multiplied by the mass, not divided',null],['the mass is left out',Number.isInteger(Math.sqrt(k))?Math.sqrt(k):null],['the root is halved, as if ω were √(κ/m)/2',s%2===0?s/2:null],['the root is doubled',2*s]]); },
  ln:(x,p,r)=>'ω = √('+qs(x)+' ÷ '+p.t+') = '+r});
/* heading-copy: k members heading one way and the rest the opposite way; the order is the mean arrow's length */
nl('24·comp.align',{cite:'the heading-copy technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a flock of '+nm+' members has '+p.k+' heading due west and every other member due east; give its order, the length of the sum of the heading arrows over the count',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.k&&n<=60?Q(n-2*p.k,n):null; },
  w:(x,p)=>{ const n=x.p; return W_r24comp(Q(n-2*p.k,n),[['the share heading east is given, the west arrows not cancelling',Q(n-p.k,n)],['the share heading west is given',Q(p.k,n)],['the flock is taken to be in full order',1],['the arrows heading west are taken to cancel only themselves',Q(n-p.k-p.k,n-p.k)]]); },
  ln:(x,p,r)=>'(('+qs(x)+' − '+p.k+') − '+p.k+') ÷ '+qs(x)+' = '+r});
/* heading-copy: random headings give an order of about 1/√N */
nl('24·comp.random',{cite:'the heading-copy technique',mk:()=>({}),
  say:(p,x,nm)=>'a flock of '+nm+' members has its noise turned to every heading at random; give its order, about one over the root of the count',
  f:x=>{ const n=wh(x); if(!n||n<9) return null; const s=Math.round(Math.sqrt(n)); return s*s===n&&s<=12?Q(1,s):null; },
  w:x=>{ const n=x.p, s=Math.round(Math.sqrt(n)); return W_r24comp(Q(1,s),[['the root is not taken',Q(1,n)],['random headings are taken to stream one way, as with little noise',Q(1)],['half the arrows are taken to cancel the other half, leaving one in two',Q(1,2)],['the root is halved again',Q(2,s)],['the order is taken over twice the root',Q(1,2*s)]]); },
  ln:(x,p,r)=>'order ≈ 1/√'+qs(x)+' = '+r});
/* halving-jolt: a grid of 2ⁿ + 1 points a side after n levels */
nl('24·comp.grid',{cite:'the halving-jolt technique',mk:()=>({}),
  say:(p,x,nm)=>'a landscape is made on a square grid by '+nm+' levels of halving jolts, the grid having 2ⁿ + 1 points a side; give how many points it holds',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=4?Q((Math.pow(2,n)+1)*(Math.pow(2,n)+1)):null; },
  w:x=>{ const n=x.p, s=Math.pow(2,n); return W_r24comp(Q((s+1)*(s+1)),[['the pieces are counted, not the points',s*s],['one side is counted',s+1],['the side’s 2ⁿ is squared before the 1 is added',s*s+1]]); },
  ln:(x,p,r)=>'(2^'+qs(x)+' + 1)² = '+r});
/* even-scatter: count n written in base 2 and flipped about the point */
nl('24·comp.flip',{cite:'the even-scatter technique',mk:()=>({}),
  say:(p,x,nm)=>'an even scatter with no chance writes the count '+nm+' in base 2 and flips its digits about the point; give the place it marks between 0 and 1',
  f:x=>{ const n=wh(x); if(!n||n<1||n>7) return null; let r=0, d=1, m=n; while(m>0){ d*=2; r=r*2+(m%2); m=Math.floor(m/2); } return Q(r,d); },
  w:x=>{ const n=x.p; let r=0, d=1, m=n; while(m>0){ d*=2; r=r*2+(m%2); m=Math.floor(m/2); } const L=n.toString(2).length; return W_r24comp(Q(r,d),[['the digits are not flipped, just put after the point',Q(n,Math.pow(2,L))],['the count is set over 8, as if every point fell in eighths',Q(n,8)],['one over the count is taken',n>1?Q(1,n):null],['the flipped digits are read as a count, not after the point',r]]); },
  ln:(x,p,r)=>qs(x)+' = '+wh(x).toString(2)+' in base 2, flipped: 0.'+wh(x).toString(2).split('').reverse().join('')+' = '+r});
/* halfway-throw: one coordinate halfway to a corner */
nl('24·comp.halfway',{cite:'the halfway-throw technique',mk:()=>({c:pick([0,8,8])}),
  say:(p,x,nm)=>'a point of a halfway-throw drawing has first coordinate '+nm+', and the die picks a corner whose first coordinate is '+p.c+'; give the first coordinate after moving halfway to it',
  f:(x,p)=>qpos(x)&&qlt(x,Q(8))?qm(qa(x,Q(p.c)),Q(1,2)):null,
  w:(x,p)=>W_r24comp(qm(qa(x,Q(p.c)),Q(1,2)),[['the point is moved all the way to the corner',p.c===0?null:Q(p.c)],['the point is moved half the corner’s coordinate, not half the gap',qa(x,Q(p.c/2))],['the point is moved a quarter of the way',qa(x,qm(qsub(Q(p.c),x),Q(1,4)))],['the point is halved twice',p.c===0?qm(x,Q(1,4)):null],['the point is moved away from the corner',p.c===0?qm(x,Q(3,2)):null]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.c+') ÷ 2 = '+r});
sd('24·comp.counts','24·comp','stiffnesses, flock counts, levels and coordinates',()=>pick([pick([100,400,25,36,900,16]),pick([9,10,12,16,36,49]),pick([1,2,3,4,5,6,7]),pick([1,Q(9,2),Q(9,4),Q(5,4),3,6])]));
//@st
const SI_r24comp=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24comp=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24comp(v);
const V_r24comp=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24comp(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cloth: ω to the largest step, ωh below 2, in milliseconds */
T('24·comp.step','24·comp','radians a second','milliseconds','the cloth technique',
  (q,c)=>q.v.p>0&&qf(q.v)>=10&&OK_r24comp(qd(Q(2000),q.v))?{}:null,
  ()=>'that is the ω = √(κ/m) of the stiffest spring in a cloth of points stepped forward by moving each velocity and then each position by the new velocity; the swings stay in bounds only while ωh is below 2: find the largest step h, in milliseconds',
  (p,x)=>qd(Q(2000),x),
  (p,x)=>V_r24comp(qd(Q(2000),x),[[qd(Q(1000),x),'the limit is taken as ωh below 1'],[qd(Q(4000),x),'the 2 is put with h, as if h/2 had to stay below ω'],[qd(Q(2000),qm(x,x)),'ω squared is used'],[qd(Q(500),x),'the limit is taken as ωh below 1/2']]));
/* halving-jolt: the first jolt range to the range at a later level, halving each level */
T('24·comp.jolt','24·comp','metres','metres','the halving-jolt technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<10||qf(q.v)>2000) return null; const L=pk([2,3,4,5].filter(L=>OK_r24comp(qd(q.v,Q(Math.pow(2,L-1)))))); return L?{L}:null; },
  p=>'that is the largest jolt given to the midpoint at level 1 of a skyline made by halving jolts, the range halving at every level: find the largest jolt at level '+p.L+', in metres',
  (p,x)=>qd(x,Q(Math.pow(2,p.L-1))),
  (p,x)=>V_r24comp(qd(x,Q(Math.pow(2,p.L-1))),[[qd(x,Q(Math.pow(2,p.L))),'the range is halved once too often'],[qd(x,Q(2*(p.L-1))),'the range is halved by the level count, not by powers of 2'],[x,'the jolts are kept the same at every level'],[qd(x,Q(Math.pow(2,p.L-2))),'the range is halved once too few']]));
/* even-scatter: the spacing r to the area of one background cell, side r/√2, area r²/2 */
T('24·comp.cell','24·comp','metres','square metres','the even-scatter technique',
  (q,c)=>q.v.p>0&&qf(q.v)>=1&&qf(q.v)<=100&&OK_r24comp(qm(qm(q.v,q.v),Q(1,2)))?{}:null,
  ()=>'that is the least spacing between trees scattered evenly over a park; the background grid that speeds the test has cells of side r/√2, so a cell’s diagonal is r and it holds at most one tree: find the area of one cell in square metres',
  (p,x)=>qm(qm(x,x),Q(1,2)),
  (p,x)=>V_r24comp(qm(qm(x,x),Q(1,2)),[[qm(x,x),'the cell’s side is taken as r'],[qm(qm(x,x),Q(1,4)),'the side is taken as r/2'],[qm(qm(x,x),Q(2)),'the side is taken as r√2'],[qm(x,Q(1,2)),'the spacing is halved, not squared and halved']]));
//@src
S('24·comp.s_hills','24·comp','metres','the first jolt of a skyline',()=>{ const n=pk([400,320,480,800,160]), w=pk(WHO); return {v:Q(n),story:w+' sets up a skyline for a game at '+AT()+', the first midpoint jolted by up to '+n+' metres.'}; });
S('24·comp.s_spring','24·comp','radians a second','a cloth’s stiffest spring',()=>{ const n=pk([200,100,400,250,500]), w=pk(WHO); return {v:Q(n),story:w+' works out the stiffest spring of a game’s flag at '+AT()+': ω = √(κ/m) is '+n+' radians a second.'}; });
