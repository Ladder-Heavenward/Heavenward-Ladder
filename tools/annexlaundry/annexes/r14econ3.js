/* 14·econ3 How Do You Pay for Something Everyone Shares? (economics, rung 14). Techniques: giving, commons, personal-price, pledge,
   equal-share, square-price, bargain, shrink-and-share, fee-and-share. Numbers only from the page: a pot doubled and shared four ways
   (each dollar brings back 0.50); goats earning $60 less $1 a goat, kept for $10, so 50 net, herd 50n over n + 1 (25 for the group,
   40 for four); trees worth 20 − t and 10 − t/2, cost 15, personal prices 10 and 5; a $100 bus shared as riders refuse (20, 25, 33.33);
   n votes cost n² credits, buy about w/2 (10 gives 5, 4 gives 2); the h-th hour of baking earns 50 − 5h, smoke costs $20 an hour, six
   hours; a fee of $50 a tonne returned by head, average 10 tonnes (6 t gives +200). Other pots, herds, rates and fees are cases.
   No link: pledge (the bonus decides a choice, not an amount) and shrink-and-share (two moving shares read from a plan, and the page's
   own steps round to approximate shares). */
//@nl
const W3_r14econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* commons: n herders on one common, each goat netting m dollars less 1 for every goat on it, end at a herd of m·n ÷ (n + 1) */
nl('14·econ3.herd',{cite:'the commons technique',mk:()=>({m:pick([50,40,60,30,48,36])}),
  say:(p,x,nm)=>'on a shared common each goat nets '+p.m+' dollars a season, after its keep, less 1 dollar for every goat on the common, and '+nm+' herders each choose their own herd alone; give the whole herd they end at',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=11?Q(p.m*n,n+1):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r14econ3(Q(p.m*n,n+1),[['the group’s best herd, where its own slope is zero, is given',Q(p.m,2)],['the herd is taken to run on until a goat nets nothing',p.m],['each herder is taken to bear the whole fall, not his share, and the herd is split by n',Q(p.m,2*n)],['the count of herders is put below as n, not n + 1',Q(p.m*n,n+2)]]); },
  ln:(x,p,r)=>'herd = '+p.m+' · n ÷ (n + 1) = '+p.m+' · '+qs(x)+' ÷ '+(wh(x)+1)+' = '+r});
/* square-price: n votes cost n² credits, the n-th about 2n, so a member worth w credits a vote buys w ÷ 2 */
nl('14·econ3.votes',{cite:'the square-price technique',mk:()=>({}),
  say:(p,x,nm)=>'a club prices votes so that n votes cost n² credits, and a member’s worth for each vote on one question is '+nm+' credits; give the votes the member buys, where the next vote’s cost, about 2n, meets the worth',
  f:x=>{ const w=wh(x); return w&&w>=2&&w<=400&&w%2===0?Q(w/2):null; },
  w:x=>{ const w=wh(x); return W3_r14econ3(Q(w/2),[['each vote is taken to cost one credit, so the worth is spent a credit a vote',w],['the worth is doubled, not halved',2*w],['the slope of n² is taken as 4n',Q(w,4)],['the slope of n² is taken as n',w]]); },
  ln:(x,p,r)=>'2n = '+qs(x)+', so n = '+qs(x)+' ÷ 2 = '+r});
