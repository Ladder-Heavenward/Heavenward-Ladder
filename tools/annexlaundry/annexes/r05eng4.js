/* 5·eng4 Why Keep Every Share of a Mix Inside Its Band? (engineering, rung 5). Techniques: one-limit, window, rebalance, climb.
   Numbers only from the page: windows 4 to 8, 0.2 to 0.5, 1 to 2 percent; base 100 − 10.5 to 100 − 5.2; picked 6, 0.3, 1.5;
   a 500 kg batch: 30, 1.5, 7.5, 461 kg; 5 kg more thickener makes 505 kg, every share falls. Other batch sizes and top-ups are
   stated cases, chosen so the new total is a round number.
   No link: the one-limit technique pairs each agent with its limit, nothing to count; the climb technique only names where windows
   go next (logs, rates). */
//@nl
const W_r05eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* window: the base's lowest share is the whole less the agents' highs */
nl('5·eng4.base',{cite:'the window technique',mk:()=>({l:pick([Q(26,5),Q(3),Q(4),Q(5),Q(6)])}),
  say:(p,x,nm)=>'the agents of a recipe have windows whose highs add to '+nm+' percent and whose lows add to '+qs(p.l)+' percent, and the base makes up the rest; give the lowest share the base may take, in percent',
  f:(x,p)=>qpos(x)&&x.q<=12&&qlt(p.l,x)&&qlt(x,Q(100))?qsub(Q(100),x):null,
  w:(x,p)=>W_r05eng4(qsub(Q(100),x),[['the lows are taken off, though the base is lowest when the others are highest',qsub(Q(100),p.l)],['the agents’ highs are given as the base',x],['the middle of the agents’ windows is taken off',qsub(Q(100),qd(qa(x,p.l),Q(2)))]]),
  ln:(x,p,r)=>'base low = 100 − highs = 100 − '+qs(x)+' = '+r});
sd('5·eng4.shares','5·eng4','sums of shares in percent',()=>pick([Q(21,2),8,10,12,15,20,Q(15,2)]));
//@st
const V_r05eng4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* window: kilograms of batch to kilograms of one agent, its share in percent of the batch */
T('5·eng4.batch','5·eng4','kilograms','kilograms','the window technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)>20000) return null; const s=pk([Q(6),Q(3,10),Q(3,2),Q(1),Q(2),Q(4),Q(5),Q(8)].filter(s=>{ const v=qd(qm(q.v,s),Q(100)); return nice(v)&&qf(v)>=0.1; })); return s?{s}:null; },
  p=>'that is the weight of a batch mixed to a recipe sheet, and one agent’s share is '+qs(p.s)+' percent, inside its window: find the weight of that agent in kilograms',
  (p,x)=>qd(qm(x,p.s),Q(100)),
  (p,x)=>V_r05eng4(qd(qm(x,p.s),Q(100)),[[qm(x,p.s),'the percent is not divided by 100'],[qd(qm(x,qa(Q(100),qm(p.s,Q(-1)))),Q(100)),'the rest of the batch is found, not the agent'],[qd(x,p.s),'the batch is divided by the share']]));
/* rebalance: kilograms of one agent to its new share in percent after another agent is topped up */
T('5·eng4.rebal','5·eng4','kilograms','percent','the rebalance technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[95,5],[190,10],[240,10],[390,10],[490,10],[480,20],[995,5]].filter(([B,t])=>qf(q.v)<B&&nice(qd(qm(q.v,Q(100)),Q(B+t))))); return m?{B:m[0],t:m[1]}:null; },
  p=>'that is the weight of one agent in a batch of '+p.B+' kg, and '+p.t+' kg more of another agent is tipped in, so the batch grows though this agent’s weight does not: find its new share in percent',
  (p,x)=>qd(qm(x,Q(100)),Q(p.B+p.t)),
  (p,x)=>V_r05eng4(qd(qm(x,Q(100)),Q(p.B+p.t)),[[qd(qm(x,Q(100)),Q(p.B)),'the old total is used, as if the other shares held'],[qd(qm(qa(x,Q(p.t)),Q(100)),Q(p.B+p.t)),'the top-up is counted in this agent too'],[qd(qm(x,Q(100)),Q(p.B-p.t)),'the top-up is taken off the total, not added']]));
//@src
S('5·eng4.s_batch','5·eng4','kilograms','a batch of gear oil',()=>{ const n=pk([100,200,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' mixes a batch of gear oil at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('5·eng4.s_agent','5·eng4','kilograms','one agent of a blend',()=>{ const n=pk([5,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' weighs out the thickener for a blend at '+AT()+': '+n+' kilograms.'}; });
