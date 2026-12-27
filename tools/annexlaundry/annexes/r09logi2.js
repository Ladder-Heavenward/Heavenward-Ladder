/* 9·logi2 Where Is the Break-Even Between Two Choices? (supply chains, rung 9). Techniques: ring, site, all-in, plant, market.
   Money on the page is in pounds; dollars is the web's unit for it. Numbers only from the page: rent lines 600 − 50d, 360 − 20d,
   200 − 8d; sites 40,000 + 3 a crate and 25,000 + 5 a crate; bus 3 and 15 minutes' waiting, train 6 and 10, waiting counted twice,
   10 pence a minute; plant lines 300 + 0.02h, 150 + 0.05h, 60 + 0.10h; share counts 3, 4 and 7. Other per-crate costs, fares,
   values of a minute and saved minutes are stated as cases.
   All techniques linked. */
//@nl
const W_r09logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* all-in: the crossing of two all-in lines, the fare gap over the weighted minutes saved */
nl('9·logi2.switch',{cite:'the all-in technique',mk:()=>({m:pick([10,20,25,30,40,60])}),
  say:(p,x,nm)=>'the dearer of two ways to work costs '+nm+' dollars more in fare and saves '+p.m+' weighted minutes, waiting counted twice; give the value of a minute, in dollars, at which a traveller switches',
  f:(x,p)=>qpos(x)?qd(x,Q(p.m)):null,
  w:(x,p)=>W_r09logi2(qd(x,Q(p.m)),[['the minutes are divided by the fare gap',qd(Q(p.m),x)],['the fare gap is multiplied by the minutes',qm(x,Q(p.m))],['the saved minutes are counted twice again',qd(x,Q(2*p.m))],['a minute is taken as worth the whole fare gap',x]]),
  ln:(x,p,r)=>'v = '+qs(x)+' ÷ '+p.m+' = '+r});
