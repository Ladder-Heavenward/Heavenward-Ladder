/* 31·stat12 How Can Two Things Be Linked Without a Straight Line? (statistics, rung 31). Techniques: tie, hidden-bell, matched-sums,
   distance-correlation, direct-link. Numbers only from the page: five days, ranks 1 to 5, rank gaps adding in squares to 2,
   1 − 6 × 2/(5(5² − 1)) = 0.9, shares rank over 6; agreement a = 0.8, angle π(1 − a), cos 36°; cross grid .5, .3, .3, .5 with stretch
   sizes .8 and .2; centred distance tables with Σ81AB = 72, Σ81A² = 360, Σ81B² = 144; r_AB = r_BC = .6, r_AC = .36 along a chain.
   Other counts, shares and correlations are made-up cases.
   No station: the page's wind speeds and wave heights enter only through their ranks, so no amount with a unit is worked.
   Angles are given in degrees, never with π; the hidden correlation cos(π(1 − a)) is exact only at a few shares, so the link stops at
   the angle. The shared-information score of the direct-link technique needs logs that are not exact, so that technique's link is the
   chain product. */
//@nl
const W3_r31stat12=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* tie: the rank correlation from the sum of squared rank gaps, 1 − 6Σd²/(n(n² − 1)) */
nl('31·stat12.rank',{cite:'the tie technique',mk:()=>({n:pick([4,5,6,7])}),
  say:(p,x,nm)=>p.n+' days are ranked on two measures, and the squared gaps between each day’s two ranks add to '+nm+'; give the correlation of the running-total shares, 1 less six times that sum over n(n² − 1)',
  f:(x,p)=>{ const s=wh(x); if(!s||s<1) return null; const r=qsub(Q(1),Q(6*s,p.n*(p.n*p.n-1))); return qpos(r)?r:null; },
  w:(x,p)=>{ const s=wh(x); if(!s) return []; const N=p.n*(p.n*p.n-1), r=qsub(Q(1),Q(6*s,N)); return W3_r31stat12(r,[['the 1 is left off, the gap part given',Q(6*s,N)],['the 6 is left out',qsub(Q(1),Q(s,N))],['the count is cubed, the 1 below dropped',qsub(Q(1),Q(6*s,p.n*p.n*p.n))],['the 6 is put below',qsub(Q(1),Q(s,6*N))]]); },
  ln:(x,p,r)=>'1 − 6 × '+qs(x)+' ÷ ('+p.n+' × ('+p.n+'² − 1)) = '+r});
