/* 12·math Can a Moving Knife Always Find a Fair Cut? (analysis and calculus, rung 12). Techniques: two-knife, wedge, fence, pancake,
   bead, ridge, rent, piecewise. No amount with a unit on the page (the rent of 1000 names no money), so no stations: number links on
   the worths, counts and rates the page works with. Numbers only from the page: a worth runs from e to 1 − e as the knives slide; 12
   beads, 6 red and 6 blue, window of 6, reds 5 at the first place and 6 − 5 = 1 at the last, 7 places; rent marks 100 apart, the gap
   halved; rates 3/2 and 1 on the chocolate half, equal cut 2/5 with 3/5 each, most-total 3/4 + 1/2 = 5/4. Other bead counts, worths
   and rates are cases of the same rules.
   No link: the wedge technique (the same start-and-end worth as the two-knife link, bent into a circle), the fence and pancake
   techniques (they say a fair line exists; they compute no amount), and the ridge technique (it follows states and moves, not numbers). */
//@nl
const D_r12math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-knife: the other person's worth of the piece runs from e at the start to 1 − e at the end */
nl('12·math.swap',{cite:'the two-knife technique',mk:()=>({}),
  say:(p,x,nm)=>'one person slides two knives along a cake bar, keeping the piece between them worth exactly half to herself, until the piece has become the rest of the cake; the other’s worth of the piece at the start is '+nm+'; give the other’s worth of it at the end',
  f:x=>qpos(x)&&qlt(x,Q(1))&&!qe(x,Q(1,2))?qsub(Q(1),x):null,
  w:x=>D_r12math(qsub(Q(1),x),[['the piece is taken to keep its worth to the other, as it does to the one sliding',x],['the end is taken to be the fair half already',Q(1,2)],['the gap from a half is given instead of the worth',qlt(x,Q(1,2))?qsub(Q(1,2),x):qsub(x,Q(1,2))],['the worth is doubled, as if the piece had grown',qm(x,Q(2))]]),
  ln:(x,p,r)=>'at the end the piece is the rest of the cake: 1 − '+qs(x)+' = '+r});
/* bead: a window of half the string slid one bead at a time takes (beads ÷ 2) + 1 places */
nl('12·math.places',{cite:'the bead technique',mk:()=>({}),
  say:(p,x,nm)=>'a string of '+nm+' beads is opened at its clasp, and a window of half the string is slid along it one bead at a time, from the start of the string to its end; give how many places the window takes',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=200&&n%2===0?Q(n/2+1):null; },
  w:x=>{ const n=wh(x); return D_r12math(Q(n/2+1),[['the last place, the other half of the string, is left out',n/2],['one place is counted for each bead',n],['both end places are left out',n/2-1],['the window is taken to move two beads at a time',n/4+1]]); },
  ln:(x,p,r)=>'beads 1 to '+(wh(x)/2)+' up to beads '+(wh(x)/2+1)+' to '+qs(x)+': '+qs(x)+' ÷ 2 + 1 = '+r});
/* bead: the window at its last place is the other half of the string, so it holds the reds less those at its first place */
nl('12·math.lastred',{cite:'the bead technique',mk:()=>({R:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>'a string of '+(2*p.R)+' beads, '+p.R+' red and '+p.R+' blue, is shared by a window of half the string slid along it; at its first place the window holds '+nm+' red; give how many red it holds at its last place',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<p.R&&2*n!==p.R?Q(p.R-n):null; },
  w:(x,p)=>D_r12math(Q(p.R-x.p),[['the last window is taken to hold as many reds as the first',x],['the last window is taken to be the fair one',Q(p.R/2)],['all the reds are put in the last window',Q(p.R)],['the count is taken to move by only one from the first place to the last',x.p>p.R/2?Q(x.p-1):Q(x.p+1)]]),
  ln:(x,p,r)=>'the last window is the other half: '+p.R+' − '+qs(x)+' = '+r});
/* rent: the gap between two neighbouring marks, halved k times */
nl('12·math.halve',{cite:'the rent technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'two neighbouring marks on the line of rent splits, of different owners, are '+nm+' apart; the gap is halved and the marks set again '+(p.k===1?'once':p.k+' times')+'; give the gap left',
  f:(x,p)=>qpos(x)?qm(x,Q(1,Math.pow(2,p.k))):null,
  w:(x,p)=>D_r12math(qm(x,Q(1,Math.pow(2,p.k))),[['the gap is shared out by the halvings, not halved each time',qm(x,Q(1,2*p.k))],['one halving too many is made',qm(x,Q(1,Math.pow(2,p.k+1)))],['the gap is doubled each time instead of halved',qm(x,Q(Math.pow(2,p.k)))],['one halving is left out',p.k>1?qm(x,Q(1,Math.pow(2,p.k-1))):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.k>1?'^'+p.k:'')+' = '+r});
/* piecewise: rate r on the left half for one, 1 everywhere for the other; the equal cut r·x = 1 − x gives each r/(1 + r) */
nl('12·math.equal',{cite:'the piecewise technique',mk:()=>({}),
  say:(p,x,nm)=>'two people share a bar of length 1; one’s rate is '+nm+' on its left half, the other’s is 1 all along, and the first takes the piece left of the cut; give the worth each gets at the equal cut',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(2))?qd(x,qa(Q(1),x)):null,
  w:x=>D_r12math(qd(x,qa(Q(1),x)),[['the cut’s place is given instead of the worth',qd(Q(1),qa(Q(1),x))],['each is taken to get a half',Q(1,2)],['the rate is taken times the whole left half',qm(x,Q(1,2))],['the rate is turned upside down',qd(Q(1),x)]]),
  ln:(x,p,r)=>qs(x)+' · c = 1 − c ⇒ c = 1/(1 + '+qs(x)+'), each gets '+qs(x)+'/(1 + '+qs(x)+') = '+r});
/* piecewise: the most-total cut gives each half to whoever rates it higher: r/2 + 1/2 */
nl('12·math.total',{cite:'the piecewise technique',mk:()=>({}),
  say:(p,x,nm)=>'two people share a bar of length 1; one’s rate is '+nm+' on its left half and the rest of a whole worth of 1 on its right half, the other’s is 1 all along; give the total worth at the most-total cut',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(2))?qm(qa(x,Q(1)),Q(1,2)):null,
  w:x=>D_r12math(qm(qa(x,Q(1)),Q(1,2)),[['the total is taken as the one whole cake',Q(1)],['the equal cut’s total is given',qd(qm(x,Q(2)),qa(Q(1),x))],['the whole bar is counted at the higher rate',x],['only the first person’s half is counted',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'left half to the first, right half to the other: '+qs(x)+' · 1/2 + 1 · 1/2 = '+r});
sd('12·math.counts','12·math','bead counts, worths and rates',()=>pick([pick([8,10,12,14,16,20]),pick([Q(1,3),Q(2,5),Q(3,4),Q(1,4),Q(3,5)]),pick([Q(3,2),Q(4,3),Q(5,4),Q(5,3),Q(7,4)]),pick([100,200,50,3,5])]));
