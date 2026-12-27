/* 5·inde16 Should a Factory Make the Part or Buy It, and From Whom? (industrial engineering, rung 5: fractions allowed).
   Techniques: build-up, break-even, avoidable-cost, owning-cost, gate-and-score. Numbers only from the page: a blank of 0.8 kg at
   4 a kilogram, 4 lathe minutes at an hour rate of 60, an operator at 36 an hour tending three lathes, setting up 2 hours at 100 for
   a batch of 400, a tip edge of 4 for 40 shafts, overhead 25%, 10.75; a lathe's 30,000 a year, 5 a shaft made, 11 a shaft bought,
   5000; avoidable 5.00, 1.50 a minute lost on a full lathe; owning costs 9.50 + 1.20 + 0.40 + 0.60 + 0.30 = 12.00 and
   11.00 + 0.20 + 0.10 + 0.15 + 0.05 = 11.50; scores out of 10 as lowest owning cost over this one. The page names no currency:
   its money is carried as dollars. Other rates, prices and batches are stated cases. All techniques linked. */
//@nl
const W_r05inde16=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* build-up: setting up shared over the batch, hours times the rate over the parts */
nl('5·inde16.setup',{cite:'the build-up technique',mk:()=>pick([{h:2,c:100},{h:1,c:60},{h:3,c:80},{h:2,c:90}]),
  say:(p,x,nm)=>'setting up a lathe for a batch of '+nm+' shafts takes '+p.h+' hour'+(p.h===1?'':'s')+' at '+p.c+' dollars an hour; give the setting-up cost each shaft carries, in dollars',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?Q(p.h*p.c,n):null; },
  w:(x,p)=>{ const n=wh(x), r=Q(p.h*p.c,n); return W_r05inde16(r,[['the setting up is not shared over the batch',p.h*p.c],['the hours are shared but not priced',Q(p.h,n)],['the rate is shared and the hours left out',Q(p.c,n)]]); },
  ln:(x,p,r)=>p.h+' × '+p.c+' ÷ '+qs(x)+' = '+r});