/* square-price: n votes cost n² credits in all */
nl('14·econ3.credits',{cite:'the square-price technique',mk:()=>({}),
  say:(p,x,nm)=>'a club prices votes so that n votes cost n² credits; a member buys '+nm+' votes on one question; give the credits they cost',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W3_r14econ3(Q(n*n),[['each vote is taken to cost one credit',n],['only the last vote’s cost, 2n − 1, is given',2*n-1],['the votes are doubled, not squared',2*n],['the cost is taken as (n + 1)²',(n+1)*(n+1)]]); },
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* personal-price: a household whose t-th unit is worth a − t ÷ k pays, at the right amount t, a − t ÷ k a unit */
nl('14·econ3.price',{cite:'the personal-price technique',mk:()=>pick([{a:20,k:1},{a:10,k:2},{a:30,k:2},{a:24,k:3},{a:40,k:4},{a:15,k:1}]),
  say:(p,x,nm)=>'a shared green gets '+nm+' trees, the number the sum-of-worths test gives, and to one household the t-th tree is worth '+p.a+' − '+(p.k===1?'t':'t/'+p.k)+' dollars; give that household’s personal price for a tree, in dollars',
  f:(x,p)=>{ const t=wh(x); return t&&t>=1&&t<p.a*p.k?qsub(Q(p.a),Q(t,p.k)):null; },
  w:(x,p)=>{ const t=wh(x); return W3_r14econ3(qsub(Q(p.a),Q(t,p.k)),[['the worth of the first tree is charged',p.a],['the fall in worth is charged, not the worth left',Q(t,p.k)],['the fall is taken as t, the divisor left off',p.a-t],['the worth of one tree more than the right number is charged',qsub(Q(p.a),Q(t+1,p.k))]]); },
  ln:(x,p,r)=>p.a+' − '+qs(x)+(p.k===1?'':' ÷ '+p.k)+' = '+r});
sd('14·econ3.counts','14·econ3','herders, votes, worths and trees',()=>pick([pick([2,3,4,5,6,8,10]),pick([4,6,8,10,12,20]),pick([3,5,6,8,10,12])]));
//@st
const OK_r14econ3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V3_r14econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14econ3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r14econ3=(a,b)=>qa(a,qn(b));
const qlt_r14econ3=(a,b)=>a.p*b.q<b.p*a.q;
/* giving: dollars put into a pot multiplied by g and shared by n, to dollars back to the giver */
T('14·econ3.pot','14·econ3','dollars','dollars','the giving technique',
  (q,c)=>{ const cs=[]; [[2,4],[2,5],[3,4],[3,5],[3,6],[2,8],[3,10],[4,6],[2,3]].forEach(([g,n])=>{ if(OK_r14econ3(qm(q.v,Q(g,n)))&&qf(q.v)<=5000) cs.push({g,n}); }); return cs.length?pk(cs):null; },
  p=>'that is what one person puts into a shared pot, which is multiplied by '+p.g+' and shared equally among '+p.n+' people, whoever put in what: find what comes back to that giver, in dollars',
  (p,x)=>qm(x,Q(p.g,p.n)),
  (p,x)=>V3_r14econ3(qm(x,Q(p.g,p.n)),[[qm(x,Q(p.g)),'the pot is taken as coming back to the giver whole'],[qd(x,Q(p.n)),'the growth of the pot is forgotten'],[sub_r14econ3(x,qm(x,Q(p.g,p.n))),'the giver’s loss is given, not what comes back'],[qm(x,Q(p.n,p.g)),'the share is turned over']]));
/* equal-share: the cost of a shared trip to each rider's share once n riders accept */
T('14·econ3.share','14·econ3','dollars','dollars','the equal-share technique',
  (q,c)=>{ const n=pk([2,3,4,5,6,8,10].filter(n=>OK_r14econ3(qd(q.v,Q(n)))&&OK_r14econ3(qd(q.v,Q(n+1)))&&qf(q.v)<=20000)); return n?{n}:null; },
  p=>'that is the cost of a shared trip, offered in equal shares; after everyone who refuses is dropped and the share worked out again, '+p.n+' riders accept: find each rider’s share, in dollars',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V3_r14econ3(qd(x,Q(p.n)),[[qd(x,Q(p.n+1)),'a rider who refused is still counted in the share'],[qm(x,Q(p.n)),'the cost is multiplied by the riders'],[qd(x,Q(p.n-1)),'one of the riders who accept is left out of the count']]));
/* bargain: the damage an hour of smoke does to the hours of work the two parties settle on, (a − d) ÷ b */
T('14·econ3.coase','14·econ3','dollars an hour','hours','the bargain technique',
  (q,c)=>{ const cs=[[50,5],[60,5],[40,4],[48,4],[36,3],[30,2],[60,4],[100,10],[120,8],[80,5],[200,20],[24,2]].filter(([a,b])=>qlt_r14econ3(q.v,Q(a))&&OK_r14econ3(qd(sub_r14econ3(Q(a),q.v),Q(b)))); const k=cs.length?pk(cs):null; return k?{a:k[0],b:k[1]}:null; },
  p=>'that is what each hour of a works’ smoke costs its neighbour; the works’ h-th hour earns it '+p.a+' − '+p.b+'h dollars, and bargaining freely the two settle where the last hour’s earnings equal the damage, whichever holds the right: find the hours of work',
  (p,x)=>qd(sub_r14econ3(Q(p.a),x),Q(p.b)),
  (p,x)=>V3_r14econ3(qd(sub_r14econ3(Q(p.a),x),Q(p.b)),[[Q(p.a,p.b),'the damage is left out, as if the works alone counted'],[qd(qa(Q(p.a),x),Q(p.b)),'the damage is added to the earnings'],[qd(sub_r14econ3(Q(p.a),x),Q(2*p.b)),'the slope of the h-th hour is doubled, as for a total']]));
/* fee-and-share: a person's tonnes to how far ahead of the fee they come, F × (average − tonnes) */
T('14·econ3.fee','14·econ3','tonnes','dollars','the fee-and-share technique',
  (q,c)=>{ const cs=[]; [50,20,25,40,100,30].forEach(F=>[10,12,15,16,20].forEach(A=>{ if(qlt_r14econ3(q.v,Q(A))&&OK_r14econ3(qm(sub_r14econ3(Q(A),q.v),Q(F)))) cs.push({F,A}); })); return cs.length?pk(cs):null; },
  p=>'that is the carbon one person causes in a year, in a town that charges a fee of $'+p.F+' on each tonne and pays it all back in equal shares per head, the average person causing '+p.A+' tonnes: find how far ahead that person comes, the share back less the fee paid, in dollars',
  (p,x)=>qm(sub_r14econ3(Q(p.A),x),Q(p.F)),
  (p,x)=>V3_r14econ3(qm(sub_r14econ3(Q(p.A),x),Q(p.F)),[[qm(x,Q(p.F)),'the fee paid is given and the share back forgotten'],[Q(p.A*p.F),'the share back is given and the fee paid forgotten'],[sub_r14econ3(Q(p.A),x),'the tonnes below the average are given, not their fee'],[qm(qa(Q(p.A),x),Q(p.F)),'the fee is added to the share back']]));
//@src
S('14·econ3.s_pot','14·econ3','dollars','money put into a shared pot',()=>{ const n=pk([10,12,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' puts money into a shared pot at '+AT()+': '+n+' dollars.'}; });
S('14·econ3.s_smoke','14·econ3','dollars an hour','smoke damage next door',()=>{ const n=pk([10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' reckons at '+AT()+' that each hour of smoke from the works next door costs '+n+' dollars an hour in cleaning.'}; });
S('14·econ3.s_carbon','14·econ3','tonnes','a person’s carbon in a year',()=>{ const n=pk([4,5,6,8,9]), w=pk(WHO); return {v:Q(n),story:w+' adds up the carbon caused in a year at '+AT()+': '+n+' tonnes.'}; });
