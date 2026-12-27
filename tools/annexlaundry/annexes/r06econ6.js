/* 6·econ6 How Do You Choose When You Cannot Know the Odds? (economics). Techniques: worst-case, blend, least-shortfall,
   fixed-order, good-enough, worst-off, product. Numbers only from the page: a stall's profits 100, 20, 10 ... (coins, here taken as
   dollars, the web's money unit); blend weights 1/2 and 1/10; marks out of 10 weighed 3, 2, 1; free hours 12, 11, 1 ... and their
   products; a column doubled multiplies every product by 2. Cases in the links are made-up teaching numbers.
   No link: the worst-case and worst-off rules read one cell of a row and pick a row, and the good-enough rule says yes or no to an
   option; none turns an amount into another amount (the blend link covers the worst and best cells). */
//@nl
const W3_r06econ6=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r06econ6=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* every-column-alike: a row's total over its number of cells is its average, and ranks the rows the same way */
nl('6·econ6.avg',{cite:'the least-shortfall technique',mk:()=>({n:pick([3,4,5])}),
  say:(p,x,nm)=>'a row of a choice table has '+p.n+' cells, one for each way things may turn out, and they add to '+nm+'; counting every column alike, give the row’s average cell',
  f:(x,p)=>qpos(x)&&x.p<=999?OK_r06econ6(qd(x,Q(p.n))):null,
  w:(x,p)=>W3_r06econ6(qd(x,Q(p.n)),[['the total is multiplied by the number of cells',qm(x,Q(p.n))],['the total is taken as the average',x],['one cell too few is counted',qd(x,Q(p.n-1))],['one cell too many is counted',qd(x,Q(p.n+1))]]),
  ln:(x,p,r)=>'average = total ÷ cells = '+qs(x)+' ÷ '+p.n+' = '+r});
/* fixed-order: the weighted sum it can disagree with, first criterion 3 times, second twice, third once */
nl('6·econ6.weigh',{cite:'the fixed-order technique',mk:()=>({a:rint(2,10),b:rint(1,10)}),
  say:(p,x,nm)=>'an option has '+nm+' marks out of 10 on the first criterion, '+p.a+' on the second and '+p.b+' on the third; counting the first 3 times, the second twice and the third once, give its weighted sum',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=10?Q(3*n+2*p.a+p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06econ6(Q(3*n+2*p.a+p.b),[['the marks are added with no weights',n+p.a+p.b],['the weights are turned round, the first counted once and the third 3 times',n+2*p.a+3*p.b],['only the first criterion is weighed, as the fixed order would look first',3*n],['the second criterion is counted once, not twice',3*n+p.a+p.b]]); },
  ln:(x,p,r)=>'3 · '+qs(x)+' + 2 · '+p.a+' + '+p.b+' = '+r});
