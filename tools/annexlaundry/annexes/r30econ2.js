/* 30·econ2 How Do You Price an Option Down a Tree of Chances? (economics, rung 30). Techniques: many-step, forward-tree, parity,
   simulation, rate-tree, log-rate, simulated-choice, explain.
   Numbers only from the page: a share worth 1.2 or 0.9 times as much a year with the bank at 5% gives copying weights of one half,
   and a payoff is weighted and brought back by 1.05; C − P = S − K/1.05 (at 120: 24.76 − 0 = 120 − 95.24); a choice later is a
   call to the end plus a put to the choice date at K brought back (13.61 + 2.49 = 16.10, against a put to the end of 4.31);
   the estimate's width is the sample width over the root of the paths (14.2/√10,000 = 0.14), so each extra digit costs a hundred
   times the paths; halfway in logs is the root of the product (√(8 × 5) = 6.32); a later choice is worth the average of the
   better of acting and not; a day's change is Δ dS + ½Γ dS² + ν dσ + θ dt. Other trees, prices, slopes and draws are made-up
   cases, chosen so the answers come out exact.
   No link: the forward-tree technique and the many-step technique's shrinking steps use e to the ±σ√step, never exact; the
   rate-tree technique's fit brings back by 1.04 and 1.06, whose prices the page rounds. */
//@nl
const W_r30econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r30econ2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const RT_r30econ2=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* parity: C = P + S − K brought back */
nl('30·econ2.parity',{cite:'the parity technique',mk:()=>{ const kb=pick([[105,100],[84,80],[126,120],[63,60]]); return {S:pick([kb[1]-10,kb[1],kb[1]+10,kb[1]+20]),K:kb[0],B:kb[1]}; },
  say:(p,x,nm)=>'a share is at '+p.S+'; a right to sell it at '+p.K+' in a year sells for '+nm+', and the bank pays 5%, so '+p.K+' brought back to today is '+p.B+'; give the price of a right to buy it at '+p.K+' in a year',
  f:(x,p)=>qpos(x)?G_r30econ2(qa(x,Q(p.S-p.B))):null,
  w:(x,p)=>W_r30econ2(qa(x,Q(p.S-p.B)),[['the price is not brought back',qa(x,Q(p.S-p.K))],['the right to sell is left out',p.S-p.B],['the share and the price are swapped',qa(x,Q(p.B-p.S))],['the share is left out',qsub(x,Q(p.B))]]),
  ln:(x,p,r)=>'C = P + S − K/1.05 = '+qs(x)+' + '+p.S+' − '+p.B+' = '+r});
