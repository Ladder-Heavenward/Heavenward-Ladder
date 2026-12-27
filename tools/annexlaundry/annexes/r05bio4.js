/* 5·bio4 How Related Are Two Relatives? (genetics, rung 5: whole numbers only here). Techniques: degree, road-counting, fold,
   kin-help, mean-kinship. No amount with a unit on the page (young raised are a count), so no stations and no sources: number links
   on the counts the page works with. Numbers only from the page: depths below the nearest common ancestor (1 and 1 sisters, 2 and 2
   first cousins, 3 and 2 once removed); full count the sum, long-side count the larger, rank one less than the smaller depth, removed
   the difference; a road of n steps carries one copy in 2ⁿ, two roads of four steps give one in 8; a child's doubling chance is half
   its parents' shared share; n generations back, 2ⁿ slots; help pays when shared share times benefit beats the cost (more than two
   brothers or eight cousins). Shares are said as "one in how many" to keep the answers whole.
   No link: the mean-kinship technique works on a table of kinships in thirty-seconds and takes row means, all fractions. */
//@nl
const W3_r05bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r05bio4=(r,c)=>W3_r05bio4(r,c).length===3?r:null;
/* degree: the full count is the sum of the two depths */
const C_full_r05bio4=(a,b)=>[['the long-side count, the larger depth, is given',Math.max(a,b)],['the difference of the depths, how far removed, is given',Math.abs(a-b)],['the common ancestor is counted as a step too',a+b+1],['the depths are multiplied',a*b]];
nl('5·bio4.full',{cite:'the degree technique',mk:()=>({d:pick([1,2,3,4])}),
  say:(p,x,nm)=>'two relatives are '+nm+' and '+p.d+' step'+(p.d===1?'':'s')+' below their nearest common ancestor; give how near they are by the full count, every step up and down',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<=40?OK_r05bio4(n+p.d,C_full_r05bio4(n,p.d)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio4(n+p.d,C_full_r05bio4(n,p.d)); },
  ln:(x,p,r)=>qs(x)+' + '+p.d+' = '+r});
/* degree: the long-side count is the larger depth */
const C_long_r05bio4=(a,b)=>[['the full count, the sum of the depths, is given',a+b],['the smaller depth is taken',Math.min(a,b)],['the difference of the depths is given',Math.abs(a-b)],['the common ancestor is counted as a step too',Math.max(a,b)+1]];
nl('5·bio4.long',{cite:'the degree technique',mk:()=>({d:pick([2,3,4,5])}),
  say:(p,x,nm)=>'two relatives are '+nm+' and '+p.d+' steps below their nearest common ancestor; give how near they are by the long-side count',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<=40&&n!==p.d?OK_r05bio4(Math.max(n,p.d),C_long_r05bio4(n,p.d)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio4(Math.max(n,p.d),C_long_r05bio4(n,p.d)); },
  ln:(x,p,r)=>'the larger of '+qs(x)+' and '+p.d+' = '+r});
/* degree: cousins of rank one less than the smaller depth, removed by the difference */
const C_cous_r05bio4=(a,b,rk)=>rk?[['the smaller depth is taken without taking 1 off',Math.min(a,b)],['the larger depth is used',Math.max(a,b)-1],['the difference of the depths is given',Math.abs(a-b)],['the full count is given',a+b]]
  :[['the rank, one less than the smaller depth, is given',Math.min(a,b)-1],['the depths are added',a+b],['one is taken off the difference as well',Math.abs(a-b)-1],['the larger depth is given',Math.max(a,b)]];
