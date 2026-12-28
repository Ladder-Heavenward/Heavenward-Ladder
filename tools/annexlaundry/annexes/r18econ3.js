/* 18·econ3 Can a Majority Be Steered Anywhere? (economics, rung 18). Techniques: better-than disc, balanced-spot, chain, order,
   setter, stuck-spot, trade. Numbers only from the page: best spots J (0, 0), R (2, 0), C (0, 2) in km; a better-than disc's squared
   radius is the squared distance from the best spot (d(R, X)² = 20/9); an odd count of members is balanced only with one best spot at
   the spot and the rest in pairs; six mirrors in the sides of the club's triangle move a spot by (−4, 4); a chain X, Y₁ … Yₖ, C is put
   as one vote per new spot; setter: fallback q, middle best m, the fees passing run from q to 2m − q (20, 30, 50 give 40);
   two holders' discs touch only at a spot on the segment (radii 1 and 3, centres 4 apart); trade: a plan worth 3 to its backer and
   costing the other two 2 each, both plans together worth 2·3 − 8 = −2 to the club (with 6, worth 4).
   Middle bests, setter bests, fallback fees and worths other than the page's are cases. All techniques linked. */
//@nl
const W_r18econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* better-than disc: the squared radius of a member's disc through a spot, by the distance of 18a2 */
nl('18·econ3.disc',{cite:'the better-than disc',mk:()=>({a:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a member’s best spot is (0, 0) on a map in kilometres, and the standing spot is ('+p.a+', '+nm+'); give the square of the radius of the member’s better-than disc for that spot, in square kilometres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(31))?qa(Q(p.a*p.a),qm(x,x)):null,
  w:(x,p)=>W_r18econ3(qa(Q(p.a*p.a),qm(x,x)),[['the two runs are added without squaring',qa(Q(p.a),x)],['the runs are added first and the sum squared',qm(qa(Q(p.a),x),qa(Q(p.a),x))],['only the second run is squared',qa(Q(p.a),qm(x,x))],['the runs are squared but only the larger kept',qlt(Q(p.a),x)?qm(x,x):Q(p.a*p.a)]]),
  ln:(x,p,r)=>'r² = '+p.a+'² + '+qs(x)+'² = '+r});
/* balanced-spot: with an odd count of members, one best spot at the spot and the rest in opposite pairs */
nl('18·econ3.pairs',{cite:'the balanced-spot technique',mk:()=>({}),
  say:(p,x,nm)=>'a committee has '+nm+' members, an odd count, and a spot is to be beaten by no other; one best spot must sit at it and the rest pair off in opposite directions across it: give how many pairs that takes',
  f:x=>{ const n=wh(x); return n&&n>=3&&n%2===1&&n<=199?Q((n-1)/2):null; },
  w:x=>W_r18econ3(Q((x.p-1)/2),[['the member at the spot is put in a pair too',Q((x.p+1)/2)],['every member but one is counted as a pair',Q(x.p-1)],['the members are halved with the one at the spot left in',Q(x.p,2)]]),
  ln:(x,p,r)=>'pairs = ('+qs(x)+' − 1) ÷ 2 = '+r});
/* chain: six mirrors in the sides of the triangle J, R, C move every spot by (−4, 4) */
nl('18·econ3.drift',{cite:'the chain technique',mk:()=>({k:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a camp spot on the map has y coordinate '+nm+' km, best spots being (0, 0), (2, 0) and (0, 2); it is mirrored in the three sides in turn, six mirrors a round, each winning a vote two to one, for '+p.k+' '+(p.k===1?'round':'rounds')+': give its new y coordinate, in km',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qa(x,Q(4*p.k)):null,
  w:(x,p)=>W_r18econ3(qa(x,Q(4*p.k)),[['the drift is taken downward',qlt(Q(4*p.k),x)?qa(x,Q(-4*p.k)):null],['each mirror is taken to move the spot 1 km',qa(x,Q(6*p.k))],['each of the six mirrors is taken to move it the whole 4 km',qa(x,Q(24*p.k))],['one round is counted whatever the number of rounds',qa(x,Q(4))]]),
  ln:(x,p,r)=>'each round of six mirrors adds 4 to y: '+qs(x)+' + 4 × '+p.k+' = '+r});
/* order: a chain from the standing choice through k spots to the chair's own is put as k + 1 votes between pairs */
nl('18·econ3.votes',{cite:'the order technique',mk:()=>({}),
  say:(p,x,nm)=>'a chair holds a chain from the standing spot through '+nm+' other '+(wh(x)===1?'spot':'spots')+' to the chair’s own, each beating the one before, and puts them in order, the winner each time against the next: give how many votes between pairs the chair calls',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(n+1):null; },
  w:x=>W_r18econ3(Q(x.p+1),[['the last vote, against the chair’s own spot, is forgotten',x],['the standing spot is counted as a vote of its own',Q(x.p+2)],['each spot in the chain is taken to need two votes',Q(2*x.p)]]),
  ln:(x,p,r)=>'one vote for each new spot: '+qs(x)+' + 1 = '+r});
/* stuck-spot: two holders' discs through a spot on the segment between them have radii adding to the gap, so they touch only there */
nl('18·econ3.stuck',{cite:'the stuck-spot technique',mk:()=>({a:pick([1,2,3])}),
  say:(p,x,nm)=>'two holders, each of whose yes every change needs, have best spots '+nm+' km apart, and the standing spot lies on the segment between them, '+p.a+' km from the first; give the radius of the second holder’s better-than disc, in km, which with the first’s makes the gap, so the discs touch only at the spot',
  f:(x,p)=>qpos(x)&&qlt(Q(p.a),x)&&qlt(x,Q(300))?qsub(x,Q(p.a)):null,
  w:(x,p)=>W_r18econ3(qsub(x,Q(p.a)),[['the two radii are taken to be the same',Q(p.a)],['the first radius is added to the gap',qa(x,Q(p.a))],['the whole gap is taken as the radius',x]]),
  ln:(x,p,r)=>'radius = gap − first radius = '+qs(x)+' − '+p.a+' = '+r});
/* trade: two plans each worth w to its backer and costing each of the other two members 2; both pass by a vote trade */
nl('18·econ3.trade',{cite:'the trade technique',mk:()=>({}),
  say:(p,x,nm)=>'in a club of three, each of two plans is worth '+nm+' to the one member who backs it and costs each of the other two members 2; two backers trade votes and both plans pass: give what the two plans are worth to the club as a whole',
  f:x=>qpos(x)&&qlt(Q(4),x)&&qlt(x,Q(400))?qsub(qm(x,Q(2)),Q(8)):null,
  w:x=>W_r18econ3(qsub(qm(x,Q(2)),Q(8)),[['only one plan is counted',qsub(x,Q(4))],['the costs to the others are left out',qm(x,Q(2))],['each plan’s cost is counted for one member only',qsub(qm(x,Q(2)),Q(4))],['the member who pays for both plans is charged only once',qsub(qm(x,Q(2)),Q(6))]]),
  ln:(x,p,r)=>'2 × ('+qs(x)+' − 2 − 2) = '+r});
sd('18·econ3.counts','18·econ3','members, spots, worths and distances',()=>pick([pick([3,5,7,9,11]),pick([1,2,3,4,6]),pick([3,6,8,10]),pick([Q(2,3),Q(1,2),Q(3,2)])]));
//@st
const OK_r18econ3=v=>!!v&&v.p>0&&v.q>=1&&Number.isInteger(v.p)&&nice(v);
const V_r18econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18econ3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* setter: a fallback fee in dollars to the fee the setter offers, the passing fee nearest the setter's own best (from q to 2m − q) */
T('18·econ3.setter','18·econ3','dollars','dollars','the setter technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<5||q.v.p>2000) return null; const d=pk([5,10,20,25,50].filter(d=>q.v.p+2*d<=4000&&d*5<=q.v.p*2+50)); if(!d) return null; const e=pk([5,10,20]); return {m:q.v.p+d,s:q.v.p+2*d+e}; },
  p=>'that is the yearly fee that stands if a single offer is refused; the middle member’s best fee is '+p.m+' dollars, and the one member who may offer, whose own best is '+p.s+' dollars, offers the passing fee nearest it, the fees that pass running from the fallback to its mirror in the middle member’s best: find the fee offered, in dollars',
  (p,x)=>Q(2*p.m-x.p),
  (p,x)=>V_r18econ3(Q(2*p.m-x.p),[[Q(p.m),'the setter is taken to offer the middle member’s best'],[Q(p.s),'the setter’s own best is taken to pass'],[x,'the fallback is taken to stand'],[Q(p.m+x.p),'the mirror is taken as the fallback plus the middle best']]),{par:1});
//@src
S('18·econ3.s_fee','18·econ3','dollars','a club’s yearly fee',()=>{ const n=pk([10,15,20,25,40,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the yearly fee of a walking club at '+AT()+': '+n+' dollars.'}; });
