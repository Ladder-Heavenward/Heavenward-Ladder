/* 39·logi Tables of Best Answers (logic, rung 39). Techniques: order-week, average-cost, runs-to-come, out-and-back, subset-table,
   edge-to-edge, halving-alignment, remembered-reading.
   Numbers only from the page: a delivery costs 50 and a bag kept a week costs 1 (no money unit is named, so costs stay plain
   numbers); n weeks have 2 to the power n − 1 plans of order weeks; a wicket one ball in five, else one run, so
   R(b, 1) = 0.8 (1 + R(b − 1, 1)); the closing link 23 + 5 = 28 km; n stops make n times 2 to the power n − 1 cells; a w by h
   sheet has w − 1 cuts down and h − 1 across; C(d) = 4 C(d − 1) + 7 without a table, 3 (d + 1) with one; two kept rows of the
   alignment table. Other chances, holding costs and sizes are made-up cases.
   Station: the out-and-back tour closed by its last link, in kilometres. Everything else is a number link.
   All techniques linked. */
//@nl
const W_r39logi=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r39logi=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* order-week: one cell of the table, the best cost before the last order plus one delivery plus its holding */
nl('39·logi.order',{cite:'the order-week technique',mk:()=>({h:pick([10,20,40,60])}),
  say:(p,x,nm)=>'in an order table, with a delivery costing 50 and a bag kept a week costing 1, the best cost to the week before the last order is '+nm+', and the last order holds bags for '+p.h+' bag-weeks; give the cost of the plan that ends with that order',
  f:(x,p)=>x.p>0&&x.p<=800?G_r39logi(qa(x,Q(50+p.h))):null,
  w:(x,p)=>W_r39logi(qa(x,Q(50+p.h)),[['the holding is forgotten',qa(x,Q(50))],['the delivery is forgotten',qa(x,Q(p.h))],['the best cost before the order is forgotten',Q(50+p.h)]]),
  ln:(x,p,r)=>qs(x)+' + 50 + '+p.h+' = '+r});
/* order-week: n weeks have 2 to the power n − 1 plans, an order or none in each week after the first */
nl('39·logi.plans',{cite:'the order-week technique',mk:()=>({}),
  say:(p,x,nm)=>'a season has '+nm+' weeks, and the first week must have an order; give how many plans of order weeks there are to choose from',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=10?Q(Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x); return W_r39logi(Q(Math.pow(2,n-1)),[['the first week is given a choice too',Math.pow(2,n)],['the pairs of weeks the table looks at are counted',n*(n+1)/2],['each week is taken as one plan',n]]); },
  ln:(x,p,r)=>'2^('+qs(x)+' − 1) = '+r});
/* average-cost: the cost per week of an order stretched over w weeks */
nl('39·logi.avg',{cite:'the average-cost technique',mk:()=>({w:pick([2,3,4])}),
  say:(p,x,nm)=>'an order with a delivery of 50 covers '+p.w+' weeks and holds bags for '+nm+' bag-weeks at 1 each; give its cost averaged over the weeks it covers',
  f:(x,p)=>x.p>0&&x.p<=400?G_r39logi(qd(qa(x,Q(50)),Q(p.w))):null,
  w:(x,p)=>W_r39logi(qd(qa(x,Q(50)),Q(p.w)),[['the delivery is left out',qd(x,Q(p.w))],['only the holding is averaged',qa(Q(50),qd(x,Q(p.w)))],['the cost is not averaged',qa(x,Q(50))]]),
  ln:(x,p,r)=>'(50 + '+qs(x)+') ÷ '+p.w+' = '+r});
/* runs-to-come: one wicket in hand, a wicket one ball in w, else one run */
nl('39·logi.runs',{cite:'the runs-to-come technique',mk:()=>({w:pick([5,5,4,3,2])}),
  say:(p,x,nm)=>'in garden cricket each ball takes a wicket, with no run, one time in '+p.w+', and otherwise scores one run; with one wicket in hand and one ball fewer left, the runs to come are '+nm+'; give the runs to come with that one more ball',
  f:(x,p)=>x.p>0&&x.p<=200?G_r39logi(qm(Q(p.w-1,p.w),qa(Q(1),x))):null,
  w:(x,p)=>W_r39logi(qm(Q(p.w-1,p.w),qa(Q(1),x)),[['this ball’s own run is forgotten',qm(Q(p.w-1,p.w),x)],['the wicket is ignored',qa(Q(1),x)],['the wicket’s chance is used for the run',qm(Q(1,p.w),qa(Q(1),x))]]),
  ln:(x,p,r)=>(p.w-1)+'/'+p.w+' × (1 + '+qs(x)+') = '+r});
