/* 14·econ4 Where Do Two Bargainers Meet? (economics, rung 14). Techniques: range, trade, settlement, product, best-share, offers,
   equal-shares. Numbers only from the page: a bicycle between $300 and $400; a claim of $10,000 at a chance of 0.6, $1,500 each to go to
   court, so 4,500 to 7,500; a stall clearing $120 with walk-away points 20 and 40, split 50 and 70; $100 shrinking to 60 and then 36
   over three offers, first offer keeping 76. Other sums, chances, costs and shrink rates are cases.
   No link: range (the two walk-away points are read, not worked out), trade (a table of points, not an amount carried), best-share
   (its split solves s = 1 − s², an irrational root) and equal-shares (worth growing as a square root; its answer is the even split). */
//@nl
const W3_r14econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* offers: three offers, the sum shrinking to d of itself at each refusal; the first offerer keeps S(1 − d + d²) */
nl('14·econ4.offers',{cite:'the offers technique',mk:()=>({d:pick([Q(3,5),Q(1,2),Q(2,3),Q(3,4),Q(2,5)])}),
  say:(p,x,nm)=>'two sides split '+nm+' dollars by turns of offers, three at most; each refusal shrinks the sum to '+qs(p.d)+' of itself and passes the offer to the other side, and the last offer takes all; give what the first offerer keeps',
  f:(x,p)=>{ const S=wh(x); return S&&S>=10&&S<=900?qm(x,qa(qsub(Q(1),p.d),qm(p.d,p.d))):null; },
  w:(x,p)=>W3_r14econ4(qm(x,qa(qsub(Q(1),p.d),qm(p.d,p.d))),[['the sum is split in half, as if offers did not matter',qm(x,Q(1,2))],['the last round’s share, d² of the sum, is given',qm(x,qm(p.d,p.d))],['the game is taken as two offers, not three',qm(x,qsub(Q(1),p.d))],['the second offerer’s keep is given',qm(x,qsub(p.d,qm(p.d,p.d)))]]),
  ln:(x,p,r)=>qs(x)+' · (1 − '+qs(p.d)+' + '+qs(qm(p.d,p.d))+') = '+r});
sd('14·econ4.sums','14·econ4','sums of dollars to split',()=>pick([20,50,60,100,120,200,250,300,500]));
//@st
const OK_r14econ4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V3_r14econ4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14econ4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r14econ4=(a,b)=>qa(a,qn(b));
/* product: a sum shared, with walk-away points a and b, to the first side's share, a + (S − a − b) ÷ 2 */
const F_r14econ4_split=(p,x)=>qa(Q(p.a),qd(sub_r14econ4(x,Q(p.a+p.b)),Q(2)));
T('14·econ4.split','14·econ4','dollars','dollars','the product technique',
  (q,c)=>{ const cs=[[20,40],[30,30],[10,50],[25,45],[40,20],[60,40],[100,200],[200,100],[15,25]].filter(([a,b])=>qf(q.v)>a+b+4&&qf(q.v)<=20000&&OK_r14econ4(F_r14econ4_split({a,b},q.v))); const k=cs.length?pk(cs):null; return k?{a:k[0],b:k[1]}:null; },
  p=>'that is what two partners clear together, and if they fail to agree one could earn $'+p.a+' alone and the other $'+p.b+'; the split that makes the product of their gains above going alone greatest gives each its walk-away point and half of what is left: find the first partner’s share, in dollars',
  F_r14econ4_split,
  (p,x)=>V3_r14econ4(F_r14econ4_split(p,x),[[qd(x,Q(2)),'the whole sum is halved, not what is left above the walk-away points'],[qd(sub_r14econ4(x,Q(p.a+p.b)),Q(2)),'only the gain above going alone is given'],[qa(Q(p.a),qd(sub_r14econ4(x,Q(p.a)),Q(2))),'the other partner’s walk-away point is forgotten'],[qa(Q(p.b),qd(sub_r14econ4(x,Q(p.a+p.b)),Q(2))),'the other partner’s walk-away point is added']]));
/* settlement: a claim to the least the claimant takes rather than go to court, p × claim − c */
T('14·econ4.settle','14·econ4','dollars','dollars','the settlement technique',
  (q,c)=>{ const cs=[]; [Q(3,5),Q(1,2),Q(2,5),Q(3,4),Q(4,5)].forEach(pr=>[500,1000,1500,2000,100,200,50].forEach(k=>{ const v=sub_r14econ4(qm(q.v,pr),Q(k)); if(qf(q.v)<=40000&&qf(v)>=qf(q.v)/10&&OK_r14econ4(v)) cs.push({pr,k}); })); return cs.length?pk(cs):null; },
  p=>'that is what a claimant says is owed, and both sides’ lawyers think a court would award it with a chance of '+qs(p.pr)+'; going to court costs each side $'+p.k.toLocaleString('en-US')+', win or lose: find the least settlement the claimant should take rather than go to court, in dollars',
  (p,x)=>sub_r14econ4(qm(x,p.pr),Q(p.k)),
  (p,x)=>V3_r14econ4(sub_r14econ4(qm(x,p.pr),Q(p.k)),[[qm(x,p.pr),'the cost of going to court is forgotten'],[qa(qm(x,p.pr),Q(p.k)),'the payer’s most, the cost added, is given'],[sub_r14econ4(x,Q(p.k)),'the chance is forgotten, as if the award were sure'],[sub_r14econ4(qm(x,p.pr),Q(2*p.k)),'both sides’ costs are taken off']]));
//@src
S('14·econ4.s_claim','14·econ4','dollars','an unpaid bill',()=>{ const n=pk([4000,6000,8000,10000,12000,20000]), w=pk(WHO); return {v:Q(n),story:w+' says a firm at '+AT()+' never paid for work done: '+n.toLocaleString('en-US')+' dollars.'}; });
S('14·econ4.s_stall','14·econ4','dollars','what a shared stall clears',()=>{ const n=pk([100,120,150,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' runs a stall with a partner at '+AT()+': together they clear '+n+' dollars a day.'}; });