nl('5·bio4.cousin',{cite:'the degree technique',mk:()=>({d:pick([2,3,4,5]),rk:pick([0,1])}),
  say:(p,x,nm)=>'two cousins are '+nm+' and '+p.d+' steps below their nearest common ancestor; give '+(p.rk?'their rank as cousins (1 for first cousins, 2 for second)':'how many times they are removed'),
  f:(x,p)=>{ const n=wh(x); if(!(n>=2&&n<=30)) return null; const r=p.rk?Math.min(n,p.d)-1:Math.abs(n-p.d); return r>0?OK_r05bio4(r,C_cous_r05bio4(n,p.d,p.rk)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio4(p.rk?Math.min(n,p.d)-1:Math.abs(n-p.d),C_cous_r05bio4(n,p.d,p.rk)); },
  ln:(x,p,r)=>p.rk?'the smaller of '+qs(x)+' and '+p.d+', less 1 = '+r:'the difference of '+qs(x)+' and '+p.d+' = '+r});
/* road-counting: a road of n steps carries a copy one time in 2ⁿ; two roads of the same length add, so one in 2ⁿ⁻¹ */
const C_road_r05bio4=(n,k)=>[['the halves are added, not multiplied',2*n],['one step too many is halved',Math.pow(2,n+1)/k],k===2?['the second road is not added',Math.pow(2,n)]:['the first step is not counted',Math.pow(2,n-1)],k===2?['the two roads are multiplied, not added',Math.pow(2,2*n)]:['the steps are squared',n*n]];
const C_roadn_r05bio4=(n,s)=>[['the copies are divided by twice the steps, not halved once a step',n/(2*s)],['one step too many is halved',n/Math.pow(2,s+1)],['one step is not counted',n/Math.pow(2,s-1)],['the share is taken as what is not shared',n-n/Math.pow(2,s)]];
nl('5·bio4.road',{cite:'the road-counting technique',mk:()=>({k:pick([1,2]),c:pick([0,1]),s:pick([1,2,3])}),
  say:(p,x,nm)=>p.c?'an ancestor carries '+nm+' gene copies that are followed down one road of '+p.s+' step'+(p.s===1?'':'s')+', each step handing a given copy on with chance one half; give about how many of them reach the end of the road':(p.k===2?'two relatives are joined by two roads, one through each of a couple who are both common ancestors, each road ':'two relatives are joined by one road through one common ancestor, ')+nm+' steps long, up from one and down to the other; give their shared share as one gene copy in how many',
  f:(x,p)=>{ const n=wh(x); if(p.c){ const k=Math.pow(2,p.s); return n>=k&&n%k===0&&n<=999?OK_r05bio4(n/k,C_roadn_r05bio4(n,p.s)):null; } return n>=p.k&&n<=9?OK_r05bio4(Math.pow(2,n)/p.k,C_road_r05bio4(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return p.c?W3_r05bio4(n/Math.pow(2,p.s),C_roadn_r05bio4(n,p.s)):W3_r05bio4(Math.pow(2,n)/p.k,C_road_r05bio4(n,p.k)); },
  ln:(x,p,r)=>p.c?qs(x)+' halved '+p.s+' time'+(p.s===1?'':'s')+' = '+r:(p.k===2?'2 roads of one in 2 to the power '+qs(x)+' each: one in ':'one in 2 to the power '+qs(x)+' = one in ')+r});
/* road-counting: a child's doubling chance is its parents' kinship, half their shared share */
const C_dbl_r05bio4=n=>[['the shared share is taken as the doubling chance',n],['the share is halved twice',4*n],['the share is doubled, not halved',n%2===0?n/2:null],['one is added, not doubled',n+1]];
nl('5·bio4.inbred',{cite:'the road-counting technique',mk:()=>({}),
  say:(p,x,nm)=>'two parents share one gene copy in '+nm+' by descent; give their child’s doubling chance, that both its copies of a gene are one ancestral copy, as one in how many',
  f:x=>{ const n=wh(x); return n>=2&&n<=400?OK_r05bio4(2*n,C_dbl_r05bio4(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio4(2*n,C_dbl_r05bio4(n)); },
  ln:(x,p,r)=>'half of one in '+qs(x)+' = one in '+r});
/* fold: n generations back a family tree has 2ⁿ slots */
const C_slot_r05bio4=n=>[['the ancestors are taken to grow by 2 a generation, not double',2*n],['one generation too many is doubled',Math.pow(2,n+1)],['the parents are not counted as a generation',Math.pow(2,n-1)],['the generations are squared',n*n]];
nl('5·bio4.slots',{cite:'the fold technique',mk:()=>({}),
  say:(p,x,nm)=>'a family tree is drawn back '+nm+' generations, 2 parents, 4 grandparents and so on; give the slots it has in that generation',
  f:x=>{ const n=wh(x); return n>=3&&n<=9?OK_r05bio4(Math.pow(2,n),C_slot_r05bio4(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio4(Math.pow(2,n),C_slot_r05bio4(n)); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* kin-help: helping pays when the share times the benefit is more than the cost; with a share of one in k, the benefit must pass k × cost */
const REL_r05bio4={2:'brothers and sisters, who share one copy in 2 with it',4:'half-brothers and half-sisters, who share one copy in 4',8:'first cousins, who share one copy in 8'};
const C_help_r05bio4=(n,k)=>[['an even trade is taken as paying',k*n],['the shared share is left out',n+1],['the share is added to the cost, not multiplied',n+k],['the cost is divided by the share',n%k===0?n/k+1:null]];
nl('5·bio4.help',{cite:'the kin-help technique',mk:()=>({k:pick([2,4,8])}),
  say:(p,x,nm)=>'a bird that calls a warning risks '+nm+' young it would have raised, and the birds it warns are its '+REL_r05bio4[p.k]+'; give the fewest young saved among them for a gene for calling to spread',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<=100?OK_r05bio4(p.k*n+1,C_help_r05bio4(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio4(p.k*n+1,C_help_r05bio4(n,p.k)); },
  ln:(x,p,r)=>'more than '+p.k+' × '+qs(x)+': '+r});
sd('5·bio4.counts','5·bio4','depths, steps and generations',()=>pick([1,2,3,4,5,6,8,10]));