/* parity: a choice later between a call and a put is the call to the end plus a put to the choice date at K brought back */
nl('30·econ2.chooser',{cite:'the parity technique',mk:()=>{ const P=pick([Q(5,2),Q(2),Q(3),Q(7,2),Q(3,2)]); return {P,P2:qa(P,pick([Q(1),Q(3,2),Q(2)]))}; },
  say:(p,x,nm)=>'a right lets its holder choose, at the end of year one, whether it is a right to buy or a right to sell, both at one price and ending at year two; the right to buy to year two is worth '+nm+', a right to sell to year one at the price brought back to year one '+qs(p.P)+', and a right to sell to year two '+qs(p.P2)+': give the worth of the choice',
  f:(x,p)=>qpos(x)?G_r30econ2(qa(x,p.P)):null,
  w:(x,p)=>W_r30econ2(qa(x,p.P),[['the put is run to the end, not to the choice date',qa(x,p.P2)],['only the greater of the two is taken',qlt(x,p.P)?p.P:x],['the call is left out',p.P],['both puts are added',qa(x,qa(p.P,p.P2))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.P)+' = '+r});
/* simulation: the estimate's width is the sample width over the root of the paths */
nl('30·econ2.width',{cite:'the simulation technique',mk:()=>({s:pick([10,12,15,20,30,6])}),
  say:(p,x,nm)=>'a simulation draws '+nm+' paths, and their brought-back payoffs have a sample width of '+p.s+'; give the width of the estimate of the price',
  f:(x,p)=>{ const n=wh(x), r=n&&n>=4?RT_r30econ2(n):null; return r?G_r30econ2(Q(p.s,r)):null; },
  w:(x,p)=>{ const r=RT_r30econ2(wh(x)); return W_r30econ2(Q(p.s,r),[['the width is divided by the paths, not their root',qm(Q(p.s),qi(x))],['the 95% reach of two widths is given',Q(2*p.s,r)],['the sample width is given as it is',p.s]]); },
  ln:(x,p,r)=>p.s+' ÷ √'+qs(x)+' = '+p.s+' ÷ '+RT_r30econ2(wh(x))+' = '+r});
/* simulation: to make the width k times smaller takes k² times the paths */
nl('30·econ2.paths',{cite:'the simulation technique',mk:()=>({k:pick([2,3,10])}),
  say:(p,x,nm)=>'a simulation of '+nm+' paths gives an estimate of some width; give how many paths make the width '+p.k+' times smaller',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?G_r30econ2(Q(n*p.k*p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30econ2(Q(n*p.k*p.k),[['the paths are taken to scale like the width',n*p.k],['the paths are cubed with the factor',n*p.k*p.k*p.k],['the factor is added, not multiplied',n+p.k*p.k]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+'² = '+r});
/* explain: a price move dS explains Δ dS + ½Γ dS² */
nl('30·econ2.explain',{cite:'the explain technique',mk:()=>({D:pick([20,30,50,60]),G:pick([Q(1),Q(2),Q(3,2)])}),
  say:(p,x,nm)=>'a book of options has slope in price '+p.D+' and bend in price '+qs(p.G)+', and the share rises by '+nm+'; give the change in the book’s worth that the slope and the bend explain',
  f:(x,p)=>qpos(x)&&qlt(x,Q(11))?G_r30econ2(qa(qm(Q(p.D),x),qm(qm(Q(1,2),p.G),qm(x,x)))):null,
  w:(x,p)=>W_r30econ2(qa(qm(Q(p.D),x),qm(qm(Q(1,2),p.G),qm(x,x))),[['the bend is left out',qm(Q(p.D),x)],['the half is left off the bend',qa(qm(Q(p.D),x),qm(p.G,qm(x,x)))],['the move is not squared in the bend’s part',qa(qm(Q(p.D),x),qm(qm(Q(1,2),p.G),x))]]),
  ln:(x,p,r)=>p.D+' × '+qs(x)+' + ½ × '+qs(p.G)+' × '+qs(x)+'² = '+r});
/* log-rate: halfway in logs between a rate and the middle level is the root of their product */
nl('30·econ2.logmid',{cite:'the log-rate technique',mk:()=>({m:pick([4,9,16,25])}),
  say:(p,x,nm)=>'a rate tree built in logs pulls a rate of '+nm+'% halfway in logs toward its middle level of '+p.m+'%; give the rate it is pulled to, in percent',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>49||n===p.m) return null; const r=RT_r30econ2(n*p.m); return r?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30econ2(Q(RT_r30econ2(n*p.m)),[['the plain middle is taken, not the middle in logs',Q(n+p.m,2)],['the product is not rooted',n*p.m],['the pull is taken the whole way',p.m]]); },
  ln:(x,p,r)=>'√('+qs(x)+' × '+p.m+') = '+r});
/* simulated-choice: average over draws of the better of launching and not */
nl('30·econ2.choice',{cite:'the simulated-choice technique',mk:()=>{ const all=[60,70,80,90,100,110,120,130,140,150,160]; const d=[pick(all),pick(all),pick(all),pick(all)]; return {d}; },
  say:(p,x,nm)=>'four equally likely draws of what a project’s takings are worth today come out '+p.d.join(', ')+', and launching costs '+nm+' brought back to today; give the worth of the project with the right not to launch',
  f:(x,p)=>{ if(!qpos(x)) return null; let s=Q(0); p.d.forEach(v=>{ const g=qsub(Q(v),x); if(qpos(g)) s=qa(s,g); }); return qpos(s)?G_r30econ2(qm(s,Q(1,4))):null; },
  w:(x,p)=>{ let s=Q(0), k=0; p.d.forEach(v=>{ const g=qsub(Q(v),x); if(qpos(g)){ s=qa(s,g); k++; } }); const a=qm(Q(p.d.reduce((u,v)=>u+v,0),4),Q(1)); return W_r30econ2(qm(s,Q(1,4)),[['the plain worth is taken, launching on every draw',qsub(a,x)],['the gains are added, not averaged',s],['the share of draws that pay is given',Q(k,4)]]); },
  ln:(x,p,r)=>'('+p.d.map(v=>'max('+v+' − '+qs(x)+', 0)').join(' + ')+') ÷ 4 = '+r});
sd('30·econ2.counts','30·econ2','prices, paths and rates',()=>pick([pick([Q(3,2),Q(2),Q(5,2),Q(3),Q(4),Q(5),Q(10),Q(14)]),pick([100,400,900,2500]),pick([2,8,18,5,20,9,16]),pick([75,85,95,105,115])]));
//@st
const ok_r30econ2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30econ2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r30econ2=(a,b)=>qa(a,qn(b));
/* many-step: the payoff at the upper fork of one step (none at the lower) to the right's price today, q·payoff ÷ (1 + r) */
const TR_r30econ2=[{u:Q(6,5),d:Q(9,10),r:Q(1,20),t:'1.2 or 0.9',pc:5},{u:Q(2),d:Q(1,2),r:Q(1,4),t:'2 or one half',pc:25},{u:Q(3,2),d:Q(3,4),r:Q(1,5),t:'1.5 or 0.75',pc:20},
  {u:Q(2),d:Q(1),r:Q(1,4),t:'2 or 1',pc:25},{u:Q(5,4),d:Q(1),r:Q(1,10),t:'1.25 or 1',pc:10}];
const QW_r30econ2=c=>qd(sub_r30econ2(qa(Q(1),c.r),c.d),sub_r30econ2(c.u,c.d));
const WR_r30econ2=(x,c)=>{ const q=QW_r30econ2(c), b=qa(Q(1),c.r); return V_r30econ2(qd(qm(x,q),b),[[qm(x,q),'the weighted payoff is not brought back to today'],[qd(x,b),'the weights are left out, as if the payoff were sure'],[qd(qm(x,sub_r30econ2(Q(1),q)),b),'the weight of the lower fork is put on the upper'],[qm(x,Q(1,2)),'the forks are weighted a half each and nothing is brought back']]); };
T('30·econ2.roll','30·econ2','dollars','dollars','the many-step technique',
  q=>{ const c=pk(TR_r30econ2.filter(c=>{ const v=qd(qm(q.v,QW_r30econ2(c)),qa(Q(1),c.r)); return ok_r30econ2(v)&&nice(v)&&qf(v)>=1&&WR_r30econ2(q.v,c).length===3; })); return c?{c}:null; },
  p=>'that is what a right pays at the upper fork after one step of a tree, and it pays nothing at the lower; in the step the share is multiplied by '+p.c.t+' and the bank pays '+p.c.pc+'%, so the weight on up is the one that makes the share a fair game after bringing back: find the right’s price today in dollars',
  (p,x)=>qd(qm(x,QW_r30econ2(p.c)),qa(Q(1),p.c.r)),
  (p,x)=>WR_r30econ2(x,p.c));
//@src
S('30·econ2.s_payoff','30·econ2','dollars','a right on a share',()=>{ const n=pk([10,20,21,42,63,105,110,220,500,1050]), w=pk(WHO); return {v:Q(n),story:w+' prices a right on a share at '+AT()+': if the share goes up in the year, the right pays '+n+' dollars.'}; });
