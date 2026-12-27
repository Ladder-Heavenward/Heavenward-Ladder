/* 8·chme14 How Are Look-Alike Metals and Gold Pulled Out of Ore? (chemical engineering, rung 8). Techniques: leaching, back-washing,
   carbon-in-pulp, box, edge. Numbers only from the page: a heap of ore half a percent copper, three quarters won; wash 2 units to 1
   carried, strengths 1, 3, 7, 15, 31, 63 from the clean end (a wash of 3 is a case); pulp 1.5 g of gold a cubic metre, 0.02 left in
   the tailings; an edge of 1.5 a box, 999 to 1 wanted, 18 boxes (edges 2 and 3 are cases, copper against iron in the hundreds).
   No link: the box technique sets the order of extract, scrub and strip in a bank, which is a sequence, not an amount. */
//@nl
const W_r08chme14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* back-washing: n thickeners, wash ratio R: the feed's strength is 1 + R + … + Rⁿ, the last thickener's being 1 */
nl('8·chme14.wash',{cite:'the back-washing technique',mk:()=>({R:pick([2,2,3])}),
  say:(p,x,nm)=>'leached rock is washed in a row of '+nm+' thickeners; the rock carries one unit of water out of each, and '+p.R+' units of wash water are fed only at the last and flow back; setting the last thickener’s strength to 1 and working back with a balance on each, give the strength at the feed',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const v=(Math.pow(p.R,n+1)-1)/(p.R-1); return v<=999?Q(v):null; },
  w:(x,p)=>{ const n=wh(x), R=p.R; return W_r08chme14(Q((Math.pow(R,n+1)-1)/(R-1)),[['the strength is taken to multiply by the wash ratio from 1 for each thickener',Math.pow(R,n)],['the 1 the series starts from is counted again',Math.pow(R,n+1)],['each thickener is taken to add the wash ratio',R*n+1],['one thickener too many is counted',(Math.pow(R,n+2)-1)/(R-1)]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=[]; for(let i=0;i<=n;i++) a.push(Math.pow(p.R,i)); return a.join(' + ')+' = '+r; }});
/* edge: the fewest boxes n whose edge to the power n passes the ratio wanted, from a feed with as much of each */
const EG_r08chme14=(e,R)=>{ let n=1; while(Math.pow(e[0],n)<=R*Math.pow(e[1],n)&&n<60) n++; return n; };
nl('8·chme14.boxes',{cite:'the edge technique',mk:()=>({e:pick([[3,2],[3,2],[2,1],[3,1]])}),
  say:(p,x,nm)=>'each box of a bank multiplies the ratio of two metals by an edge of '+(p.e[1]===2?'1.5':p.e[0])+', at best, and the feed holds as much of each; give the fewest boxes whose run passes a ratio of '+nm+' to 1',
  f:(x,p)=>{ const R=wh(x); return R&&R*p.e[1]*p.e[1]>=p.e[0]*p.e[0]&&R<=99999?Q(EG_r08chme14(p.e,R)):null; },
  w:(x,p)=>{ const n=EG_r08chme14(p.e,wh(x)); return W_r08chme14(Q(n),[['the last power still short of the ratio is taken',n-1],['the count for both ends pure is given',2*n],['one box more is added for the feed',n+1]]); },
  ln:(x,p,r)=>{ const n=EG_r08chme14(p.e,wh(x)), E=p.e[0]/p.e[1], s=p.e[1]===2?'1.5':String(p.e[0]); const F=v=>v<100?String(Math.round(v*100)/100):String(Math.round(v)); return s+'^'+(n-1)+' ≈ '+F(Math.pow(E,n-1))+' does not pass '+qs(x)+', '+s+'^'+n+' ≈ '+F(Math.pow(E,n))+' does: '+r; }});
/* edge: the ratio after n boxes from a feed with as much of each, the edge to the power n */
nl('8·chme14.ratio',{cite:'the edge technique',mk:()=>({e:pick([2,3])}),
  say:(p,x,nm)=>'a bank of '+nm+' boxes runs two metals against each other, each box multiplying their ratio by an edge of '+p.e+' at best, from a feed with as much of each; give the ratio that leaves, to 1',
  f:(x,p)=>{ const n=wh(x); if(!n||n<3) return null; const v=Math.pow(p.e,n); return v<=999?Q(v):null; },
  w:(x,p)=>{ const n=wh(x), e=p.e; return W_r08chme14(Q(Math.pow(e,n)),[['the edge is multiplied by the boxes, not raised to their power',e*n],['one box is left out of the power',Math.pow(e,n-1)],['the boxes are raised to the edge',Math.pow(n,e)],['the edge is added once for each box',1+e*n],['one box too many is counted',Math.pow(e,n+1)]]); },
  ln:(x,p,r)=>p.e+'^'+qs(x)+' = '+r});
sd('8·chme14.counts','8·chme14','thickeners, boxes and ratios wanted',()=>pick([2,3,4,5,pick([99,999,100,500,25,9])]));
//@st
const V_r08chme14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qf(v)>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* leaching: tonnes of ore heaped to tonnes of copper won, half a percent copper, three quarters won */
T('8·chme14.heap','8·chme14','tonnes','tonnes','the leaching technique',
  q=>q.v.p>0&&qf(q.v)<=99999&&nice(qm(q.v,Q(3,800)))?{}:null,
  ()=>'that is crushed ore stacked in a heap and leached with dilute acid for months; it is half a percent copper, and the liquid creeping into the lumps wins three quarters of it: find the copper won, in tonnes',
  (p,x)=>qm(x,Q(3,800)),
  (p,x)=>V_r08chme14(qm(x,Q(3,800)),[[qm(x,Q(1,200)),'the share won is left out'],[qm(x,Q(1,800)),'the quarter left behind is given'],[qm(x,Q(3,400)),'half a percent is read as one percent'],[qm(x,Q(3,4)),'the copper’s half percent is left out']]));
/* carbon-in-pulp: cubic metres of pulp to grams of gold onto the carbon, 1.5 in and 0.02 left a cubic metre */
T('8·chme14.gold','8·chme14','cubic metres','grams','the carbon-in-pulp technique',
  q=>q.v.p>0&&qf(q.v)<=60000&&nice(qm(q.v,Q(37,25)))?{}:null,
  ()=>'that is leached pulp run through a row of tanks of carbon grains moved against it; the pulp brings 1.5 grams of gold for each cubic metre and leaves 0.02 grams in the tailings: find the gold caught on the carbon, in grams',
  (p,x)=>qm(x,Q(37,25)),
  (p,x)=>V_r08chme14(qm(x,Q(37,25)),[[qm(x,Q(3,2)),'the gold left in the tailings is not taken off'],[qm(x,Q(1,50)),'the gold left in the tailings is given'],[qm(x,Q(38,25)),'the tailings’ gold is added, not taken off']]));
//@src
S('8·chme14.s_heap','8·chme14','tonnes','a heap of crushed ore',()=>{ const n=pk([8000,16000,20000,40000,80000]), w=pk(WHO); return {v:Q(n),story:w+' stacks a heap of crushed copper ore on a plastic sheet at '+AT()+': '+n.toLocaleString('en-US')+' tonnes.'}; });
S('8·chme14.s_pulp','8·chme14','cubic metres','pulp through a gold plant',()=>{ const n=pk([100,200,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' logs the leached pulp through a gold plant’s tanks at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres.'}; });
