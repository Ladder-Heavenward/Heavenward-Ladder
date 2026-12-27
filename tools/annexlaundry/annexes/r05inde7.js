/* 5·inde7 When Should a Factory Add Capacity? (industrial engineering, rung 5: fractions allowed). Techniques: capacity-timing,
   cushion, typical-miss, lean-count, order-point, parts-not-kinds. Numbers only from the page: lines of 30 million bottles a year,
   demand 60 to 100 million; cushion one less the load share (60 ÷ 90: 1/3); six misses whose sizes add to 1.7, typical miss 0.28;
   0.3 over 5.3 about 5.7%; running sum 1.3 over 0.28, a limit of about 4; chair steps 2, 2, 1, 2 days, waits 2, 5, 7; 6 fabrics,
   3 bases, 2 arms: 36 finished kinds, 12 parts. Other counts, misses and steps are stated cases.
   New unit: million bottles, the page's measure of demand and capacity (the web has thousand bottles, too small a magnitude for a plant
   a year); it comes from years and hours and leads out to percent. All techniques linked. */
//@nl
const W_r05inde7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* capacity-timing: adding ahead, the fewest whole lines of 30 million whose capacity is not below demand */
nl('5·inde7.lines',{cite:'the capacity-timing technique',mk:()=>({}),
  say:(p,x,nm)=>'demand next year is '+nm+' million bottles, and filling lines come whole at 30 million bottles a year each; adding ahead, give the fewest lines that never run short',
  f:x=>{ if(!qpos(x)||x.p>600*x.q) return null; const v=qd(x,Q(30)); return v.q===1?null:Q(Math.ceil(v.p/v.q)); },
  w:x=>{ const v=qd(x,Q(30)), c=Math.ceil(v.p/v.q); return W_r05inde7(Q(c),[['the lines are rounded down, the behind way, which runs short',c-1],['the share of a line is given as if lines came in pieces',v],['a spare line is added on top',c+1],['the smaller 15 million filler is taken as a line',Math.ceil(v.p*2/v.q)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 30 = '+qs(qd(x,Q(30)))+', rounded up = '+r});
/* typical-miss: the sizes of the misses added, over the months, is the typical miss */
nl('5·inde7.typical',{cite:'the typical-miss technique',mk:()=>({n:pick([4,5,6,6,12])}),
  say:(p,x,nm)=>'over '+p.n+' months the sizes of a forecast’s misses, signs dropped, add to '+nm+' million bottles; give its typical miss, in millions',
  f:(x,p)=>qpos(x)?qd(x,Q(p.n)):null,
  w:(x,p)=>W_r05inde7(qd(x,Q(p.n)),[['one month too few is counted',qd(x,Q(p.n-1))],['the sum of the sizes is given as the typical miss',x],['the sum is multiplied by the months',qm(x,Q(p.n))],['the sum is halved, as if two misses',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* lean-count: the running sum of signed misses over the typical miss so far */
nl('5·inde7.lean',{cite:'the lean-count technique',mk:()=>({t:pick([Q(1,4),Q(3,10),Q(1,5),Q(1,2),Q(2,5)])}),
  say:(p,x,nm)=>'the running sum of a forecast’s misses, signs kept, is '+nm+' million bottles, and its typical miss so far is '+qs(p.t)+' million; give its lean count',
  f:(x,p)=>qpos(x)?qd(x,p.t):null,
  w:(x,p)=>W_r05inde7(qd(x,p.t),[['the sum is multiplied by the typical miss',qm(x,p.t)],['the ratio is turned upside down',qd(p.t,x)],['the typical miss is taken off the sum',qsub(x,p.t)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.t)+' = '+r});
/* order-point: the customer waits for the steps downstream of the order point */
const OP_r05inde7=[['before covering',3,'mould 2 days'],['before assembly',1,'mould 2 and cover 2 days'],['before moulding',5,'nothing']];
nl('5·inde7.wait',{cite:'the order-point technique',mk:()=>{ const m=pick(OP_r05inde7); return {pt:m[0],d:m[1],up:m[2]}; },
  say:(p,x,nm)=>'a chair is moulded in 2 days, covered in 2, assembled in 1 and delivered in '+nm+' days, and the order point sits '+p.pt+'; give how many days the customer waits',
  f:(x,p)=>qpos(x)&&x.p<=30*x.q?qa(x,Q(p.d)):null,
  w:(x,p)=>W_r05inde7(qa(x,Q(p.d)),[['every step is waited for',qa(x,Q(5))],['only the delivery is waited for',x],['the steps before the order point are counted, not those after',qa(x,Q(5-p.d))],['the delivery is left out',Q(p.d)]]),
  ln:(x,p,r)=>'steps after the order point: '+(p.d===3?'2 + 1':p.d===1?'1':'2 + 2 + 1')+' + '+qs(x)+' = '+r});
/* parts-not-kinds: finished kinds multiply, parts add (with the one shared shell) */
nl('5·inde7.kinds',{cite:'the parts-not-kinds technique',mk:()=>({b:pick([2,3,4]),a:pick([2,3]),fin:pick([true,false])}),
  say:(p,x,nm)=>'a chair comes in '+nm+' fabrics, '+p.b+' bases and '+p.a+' kinds of arms on one shared shell; give how many kinds of '+(p.fin?'finished chair must be held when chairs are held finished':'part must be held when the order point sits before covering'),
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=20?Q(p.fin?n*p.b*p.a:1+n+p.b+p.a):null; },
  w:(x,p)=>{ const n=wh(x), F=n*p.b*p.a, P=1+n+p.b+p.a; return W_r05inde7(Q(p.fin?F:P),p.fin?[['the parts are counted, not the finished kinds',P],['the arms are left out',n*p.b],['the choices are added',n+p.b+p.a],['the fabrics are left out',p.b*p.a]]:[['the finished kinds are counted',F],['the shared shell is forgotten',n+p.b+p.a],['the shell is counted once for each fabric',2*n+p.b+p.a]]); },
  ln:(x,p,r)=>p.fin?qs(x)+' × '+p.b+' × '+p.a+' = '+r:'1 + '+qs(x)+' + '+p.b+' + '+p.a+' = '+r});
sd('5·inde7.counts','5·inde7','demand in millions, misses and fabrics',()=>pick([pick([65,70,75,80,85,100,110]),pick([Q(13,10),Q(1),Q(6,5),Q(17,10),Q(3,2),Q(9,10)]),pick([3,4,5,6,8])]));
//@st
const V_r05inde7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['million bottles']='million bottles';
const qsb_r05inde7=(a,b)=>qa(a,qn(b));
/* cushion: a year's demand on n lines of 30 million to the cushion, one less the load share, in percent */
T('5·inde7.cushion','5·inde7','million bottles','percent','the cushion technique',
  (q,c)=>{ const k=Math.floor(qf(q.v)/30)+1; const n=pk([k,k+1].filter(n=>n<=6&&nice(qm(qsb_r05inde7(Q(1),qd(q.v,Q(30*n))),Q(100))))); return n?{n}:null; },
  p=>'that is a year’s demand on a juice plant with '+p.n+' filling line'+(p.n===1?'':'s')+' of 30 million bottles a year'+(p.n===1?'':' each')+'; its load share is demand over capacity, and its cushion is one less the load share: find the cushion, in percent',
  (p,x)=>qm(qsb_r05inde7(Q(1),qd(x,Q(30*p.n))),Q(100)),
  (p,x)=>V_r05inde7(qm(qsb_r05inde7(Q(1),qd(x,Q(30*p.n))),Q(100)),[[qm(qd(x,Q(30*p.n)),Q(100)),'the load share is given, not the cushion'],[qsb_r05inde7(Q(30*p.n),x),'the idle millions are read as a percent'],[qm(qd(qsb_r05inde7(Q(30*p.n),x),x),Q(100)),'the idle capacity is put over demand, not capacity']]));
/* typical-miss: a period's actual sales and the size of its miss to the miss as a share of the actual */
T('5·inde7.miss','5·inde7','million bottles','percent','the typical-miss technique',
  (q,c)=>{ const m=pk([Q(1,20),Q(1,10),Q(1,5),Q(3,10),Q(2,5),Q(1,2),Q(1)].filter(m=>qf(q.v)>=2*qf(m)&&nice(qm(qd(m,q.v),Q(100))))); return m?{m}:null; },
  p=>'that is the actual sales of one period, and the forecast for it missed by '+qs(p.m)+' million bottles: find the size of the miss as a share of the actual, in percent',
  (p,x)=>qm(qd(p.m,x),Q(100)),
  (p,x)=>V_r05inde7(qm(qd(p.m,x),Q(100)),[[qm(qd(p.m,qsb_r05inde7(x,p.m)),Q(100)),'the miss is put over the forecast, not the actual'],[qd(p.m,x),'the share is not turned into a percent'],[qm(qd(x,p.m),Q(100)),'the share is turned upside down'],[qm(p.m,Q(100)),'the actual is left out']]));
/* capacity-timing: years ahead to the forecast demand, 60 million next year and 10 million more each year after */
T('5·inde7.grow','5·inde7','years','million bottles','the capacity-timing technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=30?{}:null,
  ()=>'that is how many years ahead a juice plant looks, counting next year as the first, its demand forecast at 60 million bottles next year and growing by 10 million bottles each year after: find the demand forecast for that year, in million bottles',
  (p,x)=>qa(Q(60),qm(qsb_r05inde7(x,Q(1)),Q(10))),
  (p,x)=>V_r05inde7(qa(Q(60),qm(qsb_r05inde7(x,Q(1)),Q(10))),[[qa(Q(60),qm(x,Q(10))),'the growth is counted from next year itself, one year too many'],[qm(x,Q(10)),'the 60 million of next year is left out'],[qm(x,Q(60)),'demand is taken to grow by 60 million a year'],[qa(Q(60),Q(10)),'only one year’s growth is added']]));
/* capacity-timing: a line's running hours in a year to the bottles it makes, at a stated rate an hour after losses */
T('5·inde7.line','5·inde7','hours','million bottles','the capacity-timing technique',
  (q,c)=>{ const r=pk([5,10,4,6,8,12,20,25,40,50].filter(r=>qf(q.v)>=1&&qf(q.v)<=8760&&nice(qm(q.v,Q(r,1000))))); return r?{r}:null; },
  p=>'that is how many hours a bottle filling line runs in a year, making '+(p.r*1000).toLocaleString('en-US')+' bottles an hour once its stops, slow running and spoiled bottles are allowed for: find the bottles it makes in the year, in million bottles',
  (p,x)=>qm(x,Q(p.r,1000)),
  (p,x)=>V_r05inde7(qm(x,Q(p.r,1000)),[[qm(x,Q(p.r)),'the bottles are counted in thousands, not millions'],[qm(x,Q(p.r,100)),'a million is taken as a hundred thousand'],[qm(x,Q(p.r,1000000)),'the bottles an hour are taken as thousands and divided by a million again']]));
//@src
S('5·inde7.s_demand','5·inde7','million bottles','demand on a juice plant',()=>{ const n=pk([60,70,75,80,90,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the forecast for a juice plant at '+AT()+': next year’s demand is '+n+' million bottles.'}; });
S('5·inde7.s_month','5·inde7','million bottles','a month’s sales',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' reads a juice plant’s sales for last month at '+AT()+': '+n+' million bottles.'}; });
S('5·inde7.s_sold','5·inde7','million bottles','last year’s sales',()=>{ const n=pk([50,55,60,65,70]), w=pk(WHO); return {v:Q(n),story:w+' adds up a juice plant’s sales for last year at '+AT()+': '+n+' million bottles.'}; });