/* subset-table: n stops make n times 2 to the power n − 1 cells */
nl('39·logi.cells',{cite:'the subset-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a tour from a depot must visit '+nm+' stops; give how many cells the subset table has, one for each set of stops and each stop in it the path could end at',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=7?Q(n*Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W_r39logi(Q(n*Math.pow(2,n-1)),[['the tours are counted, not the cells',f],['the sets are counted, not the ends',Math.pow(2,n)],['every set is counted twice over',n*Math.pow(2,n)]]); },
  ln:(x,p,r)=>qs(x)+' × 2^('+qs(x)+' − 1) = '+r});
/* edge-to-edge: the first cuts a w by h rectangle allows */
nl('39·logi.cuts',{cite:'the edge-to-edge technique',mk:()=>({h:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a sheet is '+nm+' units wide and '+p.h+' high, and a cut must run straight across the whole piece at a whole unit; give how many first cuts the table must try, down and across',
  f:(x,p)=>{ const w=wh(x); return w!==null&&w>=2&&w<=60?Q(w-1+p.h-1):null; },
  w:(x,p)=>{ const w=wh(x); return W_r39logi(Q(w+p.h-2),[['the edges are counted as cuts',w+p.h],['the cuts down and across are multiplied',(w-1)*(p.h-1)],['only the cuts down are counted',w-1]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) + ('+p.h+' − 1) = '+r});
/* halving-alignment: two kept rows of the alignment table */
nl('39·logi.rows',{cite:'the halving-alignment technique',mk:()=>({}),
  say:(p,x,nm)=>'one string has '+nm+' letters, and the alignment table keeps a row of a cell for each of its letters and one for the empty start; give how many cells two kept rows hold',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=400?Q(2*(n+1)):null; },
  w:x=>{ const n=wh(x); return W_r39logi(Q(2*(n+1)),[['the empty start is left out',2*n],['only one row is kept',n+1],['the whole square table is kept',(n+1)*(n+1)]]); },
  ln:(x,p,r)=>'2 × ('+qs(x)+' + 1) = '+r});
/* remembered-reading: without a table each layer of brackets makes about four times the work, plus 7 */
nl('39·logi.reread',{cite:'the remembered-reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a reader with ordered choices and no table takes '+nm+' steps on a line with one layer of brackets fewer; each layer more makes it do that work four times over, plus 7; give its steps with the layer added',
  f:x=>{ const c=wh(x); return c!==null&&c>=1&&c<=248?Q(4*c+7):null; },
  w:x=>{ const c=wh(x); return W_r39logi(Q(4*c+7),[['the 7 is left off',4*c],['the work is taken to double, not to go four times over',2*c+7],['the layer is taken to add its 7 only',c+7]]); },
  ln:(x,p,r)=>'4 × '+qs(x)+' + 7 = '+r});
/* remembered-reading: with a table, three rules once at each of d + 1 places */
nl('39·logi.table',{cite:'the remembered-reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a reader with three rules and a table of what each rule did reads a line with '+nm+' layers of brackets, which the table counts as one more than the layers; give its work, each rule once at each place',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=300?Q(3*(d+1)):null; },
  w:x=>{ const d=wh(x); return W_r39logi(Q(3*(d+1)),[['the extra one is left out',3*d],['the three rules are forgotten, one look at each place',d+1],['the table is ignored, as if the work were 4 times over',4*d+7]]); },
  ln:(x,p,r)=>'3 × ('+qs(x)+' + 1) = '+r});
sd('39·logi.counts','39·logi','weeks, stops, sizes and costs',()=>pick([pick([3,4,5,6,7]),pick([10,20,30,40,60]),pick([7,35,147])]));
//@st
const ok_r39logi=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r39logi=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r39logi(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* out-and-back: the shortest pair of eastward paths ending at the last two stops, closed by the link between them */
T('39·logi.close','39·logi','kilometres','kilometres','the out-and-back technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>900) return null; const d=pk([3,4,5,6,8,10].filter(d=>{ const r=qa(q.v,Q(d)); return nice(r)&&ok_r39logi(r); })); return d?{d}:null; },
  p=>'that is the shortest pair of eastward paths from a van’s depot that between them visit every farm, ending at the two farms farthest east; the link between those two is '+p.d+' km, and closing it makes the best out-and-back tour: find the tour’s length in kilometres',
  (p,x)=>qa(x,Q(p.d)),
  (p,x)=>V_r39logi(qa(x,Q(p.d)),[[x,'the closing link is forgotten'],[qa(x,Q(2*p.d)),'the closing link is counted both ways'],[qm(x,Q(2)),'the pair is taken as one path, out and back again']]),{par:1});
