/* 20·eng4 Why Make One Part Serve Both Hands? (engineering, rung 20). Techniques: flip-count, same-part, turned-part, mirror-motion.
   Numbers only from the page: k flips keep the hand when k is even, flips come in pairs, each a turn or a slide; a part with a
   mirror line serves both sides (one pattern, not two); a plunger kept by 2 turns gives 2T, a square blade kept by 4 turns 4T;
   the 1848 carriage: rear line the flip of the front across the crosswise middle, so both ends swing about Q on that middle line.
   The three-edged tip, the counts of parts and the cart's distances are made-up cases. The halving in the mirror-motion station is
   similar triangles (18f7): the middle line is half as far from the front axle as the back axle is.
   All four techniques linked. */
//@nl
const W3_r20eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* same-part: n left-and-right pairs, k of them parts with a mirror line of their own: 2n − k patterns */
nl('20·eng4.patterns',{cite:'the same-part technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a machine has '+nm+' places that come as a left and a right; for '+p.k+' of them the part has a mirror line of its own, so its mirror is the same part turned; give how many patterns the machine needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=60?Q(2*n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r20eng4(Q(2*n-p.k),[['every pair is given two patterns, mirror line or not',2*n],['every part is taken to serve both sides',n],['the parts with a mirror line get two patterns and the others one',n+p.k],['the parts with a mirror line are left out altogether',2*(n-p.k)]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' − '+p.k+' = '+r});
/* flip-count: an even string of flips pairs off, each pair a turn or a slide */
nl('20·eng4.pairs',{cite:'the flip-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a figure is made from a part by '+nm+' flips in a row, an even count, so it keeps its hand; give how many turns or slides the flips make when taken two at a time',
  f:x=>{ const n=wh(x); return n&&n>=2&&n%2===0&&n<=200?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W3_r20eng4(Q(n/2),[['each flip is taken as a turn on its own',n],['each flip is joined with the next, neighbour to neighbour, as in a chain',n-1],['each flip is taken to make two turns',2*n]]); },
  ln:(x,p,r)=>qs(x)+' flips ÷ 2 = '+r+' turns or slides'});
sd('20·eng4.counts','20·eng4','counts of flips and of paired parts',()=>pick([2,4,6,8,10,12,5,7,9]));
//@st
const V3_r20eng4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* turned-part: hours of life of one working end to hours of life of a part kept by k turns, the whole turn among them */
T('20·eng4.lives','20·eng4','hours','hours','the turned-part technique',
  q=>{ const c=pk([[2,'a plunger shaped alike at both ends, kept by the half turn and the whole turn'],[4,'a square blade with four alike edges, kept by four turns'],[3,'a cutting tip with three alike edges, kept by three turns']].filter(c=>nice(qm(q.v,Q(c[0])))&&qf(q.v)*c[0]<=9000)); return c?{k:c[0],s:c[1]}:null; },
  p=>'that is how long one working end or edge lasts before it is worn; the part is '+p.s+', and each turn that keeps it brings a fresh end or edge to work: find the part’s whole life in hours',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r20eng4(qm(x,Q(p.k)),[[qm(x,Q(p.k-1)),'the whole turn is not counted among the turns that keep it'],[qm(x,Q(2*p.k)),'the flips are counted as well as the turns'],[x,'the part is taken to give one life, as a part with one working end does'],[qm(x,Q(p.k+1)),'the first life is counted again on top of the turns']]));
/* mirror-motion: with the rear steered as the flip of the front, the turning point moves from the back axle's line to the middle line */
T('20·eng4.steer','20·eng4','metres','metres','the mirror-motion technique',
  q=>nice(qd(q.v,Q(2)))&&qf(q.v)>=2&&qf(q.v)<=200?{}:null,
  ()=>'that is how far to the side of a long cart lies the point it turns about, on the back axle’s line, with fixed rear wheels; link the rear wheels so their line is always the flip of the front wheels’ line across the crosswise middle line, and the two lines meet on that middle line, half as far from the front axle as the back axle is, so by similar triangles (18f7) the point comes half as far to the side: find that new distance in metres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V3_r20eng4(qd(x,Q(2)),[[x,'the turning point is taken to stay where fixed rear wheels put it'],[qm(x,Q(2)),'the point is taken to move out, not in'],[qd(x,Q(4)),'the distance is halved once for each end of the cart']]));
//@src
S('20·eng4.s_wear','20·eng4','hours','a worn plunger end',()=>{ const n=pk([200,300,500,800,1000,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' logs a pump at '+AT()+': one end of its plunger wears out after '+n.toLocaleString('en-US')+' hours.'}; });
