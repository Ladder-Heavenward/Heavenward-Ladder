/* 5·bio2 How Do You Score a Piece of Land or Water? (ecology, rung 5: whole numbers only here). Techniques: scorecard, wetland,
   found-over-expected, threshold, rarity, ledger, footprint. Numbers only from the page: criteria scored 0 to 3, weights 3, 2, 2, 1;
   shares now and in the reference (bluestem 15 and 40, grama 35 and 30, herbs 10 and 20, weeds 40 and 0); ranks 1 to 5 times cover;
   families washed in, worms not on the list; hotspot tests 1,500 kinds and 70% of cover lost; one over the range in squares
   (ranges 1, 4, 10, 20); wheat 600 kg eaten, an average hectare giving about 3,000 kg a year; a hectare is 10,000 square metres.
   No link: the ledger technique counts condition as a fraction of the reference (three quarters, a quarter) and multiplies the loss
   by one and a half, so it has no whole-number step; found over expected adds chances (0.9, 0.8 ...), linked only on the count of
   listed families found. */
//@nl
const W3_r05bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r05bio2=(r,c)=>W3_r05bio2(r,c).length===3?r:null;
/* scorecard: criteria scored 0 to 3, so the most the card can give is 3 times the sum of the weights */
const C_most_r05bio2=n=>[['the weights are added and not multiplied by the top score',n],['the scale 0 to 3 is taken as four points',4*n],['the top score is added to the weights, not multiplied',n+3],['the top score is taken as 2',2*n]];
nl('5·bio2.most',{cite:'the scorecard technique',mk:()=>({}),
  say:(p,x,nm)=>'a scorecard scores each criterion from 0 to 3 and multiplies each score by its weight, and its weights add to '+nm+'; give the most the card could give, the number every total is divided by',
  f:x=>{ const n=wh(x); return n>=2&&n<=99?OK_r05bio2(3*n,C_most_r05bio2(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio2(3*n,C_most_r05bio2(n)); },
  ln:(x,p,r)=>'3 × '+qs(x)+' = '+r});
/* scorecard, reference built in: each kind adds the smaller of its share now and its share in the reference */
const C_small_r05bio2=(n,r)=>[['the larger share is taken, so a kind past the reference earns extra',Math.max(n,r)],['the two shares are added',n+r],['the gap between the shares is taken',Math.abs(n-r)],['the reference share is taken whatever the range holds',r]];
nl('5·bio2.smaller',{cite:'the scorecard technique',mk:()=>({r:pick([10,20,30,40,50])}),
  say:(p,x,nm)=>'a plant kind makes up '+nm+' percent of a range now, and '+p.r+' percent of the reference an ungrazed range of that soil settles to; give what it adds to the range’s condition score',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1&&n<=100)||n===p.r) return null; const r=Math.min(n,p.r); return OK_r05bio2(r,C_small_r05bio2(n,p.r)); },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio2(Math.min(n,p.r),C_small_r05bio2(n,p.r)); },
  ln:(x,p,r)=>'the smaller of '+qs(x)+' and '+p.r+' = '+r});