/* product: a row's gains multiplied together */
nl('6·econ6.prod',{cite:'the product technique',mk:()=>({a:pick([2,3,4,5,6,7,8]),b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'in a table of people one row leaves one person '+nm+' free hours above the no-agreement point, another '+p.a+' and a third '+p.b+'; give the row’s product of gains',
  f:(x,p)=>qpos(x)&&!qe(x,Q(1))?OK_r06econ6(qm(x,Q(p.a*p.b))):null,
  w:(x,p)=>W3_r06econ6(qm(x,Q(p.a*p.b)),[['the gains are added, as the sum rule does',qa(x,Q(p.a+p.b))],['the third person is left out',qm(x,Q(p.a))],['only the two others are multiplied',Q(p.a*p.b)],['the first gain is doubled, not multiplied',qa(qm(x,Q(2)),Q(p.a*p.b))]]),
  ln:(x,p,r)=>qs(x)+' · '+p.a+' · '+p.b+' = '+r});
/* product: one person's column counted in a unit k times smaller multiplies every product by k */
nl('6·econ6.rescale',{cite:'the product technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a row’s product of gains is '+nm+'; one person now counts their gains in a unit '+p.k+' times smaller, so each of their gains is '+p.k+' times as large; give the row’s new product',
  f:(x,p)=>qpos(x)?OK_r06econ6(qm(x,Q(p.k))):null,
  w:(x,p)=>W3_r06econ6(qm(x,Q(p.k)),[['the product is taken not to change, as the pick does not',x],['every person’s column is multiplied',qm(x,Q(p.k*p.k*p.k))],['the number is added to the product, as a sum would change',qa(x,Q(p.k))],['the product is divided, not multiplied',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>'one factor × '+p.k+': '+qs(x)+' × '+p.k+' = '+r});
sd('6·econ6.marks','6·econ6','marks, cells and products',()=>pick([pick([3,6,7,8,9,10]),pick([120,130,148,90]),pick([132,216,252,320])]));
//@st
const S_r06econ6=(a,b)=>qa(a,qn(b)), E_r06econ6=(a,b)=>a.p===b.p&&a.q===b.q;
const V3_r06econ6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||E_r06econ6(v,r)||o.some(z=>E_r06econ6(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* blend: a row's best cell in dollars to its blend score, worst cell and hope weight dealt */
T('6·econ6.blend','6·econ6','dollars','dollars','the blend technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const k=pk([2,5,10,18,20,30,50,100].filter(k=>k<qf(q.v))); if(!k) return null;
    const w=pk([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4),Q(1,10)].filter(w=>nice(qa(qm(w,q.v),qm(S_r06econ6(Q(1),w),Q(k)))))); return w?{k,w}:null; },
  p=>'that is the best cell of one row of a choice table; the row’s worst cell is '+p.k+' dollars, and the blend rule counts the best cell at a hope weight of '+qs(p.w)+' and the worst at the rest, 1 − '+qs(p.w)+': find the row’s blend score in dollars',
  (p,x)=>qa(qm(p.w,x),qm(S_r06econ6(Q(1),p.w),Q(p.k))),
  (p,x)=>V3_r06econ6(qa(qm(p.w,x),qm(S_r06econ6(Q(1),p.w),Q(p.k))),[[qa(qm(p.w,x),qm(p.w,Q(p.k))),'the hope weight is put on the worst cell too, not the rest'],[qa(qm(S_r06econ6(Q(1),p.w),x),qm(p.w,Q(p.k))),'the weights are swapped, the hope weight put on the worst cell'],[qm(qa(x,Q(p.k)),Q(1,2)),'the weight is ignored and best and worst are averaged'],[qa(x,Q(p.k)),'the best and worst cells are just added']]),{par:1});
/* least-shortfall: a cell in dollars to its shortfall from its column's best cell */
T('6·econ6.short','6·econ6','dollars','dollars','the least-shortfall technique',
  (q,c)=>{ if(!(q.v.p>0)||!nice(q.v)) return null; const b=pk([20,40,60,80,90,100,120,150,200,300,500].filter(b=>b>qf(q.v)&&b<=4*qf(q.v)+40)); return b?{b}:null; },
  p=>'that is one cell of a choice table, and the best cell in its column, the best choice for that way things turn out, is '+p.b+' dollars; a cell’s shortfall is its column’s best less the cell: find the cell’s shortfall in dollars',
  (p,x)=>S_r06econ6(Q(p.b),x),
  (p,x)=>V3_r06econ6(S_r06econ6(Q(p.b),x),[[qa(Q(p.b),x),'the cell is added to the best, not taken from it'],[x,'the cell itself is taken as its shortfall'],[Q(p.b),'the column’s best is taken as the shortfall'],[qm(S_r06econ6(Q(p.b),x),Q(2)),'the gap is counted twice, once each way']]),{par:1});
//@src
S('6·econ6.s_stall','6·econ6','dollars','a stall’s takings for a day',()=>{ const n=pk([20,40,60,70,80,90,100]), w=pk(WHO); return {v:Q(n),story:w+' counts the profit of a stall on one fair day at '+AT()+': '+n+' dollars.'}; });