/* avoidable-cost: on a full machine, the minutes a part takes cost what the job pushed off would earn in them */
nl('5·inde16.lost',{cite:'the avoidable-cost technique',mk:()=>pick([{e:Q(3,2),t:'1.50'},{e:Q(2),t:'2'},{e:Q(1),t:'1'},{e:Q(5,2),t:'2.50'}]),
  say:(p,x,nm)=>'a part takes '+nm+' minutes on a lathe that is full, and the job it would push off earns '+p.t+' dollars a minute; give the earnings lost by making the part, in dollars',
  f:(x,p)=>qpos(x)?qm(x,p.e):null,
  w:(x,p)=>W_r05inde16(qm(x,p.e),[['the earnings a minute are given, not for the part’s minutes',p.e],['the minutes are divided by the earnings',qd(x,p.e)],['the earnings are added to the minutes',qa(x,p.e)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.t+' = '+r});
/* gate-and-score: a supplier's cost score out of 10, the lowest owning cost over this supplier's */
nl('5·inde16.score',{cite:'the gate-and-score technique',mk:()=>pick([{l:Q(23,2),t:'11.50'},{l:Q(10),t:'10'},{l:Q(9),t:'9'},{l:Q(12),t:'12'}]),
  say:(p,x,nm)=>'the lowest owning cost of a shaft among the suppliers who pass the gate is '+p.t+' dollars, and this supplier’s is '+nm+'; give its cost score out of 10',
  f:(x,p)=>qpos(x)&&!qlt(x,p.l)&&qlt(x,qm(p.l,Q(3)))?qm(qd(p.l,x),Q(10)):null,
  w:(x,p)=>W_r05inde16(qm(qd(p.l,x),Q(10)),[['the costs are put the wrong way up',qm(qd(x,p.l),Q(10))],['the ratio is not turned into a score out of 10',qd(p.l,x)],['the gap is scored, not the ratio',qsub(Q(10),qsub(x,p.l))]]),
  ln:(x,p,r)=>p.t+' ÷ '+qs(x)+' × 10 = '+r});
sd('5·inde16.counts','5·inde16','batches, minutes and owning costs',()=>pick([pick([400,200,100,50,40]),pick([3,4,5,6]),pick([12,Q(23,2),11,15,Q(25,2)])]));
//@st
const V_r05inde16=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* build-up: lathe minutes to the machine and operator cost of a part, the hour rate and the wage shared among the lathes tended */
T('5·inde16.machine','5·inde16','minutes','dollars','the build-up technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>600) return null; const m=pk([[60,36,3],[60,36,3],[90,36,3],[60,30,2],[120,48,4]].filter(m=>nice(qm(q.v,qa(Q(m[0],60),Q(m[1],60*m[2])))))); return m?{r:m[0],w:m[1],n:m[2]}:null; },
  p=>'that is how long a lathe works on one part; the lathe’s hour rate is '+p.r+' dollars, and one operator paid '+p.w+' dollars an hour tends '+p.n+' such lathes: find the machine and operator cost of the part, in dollars',
  (p,x)=>qm(x,qa(Q(p.r,60),Q(p.w,60*p.n))),
  (p,x)=>V_r05inde16(qm(x,qa(Q(p.r,60),Q(p.w,60*p.n))),[[qm(x,qa(Q(p.r,60),Q(p.w,60))),'the operator’s wage is not shared among the lathes'],[qm(x,Q(p.r,60)),'the operator is left out'],[qm(x,Q(p.r+p.w)),'the hour rates are used as rates a minute']]));
/* build-up: a part's direct cost to its cost with overhead, a share of the direct cost added on */
T('5·inde16.overhead','5·inde16','dollars','dollars','the build-up technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const o=pk([25,25,20,30,40].filter(o=>nice(qm(q.v,Q(100+o,100))))); return o?{o}:null; },
  p=>'that is the direct cost of a part, its material, machine time, labour, setting up and tool wear; the factory adds overhead, its shared costs, at '+p.o+'% of the direct cost: find the part’s build-up cost, in dollars',
  (p,x)=>qm(x,Q(100+p.o,100)),
  (p,x)=>V_r05inde16(qm(x,Q(100+p.o,100)),[[qm(x,Q(p.o,100)),'only the overhead is given'],[qa(x,Q(p.o)),'the percent is added as dollars'],[qm(x,Q(100-p.o,100)),'the overhead is taken off, not added']]));
/* break-even: a make choice's fixed cost a year to the yearly volume at which making and buying cost the same */
T('5·inde16.breakeven','5·inde16','dollars a year','units','the break-even technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<1000||qf(q.v)>99999) return null; const m=pk([[11,5],[11,5],[14,8],[10,6],[9,5],[12,7],[8,6],[7,4],[12,9]].filter(m=>qd(q.v,Q(m[0]-m[1])).q===1)); return m?{b:m[0],c:m[1]}:null; },
  p=>'that is what a factory pays each year for a machine to make a part, whatever it makes; each part made costs '+p.c+' dollars more, and a supplier sells the part at '+p.b+' dollars: find the break-even volume, the parts a year at which making and buying cost the same',
  (p,x)=>qd(x,Q(p.b-p.c)),
  (p,x)=>V_r05inde16(qd(x,Q(p.b-p.c)),[[qd(x,Q(p.b)),'the fixed cost is divided by the price alone'],[qd(x,Q(p.c)),'the fixed cost is divided by the cost of making one'],[qd(x,Q(p.b+p.c)),'the price and the cost a part are added, not taken one from the other']]));
/* owning-cost: a supplier's price to its owning cost a part, freight, bad parts, stock held and late risk added on */
T('5·inde16.owning','5·inde16','dollars','dollars','the owning-cost technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<2||qf(q.v)>100) return null; return pk([{s:'a supplier abroad, its parts by sea',f:'1.20',b:'0.40 (2 in 100 bad, at 20 each)',h:'0.60',l:'0.30',a:Q(5,2)},{s:'a supplier an hour away',f:'0.20',b:'0.10 (1 in 200 bad, at 20 each)',h:'0.15',l:'0.05',a:Q(1,2)}]); },
  p=>'that is the price of a part from '+p.s+'; per part, freight, duty and delivery add '+p.f+', catching and replacing bad parts '+p.b+', holding the stock its lead time needs '+p.h+' and the risk of a late delivery '+p.l+': find the cost to own one, in dollars',
  (p,x)=>qa(x,p.a),
  (p,x)=>V_r05inde16(qa(x,p.a),[[x,'the price is taken as the whole cost'],[qa(x,qm(p.a,Q(1,2))),'only freight and stock are counted, about half of the extras'],[qm(x,p.a),'the extras are multiplied by the price, not added']]),{par:1});
//@src
S('5·inde16.s_lathe','5·inde16','minutes','a part on a lathe',()=>{ const n=pk([3,4,4,5,6,10]), w=pk(WHO); return {v:Q(n),story:w+' times a part on a computer-run lathe at '+AT()+': '+n+' minutes from bar to parting off.'}; });
S('5·inde16.s_fixed','5·inde16','dollars a year','a new machine’s yearly cost',()=>{ const n=pk([30000,24000,18000,36000,12000]), w=pk(WHO); return {v:Q(n),story:w+' works out the yearly cost of a new lathe at '+AT()+', its price shared over its life plus upkeep: '+n.toLocaleString('en-US')+' dollars a year.'}; });
S('5·inde16.s_quote','5·inde16','dollars','a supplier’s quote',()=>{ const n=pk([[Q(19,2),'9.50'],[Q(11),'11'],[Q(14),'14'],[Q(10),'10']]), w=pk(WHO); return {v:n[0],story:w+' gets a supplier’s quote for a turned part at '+AT()+': '+n[1]+' dollars a part.'}; });