/* wetland: each kind adds its cover times its rank to the sum that the total cover later divides */
const C_rank_r05bio2=(n,k)=>[['the cover and the rank are added',n+k],['the rank is left out',n],['the list is read from the dry end, as if 1 meant almost never in a wetland',(6-k)*n],['every kind is taken as rank 5',5*n]];
nl('5·bio2.rank',{cite:'the wetland technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a plant kind of rank '+p.k+' on the wetland list, the list running from 1, almost only in wetlands, to 5, almost never, covers '+nm+' percent of a plot; give what it adds to the plot’s sum of cover times rank',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<=100?OK_r05bio2(n*p.k,C_rank_r05bio2(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio2(n*p.k,C_rank_r05bio2(n,p.k)); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* found-over-expected: only the families on the reference list count as found */
const C_found_r05bio2=(n,k)=>[['every family in the net is counted, listed or not',n],['the unlisted families are counted instead of the listed',k],['the unlisted families are added again',n+k]];
nl('5·bio2.found',{cite:'the found-over-expected technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'kicking a stream bed washes '+nm+' families of small animals into the net, and '+p.k+' of them '+(p.k===1?'is':'are')+' not on the list of families expected there; give the number found that is set against the number expected',
  f:(x,p)=>{ const n=wh(x); return n>p.k&&n<=60?OK_r05bio2(n-p.k,C_found_r05bio2(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio2(n-p.k,C_found_r05bio2(n,p.k)); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* threshold: the loss test is at least 70% of the original plant cover; a margin on the other test makes up nothing */
const C_loss_r05bio2=n=>[['“at least 70” is read as “more than 70”',71-n],['the cover still standing is counted',100-n],['the loss already there is given',n],['the loss is added to the 70',70+n]];
nl('5·bio2.loss',{cite:'the threshold technique',mk:()=>({}),
  say:(p,x,nm)=>'a region holds far more than the 1,500 kinds found nowhere else that the hotspot rule asks, and has lost '+nm+' percent of its original plant cover; the rule also asks a loss of at least 70 percent, and the two tests are joined by “and”: give how many more percent it must lose before it qualifies',
  f:x=>{ const n=wh(x); return n>=1&&n<70?OK_r05bio2(70-n,C_loss_r05bio2(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio2(70-n,C_loss_r05bio2(n)); },
  ln:(x,p,r)=>'70 − '+qs(x)+' = '+r});
/* rarity: a kind counts one over its range in each square it grows in, so 1 in all, however wide its range */
const C_rare_r05bio2=n=>[['the kind is counted a full 1 in every square, as plain counting does',n],['the kind is weighted by its range instead of one over it',n*n],['the square being scored is left out of the range',n-1]];
nl('5·bio2.rare',{cite:'the rarity technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant kind grows in '+nm+' squares of a map, and each square’s rarity score counts it as one over the number of squares it grows in; give what it counts in all, added over every square it grows in',
  f:x=>{ const n=wh(x); return n>=3&&n<=31?OK_r05bio2(1,C_rare_r05bio2(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio2(1,C_rare_r05bio2(n)); },
  ln:(x,p,r)=>qs(x)+' squares, each counting one over '+qs(x)+': '+r});
sd('5·bio2.counts','5·bio2','weights, shares, ranges and covers',()=>pick([4,8,10,15,20,30,35,40,50]));
//@st
const V3_r05bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[0].p===v)) continue; o.push([Q(v),why]); } return o.slice(0,3); };
SING['hectares']='hectare';
/* footprint: kilograms of wheat used in a year to hectares of wheat field, at about 3,000 kg a hectare a year */
const C_land_r05bio2=n=>[[n/1000,'the kilograms are turned into tonnes and taken as hectares'],[n/300,'a nought is dropped from the yield'],[n/6000,'the yield is counted twice, as if a field gave two harvests'],[n/1500,'the yield is halved']];
T('5·bio2.land','5·bio2','kilograms','hectares','the footprint technique',
  q=>{ if(q.v.q!==1) return null; const n=q.v.p; return n>=3000&&n<=60000&&n%3000===0&&V3_r05bio2(n/3000,C_land_r05bio2(n)).length===3?{}:null; },
  ()=>'that is the wheat a household or a village eats in a year, and an average hectare of wheat field gives about 3,000 kg a year; the amount over the yield is the land it takes: find that land in hectares',
  (p,x)=>qd(x,Q(3000)),
  (p,x)=>V3_r05bio2(x.p/3000,C_land_r05bio2(x.p)));
/* footprint: hectares to square metres, a hectare being a square 100 metres a side */
T('5·bio2.sqm','5·bio2','hectares','square metres','the footprint technique',
  q=>q.v.q===1&&q.v.p>=1&&q.v.p<=9?{}:null,
  ()=>'that is an area of land, and a hectare is a square 100 metres a side, which is 10,000 square metres: find the area in square metres',
  (p,x)=>qm(x,Q(10000)),
  (p,x)=>V3_r05bio2(x.p*10000,[[x.p*1000,'a nought is dropped from the 10,000'],[x.p*100,'only one side of the square is counted'],[x.p*400,'the four sides are added round the square, not multiplied']]));
//@src
S('5·bio2.s_wheat','5·bio2','kilograms','wheat eaten in a year',()=>{ const n=pk([3000,6000,9000,12000,15000,30000]), w=pk(WHO); return {v:Q(n),story:w+' totals the wheat a village bakery uses in a year at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('5·bio2.s_site','5·bio2','hectares','meadow to be built on',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' maps a meadow a firm will build on at '+AT()+': it covers '+n+' hectares.'}; });
