/* 5·eng13 How Do Many Loads Share One Supply? (engineering, rung 5). Techniques: sum, start-in-turn, priority, store-share.
   Numbers only from the page: a supply of 3,000 watts, kettle 2,000, heater 1,500, drill 600, lights 100; four heaters of 400 watts
   drawing 1,200 (three times) in their first minute on 2,500 watts, the last start 3 × 400 + 1200 = 2400; two pumps asking 40 and 35 of
   an engine giving 60, each trimmed by 60/75 = 4/5; an oven of 4,200 watts for ten minutes an hour on 3,000, a store of 200 watt hours.
   Other supplies, counts and times are stated cases. Power-to-power stations are shut in the web (power leads to power only through a transformer), so the start-in-turn and
   priority techniques are number links. Every technique linked; the time-slot budget (10 − 6 = 4 ms) is left out. */
//@nl
const W_r05eng13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* start-in-turn: n equal heaters started one after another; at the last start n − 1 run and one surges at three times, n + 2 steady draws */
nl('5·eng13.start',{cite:'the start-in-turn technique',mk:()=>({}),
  say:(p,x,nm)=>'one supply serves '+nm+' equal heaters, each drawing three times its steady draw in its first minute while it warms; started one after another, the worst moment is the last start, with the others running; give the draw then, counted in steady draws',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(n+2):null; },
  w:x=>{ const n=wh(x); return W_r05eng13(Q(n+2),[['all the heaters are started at once',3*n],['the starting surge is forgotten',n],['only the last start’s surge is counted',3],['the surge is taken as twice the steady draw',n+1]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) running + 3 at the last start = '+r});
/* priority: what one of two pumps asks of an engine to what it gets, every load trimmed by the supply over the asked sum */
nl('5·eng13.trim',{cite:'the priority technique',mk:()=>{ const m=pick([[75,60],[100,80],[50,40],[60,45],[90,60],[120,90]]); return {A:m[0],S:m[1]}; },
  say:(p,x,nm)=>'two pumps on one engine ask '+p.A+' kilowatts together, this one '+nm+' of them, and the engine gives '+p.S+'; each is trimmed by one fraction, the supply over the asked sum; give what this pump gets, in kilowatts',
  f:(x,p)=>qpos(x)&&x.q<=12&&qlt(x,Q(p.A))?qm(x,Q(p.S,p.A)):null,
  w:(x,p)=>W_r05eng13(qm(x,Q(p.S,p.A)),[['the whole excess is taken from this pump',qsub(x,Q(p.A-p.S))],['the fraction is turned upside down',qm(x,Q(p.A,p.S))],['the engine is split equally between the pumps',Q(p.S,2)],['the pump is given all it asks',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.S+'/'+p.A+' = '+r});
sd('5·eng13.counts','5·eng13','heaters and pump demands',()=>pick([3,4,5,6,20,30,35,40,45]));
//@st
const V_r05eng13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05eng13=(a,b)=>qa(a,qn(b));
/* sum: watts drawn at once on one supply to the share of the supply in use, in percent */
T('5·eng13.share','5·eng13','watts','percent','the sum technique',
  (q,c)=>{ const S=pk([2000,2500,3000,5000,10000].filter(S=>qf(q.v)<S&&qf(q.v)*100>=S&&nice(qd(qm(q.v,Q(100)),Q(S))))); return S?{S}:null; },
  p=>'that is the draw of the loads running at once on one supply that gives at most '+p.S.toLocaleString('en-US')+' watts before its breaker trips, and each load’s share is its draw over the supply: find the share of the supply in use, in percent',
  (p,x)=>qd(qm(x,Q(100)),Q(p.S)),
  (p,x)=>V_r05eng13(qd(qm(x,Q(100)),Q(p.S)),[[qd(Q(100*p.S),x),'the share is turned upside down, supply over draw'],[qd(qm(sub_r05eng13(Q(p.S),x),Q(100)),Q(p.S)),'the share left over is given, not the share in use'],[qd(x,Q(p.S)),'the fraction is not turned into percent']]));
/* store-share: watts an oven draws to the watt hours a store must give, the excess over the supply times the peak's length */
T('5·eng13.store','5·eng13','watts','watt hours','the store-share technique',
  (q,c)=>{ const m=pk([[100,6],[200,10],[500,12],[500,30],[1000,6],[2000,10],[3000,10],[3000,15],[2000,30],[1000,20]].filter(([S,t])=>qf(q.v)>S&&qf(q.v)<=3*S&&nice(qm(sub_r05eng13(q.v,Q(S)),Q(t,60))))); return m?{S:m[0],t:m[1]}:null; },
  p=>'that is the draw of a load that runs for '+p.t+' minutes each hour on one supply that gives at most '+p.S.toLocaleString('en-US')+' watts, and a store gives whatever passes the supply: find the store needed, in watt hours',
  (p,x)=>qm(sub_r05eng13(x,Q(p.S)),Q(p.t,60)),
  (p,x)=>V_r05eng13(qm(sub_r05eng13(x,Q(p.S)),Q(p.t,60)),[[qm(x,Q(p.t,60)),'the whole draw is stored, not the excess'],[qm(sub_r05eng13(x,Q(p.S)),Q(p.t)),'the minutes are not turned into hours'],[sub_r05eng13(x,Q(p.S)),'the peak’s length is left out']]));
//@src
S('5·eng13.s_oven','5·eng13','watts','a big load on one supply',()=>{ const n=pk([2700,3500,4200,5000]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate of a bakery oven at '+AT()+': '+n.toLocaleString('en-US')+' watts.'}; });
S('5·eng13.s_heater','5·eng13','watts','a small heater',()=>{ const n=pk([300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate of a print-room heater at '+AT()+': '+n+' watts, running.'}; });