/* market: with share count k, a centre n levels above a village serves k to the power n village markets */
nl('9·logi2.market',{cite:'the market technique',mk:()=>({k:pick([3,4,7])}),
  say:(p,x,nm)=>'markets on an even plain nest with a share count of '+p.k+', each market holding '+p.k+' of the next smaller, its own among them; a centre stands '+nm+' levels above a village: give how many village markets it serves',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=6&&Math.pow(p.k,n)<=999?Q(Math.pow(p.k,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09logi2(Q(Math.pow(p.k,n)),[['the share count is multiplied by the levels',p.k*n],['one level too few is counted',Math.pow(p.k,n-1)],['one level too many is counted',Math.pow(p.k,n+1)],['the share count and the levels are swapped',Math.pow(n,p.k)]]); },
  ln:(x,p,r)=>p.k+' to the power '+qs(x)+' = '+r});
sd('9·logi2.counts','9·logi2','fare gaps and levels',()=>pick([1,2,3,3,4,6,9]));
//@st
const V_r09logi2=(r,c)=>{ const o=[]; for(const lim of [12,60]) for(const [v,why] of c){ if(o.length>=3) break; if(!v||!(v.p>0)||v.q>lim||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RL_r09logi2=[[600,50,'vegetables'],[360,20,'firewood'],[200,8,'grain']], PL_r09logi2=[[300,Q(1,50),'base'],[150,Q(1,20),'middle'],[60,Q(1,10),'peak']];
/* ring: distance from market to the rent a hectare pays there, the highest rent line */
T('9·logi2.rent','9·logi2','kilometres','dollars','the ring technique',
  (q,c)=>q.v.p>0&&q.v.q<=4&&qf(q.v)<25?{}:null,
  ()=>'that is a farm’s distance from its market town on an even plain; a hectare can pay as rent 600 less 50 a kilometre in vegetables, 360 less 20 a kilometre in firewood or 200 less 8 a kilometre in grain, and the land goes to whoever pays most: find the rent a hectare pays there, in dollars',
  (p,x)=>RL_r09logi2.map(([a,b])=>qa(Q(a),qn(qm(x,Q(b))))).reduce((m,v)=>qf(v)>qf(m)?v:m),
  (p,x)=>{ const vs=RL_r09logi2.map(([a,b])=>qa(Q(a),qn(qm(x,Q(b))))), r=vs.reduce((m,v)=>qf(v)>qf(m)?v:m), i=vs.indexOf(r);
    return V_r09logi2(r,[...vs.map((v,j)=>[v,'the '+RL_r09logi2[j][2]+' line is read, though it is not the highest there']).filter((z,j)=>j!==i),[Q(RL_r09logi2[i][0]),'the cartage is left out, as if the farm were at the market'],[vs.reduce((m,v)=>qf(v)<qf(m)?v:m),'the lowest line is read'],[qm(x,Q(RL_r09logi2[i][1])),'the cartage alone is given, not the rent left after it'],[qa(Q(RL_r09logi2[i][0]),qm(x,Q(RL_r09logi2[i][1]))),'the cartage is added to the start, not taken off']]); });
/* site: the gap in yearly rent to the break-even output, the gap over the gap in cost a crate */
T('9·logi2.site','9·logi2','dollars','crates','the site technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const m=pk([[3,5],[2,4],[4,7],[3,8],[6,8],[2,5]].filter(([a,b])=>{ const v=qd(q.v,Q(b-a)); return v.q===1&&v.p<=60000; })); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is how much more a year one depot site’s rent is than another’s; its deliveries cost '+p.a+' dollars a crate and the other site’s '+p.b+': find the break-even output, the crates a year at which the two cost the same',
  (p,x)=>qd(x,Q(p.b-p.a)),
  (p,x)=>V_r09logi2(qd(x,Q(p.b-p.a)),[[qd(x,Q(p.a)),'the rent gap is divided by one site’s cost a crate'],[qd(x,Q(p.b)),'the rent gap is divided by the other site’s cost a crate'],[qd(x,Q(p.a+p.b)),'the costs a crate are added, not taken one from the other'],[qm(x,Q(p.b-p.a)),'the rent gap is multiplied by the gap a crate']]));
/* all-in: riding minutes to the all-in cost, fare plus a minute's worth times riding and twice the waiting */
T('9·logi2.allin','9·logi2','minutes','dollars','the all-in technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>300) return null; const m=pk([[3,15,Q(1,10)],[6,10,Q(1,10)],[6,10,Q(1,5)],[3,15,Q(1,12)],[2,5,Q(1,4)],[9,0,Q(1,10)]].filter(([F,w,v])=>nice(qa(Q(F),qm(v,qa(q.v,Q(2*w))))))); return m?{F:m[0],w:m[1],v:m[2]}:null; },
  p=>'that is the time spent riding on one way to work; it '+(p.w?'also means '+p.w+' minutes of waiting, counted twice since waiting feels longer, and ':'means no waiting and ')+'costs '+p.F+' dollars, and a minute is worth '+qs(p.v)+' of a dollar to the traveller: find the all-in cost in dollars',
  (p,x)=>qa(Q(p.F),qm(p.v,qa(x,Q(2*p.w)))),
  (p,x)=>V_r09logi2(qa(Q(p.F),qm(p.v,qa(x,Q(2*p.w)))),[[qa(Q(p.F),qm(p.v,qa(x,Q(p.w)))),'the waiting is counted once'],[qa(Q(p.F),qm(p.v,x)),'the waiting is left out'],[qm(p.v,qa(x,Q(2*p.w))),'the fare is left out'],[qa(Q(p.F),qa(x,Q(2*p.w))),'the minutes are not priced'],[Q(p.F),'only the fare is compared']]),{par:1});
/* plant: hours a year a unit of capacity runs to its cheapest yearly cost, the lowest plant line */
T('9·logi2.plant','9·logi2','hours','dollars','the plant technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>8760) return null; const vs=PL_r09logi2.map(([a,b])=>qa(Q(a),qm(q.v,b))); return vs.every(v=>nice(v))?{}:null; },
  ()=>'that is how many hours a year a unit of a power company’s capacity will run; a year of it costs 300 plus 0.02 an hour as base plant, 150 plus 0.05 an hour as middle plant, or 60 plus 0.10 an hour as peak plant: find the cheapest yearly cost of that unit, in dollars',
  (p,x)=>PL_r09logi2.map(([a,b])=>qa(Q(a),qm(x,b))).reduce((m,v)=>qf(v)<qf(m)?v:m),
  (p,x)=>{ const vs=PL_r09logi2.map(([a,b])=>qa(Q(a),qm(x,b))), r=vs.reduce((m,v)=>qf(v)<qf(m)?v:m), i=vs.indexOf(r);
    return V_r09logi2(r,[...vs.map((v,j)=>[v,'the '+PL_r09logi2[j][2]+' plant line is read, though it is not the lowest there']).filter((z,j)=>j!==i),[Q(PL_r09logi2[i][0]),'the running cost is left out'],[vs.reduce((m,v)=>qf(v)>qf(m)?v:m),'the dearest line is read'],[qm(x,PL_r09logi2[i][1]),'the building cost is left out'],[qa(Q(PL_r09logi2[i][0]),qd(x,PL_r09logi2[i][1])),'the hours are divided by the running cost, not multiplied']]); });
//@src
S('9·logi2.s_farm','9·logi2','kilometres','a farm’s distance from town',()=>{ const n=pk([2,4,5,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' rents a farm on an even plain at '+AT()+': it lies '+n+' kilometres from the market town.'}; });
S('9·logi2.s_rent','9·logi2','dollars','a gap in depot rents',()=>{ const n=pk([6000,10000,12000,15000,20000]), w=pk(WHO); return {v:Q(n),story:w+' compares two depot sites at '+AT()+': one’s rent is '+n.toLocaleString('en-US')+' dollars a year more than the other’s.'}; });
S('9·logi2.s_hours','9·logi2','hours','hours a unit of plant runs',()=>{ const n=pk([1000,1800,2000,3000,5000,6000,8000]), w=pk(WHO); return {v:Q(n),story:w+' reads a demand record at '+AT()+': one slice of capacity is needed '+n.toLocaleString('en-US')+' hours a year.'}; });