/* tie: a reading's running-total share among n, its rank over n + 1 */
nl('31·stat12.cdf',{cite:'the tie technique',mk:()=>({n:pick([5,6,7,8,9,11])}),
  say:(p,x,nm)=>'a day’s wind speed ranks '+nm+' from the bottom among '+p.n+' days; give its running-total share, its rank over one more than the count of days',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<=p.n?Q(k,p.n+1):null; },
  w:(x,p)=>{ const k=wh(x); return k?W3_r31stat12(Q(k,p.n+1),[['the rank is put over the count, so the top day sits at 1',Q(k,p.n)],['the share above it is given',Q(p.n+1-k,p.n+1)],['the days below it are counted, not the rank',Q(k-1,p.n+1)],['the rank is put over the count less one',Q(k,p.n-1)]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.n+' + 1) = '+r});
/* hidden-bell: two checks each cut at its middle agree on a share a; the angle between the hidden bell readings is 180(1 − a) degrees */
nl('31·stat12.angle',{cite:'the hidden-bell technique',mk:()=>({}),
  say:(p,x,nm)=>'two pass-or-fail checks, each cut at the middle of a hidden bell, agree on a share '+nm+' of the cases; give the angle between the two hidden bell readings in degrees, a half turn times one less the share',
  f:x=>qpos(x)&&qlt(x,Q(1))?qm(Q(180),qsub(Q(1),x)):null,
  w:x=>W3_r31stat12(qm(Q(180),qsub(Q(1),x)),[['the share of agreement is turned into the angle directly',qm(Q(180),x)],['a whole turn is used, not a half',qm(Q(360),qsub(Q(1),x))],['a quarter turn is used',qm(Q(90),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'180 × (1 − '+qs(x)+') = '+r});
/* matched-sums: for a cross grid with a on the diagonal and b off it, the first matched correlation is the first stretch size, a + b */
nl('31·stat12.matched',{cite:'the matched-sums technique',mk:()=>({b:pick([Q(1,10),Q(1,5),Q(3,10),Q(1,4),Q(1,6)])}),
  say:(p,x,nm)=>'two soil readings, uncorrelated with each other, and two crop readings, also uncorrelated, have the cross grid of correlations with '+nm+' on the diagonal and '+qs(p.b)+' off it; give the correlation of the best-matched pair of weighted sums, the grid’s largest stretch size',
  f:(x,p)=>{ const r=qa(x,p.b); return qpos(x)&&qlt(r,Q(1))?r:null; },
  w:(x,p)=>W3_r31stat12(qa(x,p.b),[['the best single cross correlation is taken',qlt(p.b,x)?x:p.b],['the smaller stretch size is taken',qlt(p.b,x)?qsub(x,p.b):qsub(p.b,x)],['the four entries are averaged',qd(qa(x,p.b),Q(2))],['the two are multiplied',qm(x,p.b)]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.b)+' = '+r});
/* distance-correlation: the squared distance correlation, Σ products over the root of the product of each table's own sum of squares */
nl('31·stat12.dcor',{cite:'the distance-correlation technique',mk:()=>pick([{a:16,b:4},{a:9,b:4},{a:25,b:9},{a:36,b:16},{a:8,b:2},{a:18,b:8},{a:50,b:8},{a:45,b:5}]),
  say:(p,x,nm)=>'two measures’ distance tables, each centred by rows and columns, give matching-entry products adding to '+nm+', while each table’s own squares add to '+p.a+' and '+p.b+'; give the squared distance correlation, the products over the root of the two own sums multiplied',
  f:(x,p)=>{ const r=Math.sqrt(p.a*p.b); return qpos(x)&&!qlt(Q(r),x)?qd(x,Q(r)):null; },
  w:(x,p)=>{ const r=Math.sqrt(p.a*p.b); return W3_r31stat12(qd(x,Q(r)),[['the root is not taken below',qd(x,Q(p.a*p.b))],['the two own sums are averaged below',qd(x,Q(p.a+p.b,2))],['only the first table’s own sum is used',qd(x,Q(p.a))],['only the second table’s own sum is used',qd(x,Q(p.b))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ √('+p.a+' × '+p.b+') = '+r});
/* direct-link: A and C linked only through B, so the chain gives r_AC = r_AB × r_BC */
nl('31·stat12.chain',{cite:'the direct-link technique',mk:()=>({r:pick([Q(3,5),Q(1,2),Q(4,5),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'places A and B in a protein chain correlate '+nm+', B and C correlate '+qs(p.r)+', and A and C are linked only through B; give the correlation the chain alone passes along to A and C',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qm(x,p.r):null,
  w:(x,p)=>W3_r31stat12(qm(x,p.r),[['the larger link is taken as passed along whole',qlt(x,p.r)?p.r:x],['the two links are averaged',qd(qa(x,p.r),Q(2))],['the product is squared',qm(qm(x,p.r),qm(x,p.r))],['the chain is taken to pass nothing along',null]]),
  ln:(x,p,r)=>'r_AC = '+qs(x)+' × '+qs(p.r)+' = '+r});
sd('31·stat12.counts','31·stat12','rank sums, ranks, shares and correlations',()=>pick([pick([2,4,6,8,10,14]),pick([1,2,3,4,5]),pick([Q(4,5),Q(3,4),Q(2,3),Q(5,6),Q(3,5),Q(1,2),Q(2,5)]),pick([8,12,16,24,4,6])]));
