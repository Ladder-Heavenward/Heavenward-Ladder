/* 27·logi2 How Do You Weigh Things That Cannot Be Added? (logistics, rung 27). Techniques: ladder, best-and-worst, leaning, worth,
   ideal-distance, outranking, three-kinds, belief-spread, order-only.
   The page's amounts (rent in thousands a month, a cost in thousands a year, square metres of floor) carry no currency or are read as
   scores, so no stations and no sources: number links only, on the counts, scores and shares the page works with.
   Numbers from the page: weights multiplied down a path (0.5 × 0.6); 2n − 3 judgements for the best-and-worst technique; straight worths
   from 0 at the worst to 1 at the best (access 2 to 9); closeness d₋/(d₊ + d₋); measured shares by reciprocals of cost (100, 200, 400 thousand give
   4/7, 2/7, 1/7; the cards count in hundred thousands); belief spreads scored with poor 0, fair 1/2, good 1, the unassigned share counted at the worst for the low end.
   No link: leaning needs the whole influence grid; outranking gives a verdict (beats, vetoed, no verdict), not an amount; the order-only
   balance point for three criteria has eighteenths, past what a card shows. */
//@nl
const W_r27logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const qf_r27logi2=a=>a.p/a.q;
const G_r27logi2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* ladder: an option's share through one criterion is its local weight times the criterion's weight */
nl('27·logi2.path',{cite:'the ladder technique',mk:()=>({w:pick([Q(1,2),Q(1,4),Q(1,3),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'in a decision ladder a criterion carries weight '+qs(p.w)+', and an option’s local weight under that criterion is '+nm+' hundredths; give, in hundredths, the part of the option’s total that comes down that path',
  f:(x,p)=>x.p>0&&x.p<100*x.q?G_r27logi2(qm(x,p.w)):null,
  w:(x,p)=>W_r27logi2(qm(x,p.w),[['the criterion’s weight is added as hundredths, not multiplied',qa(x,qm(p.w,Q(100)))],['the criterion’s weight is left out',x],['the local weight is divided by the criterion’s weight',qd(x,p.w)]]),
  ln:(x,p,r)=>qs(p.w)+' × '+qs(x)+' = '+r});
/* best-and-worst: the best against each other and each other against the worst, 2n − 3 judgements */
nl('27·logi2.bw',{cite:'the best-and-worst technique',mk:()=>({}),
  say:(p,x,nm)=>'a choice has '+nm+' criteria; the best is judged against each other criterion and each other criterion against the worst; give how many judgements that takes',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=60?Q(2*n-3):null; },
  w:x=>{ const n=wh(x); return W_r27logi2(Q(2*n-3),[['every pair is judged, as in a full grid',Q(n*(n-1)/2)],['the best against the worst is counted twice',Q(2*n-2)],['only the best against the others is counted',Q(n-1)],['the best and the worst are each set against all, themselves too',Q(2*n)]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 3 = '+r});
/* worth: a straight worth curve, 0 at the worst level and 1 at the best */
nl('27·logi2.worth',{cite:'the worth technique',mk:()=>{ const c=pick([[2,9],[1,8],[0,10],[1,9],[2,8],[0,12],[1,7],[3,9],[0,6]]); return {lo:c[0],hi:c[1]}; },
  say:(p,x,nm)=>'a criterion is scored from '+p.lo+' at the worst level considered to '+p.hi+' at the best, and its worth curve is taken as straight; an option scores '+nm+'; give its worth, from 0 to 1',
  f:(x,p)=>x.p>0&&qf_r27logi2(x)>p.lo&&qf_r27logi2(x)<p.hi?G_r27logi2(qd(qa(x,Q(-p.lo)),Q(p.hi-p.lo))):null,
  w:(x,p)=>W_r27logi2(qd(qa(x,Q(-p.lo)),Q(p.hi-p.lo)),[['the score is divided by the best, the worst level not taken off',qd(x,Q(p.hi))],['the curve is turned round, the best scoring 0',qd(qa(Q(p.hi),qn(x)),Q(p.hi-p.lo))],['the worst is taken off the top only',qd(qa(x,Q(-p.lo)),Q(p.hi))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.lo+') ÷ ('+p.hi+' − '+p.lo+') = '+r});
/* ideal-distance: closeness is the distance from the floor over the sum of the two distances */
nl('27·logi2.close',{cite:'the ideal-distance technique',mk:()=>({dp:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'an option lies '+p.dp+' from the ideal option and '+nm+' from the floor option, in the same scaled units; give its closeness',
  f:(x,p)=>x.p>0?G_r27logi2(qd(x,qa(x,Q(p.dp)))):null,
  w:(x,p)=>W_r27logi2(qd(x,qa(x,Q(p.dp))),[['the distance from the ideal is put on top',qd(Q(p.dp),qa(x,Q(p.dp)))],['the two distances are divided, not shared out',qd(x,Q(p.dp))],['only the distance from the ideal is put below',qd(x,Q(p.dp*2))]]),
  ln:(x,p,r)=>'d₋/(d₊ + d₋) = '+qs(x)+'/('+p.dp+' + '+qs(x)+') = '+r});
/* three-kinds: an option's measured share is the reciprocal of its cost over the sum of all the reciprocals */
nl('27·logi2.measured',{cite:'the three-kinds technique',mk:()=>{ const c=pick([[2,4],[1,4],[1,2],[1,1],[2,2],[3,6],[4,4],[2,6],[3,3]]); return {a:c[0],b:c[1]}; },
  say:(p,x,nm)=>'three sites cost '+nm+', '+p.a+' and '+p.b+' hundred thousand a year; give the first site’s measured share, the reciprocal of its cost over the sum of all three reciprocals',
  f:(x,p)=>{ if(!(x.p>0)) return null; const ra=Q(1,p.a), rb=Q(1,p.b), rx=qd(Q(1),x); return G_r27logi2(qd(rx,qa(rx,qa(ra,rb)))); },
  w:(x,p)=>{ const ra=Q(1,p.a), rb=Q(1,p.b), rx=qd(Q(1),x), s=qa(x,Q(p.a+p.b)); return W_r27logi2(qd(rx,qa(rx,qa(ra,rb))),[['cost shares are taken, so the dearest scores most',qd(x,s)],['all three sites are taken as equal',Q(1,3)],['the first site’s own reciprocal is left out of the sum',qd(rx,qa(ra,rb))],['the cheaper sites’ share is given',qd(qa(ra,rb),qa(rx,qa(ra,rb)))]]); },
  ln:(x,p,r)=>'(1/'+qs(x)+') ÷ (1/'+qs(x)+' + 1/'+p.a+' + 1/'+p.b+') = '+r});
/* belief-spread: the low end of the score counts the unassigned share at the worst grade */
nl('27·logi2.belief',{cite:'the belief-spread technique',mk:()=>({fa:pick([10,20,30,40])}),
  say:(p,x,nm)=>'an option is believed fair with '+p.fa+' hundredths and good with the rest, save '+nm+' hundredths left unassigned; with poor worth 0, fair 50 and good 100, give the low end of its score',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<100-p.fa?Q(100-n-p.fa/2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r27logi2(Q(100-n-p.fa/2),[['the unassigned share is counted at the best grade, giving the high end',Q(100-p.fa/2)],['the fair share is counted as good',Q(100-n)],['the fair share is counted as poor',Q(100-n-p.fa)]]); },
  ln:(x,p,r)=>'good '+(100-wh(x)-p.fa)+' + ½ · '+p.fa+' + 0 · '+qs(x)+' = '+r});
sd('27·logi2.counts','27·logi2','criteria counts, scores and costs',()=>pick([3,4,5,6,9,10,20,100,200,400]));
