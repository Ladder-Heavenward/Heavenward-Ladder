/* 30·logi9 Can a Sample Tell You How a Line Is Running? (logistics, rung 30). Techniques: glance-count, average-chart, let-through,
   stop-early, padding, allowance, ratio-check, blend. Numbers from the page: four rods an hour, limits 3σ/√n; run times averaging 40
   minutes, padding 6.6; parts with spread widths 40, 30 and 20 (thousands), a cost index of 112 now and 120 then; the claimed
   1 : 29 : 300 (330 in all) against 964 events; a blend weight 1/(1 + kμ) with k = 0.25 and μ = 7.2. Other widths, indices and counts
   are made-up cases.
   No link: the glance-count technique needs 1.96² and gives counts past a thousand (1801); the let-through technique needs (1 − p)⁵⁰;
   the stop-early technique multiplies by 0.95/0.99 per clip and stops on logs; none of these comes out as a small exact amount. */
//@nl
const W_r30logi9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* allowance: independent spreads add, not spread widths: the spread of a total is a² + b² */
nl('30·logi9.spread',{cite:'the allowance technique',mk:()=>pick([{b:2},{b:3},{b:4},{b:5},{b:10},{b:6}]),
  say:(p,x,nm)=>'two independent parts of a cost estimate have spread widths '+nm+' and '+p.b+' thousand dollars; give the spread of their total, the sum of the two spreads, each the square of its width',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a*a+p.b*p.b<=999?Q(a*a+p.b*p.b):null; },
  w:(x,p)=>{ const a=wh(x); return W_r30logi9(Q(a*a+p.b*p.b),[['the widths are added and then squared',Q((a+p.b)*(a+p.b))],['the widths are added, not the spreads',Q(a+p.b)],['only the first width is squared',Q(a*a+p.b)],['the larger spread alone is taken',Q(Math.max(a,p.b)*Math.max(a,p.b))]]); },
  ln:(x,p,r)=>qs(x)+'² + '+p.b+'² = '+r});
/* padding: the spare share is the padding over the average run time */
nl('30·logi9.spare',{cite:'the padding technique',mk:()=>pick([{A:20},{A:30},{A:40},{A:60},{A:24},{A:36}]),
  say:(p,x,nm)=>'a bus route’s run times average '+p.A+' minutes, and the timetable pads them by '+nm+' minutes to a high percentile; give the route’s spare share, the padding over the average',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.A))) return null; const r=qd(x,Q(p.A)); return r.q<=12?r:null; },
  w:(x,p)=>W_r30logi9(qd(x,Q(p.A)),[['the time allowed is put over the average',qd(qa(x,Q(p.A)),Q(p.A))],['the padding is put over the time allowed',qd(x,qa(x,Q(p.A)))],['the average is put over the padding',qd(Q(p.A),x)]]),
  ln:(x,p,r)=>'spare share = '+qs(x)+' ÷ '+p.A+' = '+r});
/* ratio-check: the expected count of one kind is the total times its share of the claimed ratio 1 : 29 : 300 */
nl('30·logi9.expect',{cite:'the ratio-check technique',mk:()=>pick([{k:1,s:'serious injuries'},{k:29,s:'minor injuries'},{k:300,s:'near misses'}]),
  say:(p,x,nm)=>'a depot’s record holds '+nm+' events in all, and a poster claims 1 serious injury to 29 minor injuries to 300 near misses; give the expected count of '+p.s+', the claimed share times the total',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; const r=Q(n*p.k,330); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r30logi9(Q(n*p.k,330),[['the three kinds are taken as equal shares',Q(n,3)],['the claimed figure itself is taken as the expected count',Q(p.k)],['the share is taken over 300, the near misses, not over 330',Q(n*p.k,300)],['the share is taken over 30, leaving out the near misses',Q(n*p.k,30)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' ÷ 330 = '+r});
/* blend: the weight on the prediction is 1/(1 + kμ) */
nl('30·logi9.blend',{cite:'the blend technique',mk:()=>pick([{k:Q(1,4)},{k:Q(1,2)},{k:Q(1,3)},{k:Q(1)}]),
  say:(p,x,nm)=>'a curve for similar junctions predicts '+nm+' crashes over a junction’s years of record, and similar sites differ with k = '+qs(p.k)+'; give the weight the blend puts on the prediction, 1/(1 + kμ)',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(Q(1),qa(Q(1),qm(p.k,x))); return r.q<=12?r:null; },
  w:(x,p)=>W_r30logi9(qd(Q(1),qa(Q(1),qm(p.k,x))),[['the weight on the site’s own count is given',qd(qm(p.k,x),qa(Q(1),qm(p.k,x)))],['the 1 is left out of the bottom',qd(Q(1),qm(p.k,x))],['k is left out',qd(Q(1),qa(Q(1),x))]]),
  ln:(x,p,r)=>'w = 1 ÷ (1 + '+qs(p.k)+' × '+qs(x)+') = '+r});
sd('30·logi9.counts','30·logi9','widths, paddings and counts',()=>pick([5,6,8,9,12,16,4,7,330,660,990,3,6,10,20,2,4]));
//@st
const OK_r30logi9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-7; };
const V_r30logi9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30logi9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* average-chart: the spread width of single readings to the gap from target to a limit for averages of n, 3σ/√n */
T('30·logi9.chart','30·logi9','millimetres','millimetres','the average-chart technique',
  q=>{ const n=pk([4,9,16,25,36].filter(n=>OK_r30logi9(qm(q.v,Q(3,Math.round(Math.sqrt(n))))))); return n?{n,r:Math.round(Math.sqrt(n))}:null; },
  p=>'that is the spread width of single rod lengths from a machine running as it should; each hour '+p.n+' rods are measured and their average plotted, and the limits sit three spreads of the average, 3σ/√n, from the target: find the gap from the target to the upper limit in millimetres',
  (p,x)=>qm(x,Q(3,p.r)),
  (p,x)=>V_r30logi9(qm(x,Q(3,p.r)),[[qm(x,Q(3)),'the limits for single readings are used'],[qm(x,Q(3,p.n)),'the width is divided by the count, not its root'],[qd(x,Q(p.r)),'the three spreads are left out'],[qm(x,Q(6,p.r)),'the gap between the two limits is given']]));
/* allowance: a price carried to the date it is paid, by the ratio of the cost index then to the index now */
T('30·logi9.escalate','30·logi9','thousand dollars','thousand dollars','the allowance technique',
  q=>{ const m=pk([[112,120],[100,105],[120,126],[100,108],[125,130],[100,110]].filter(([a,b])=>OK_r30logi9(qm(q.v,Q(b,a))))); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is a building cost priced at today’s cost index of '+p.a+'; it is paid when the index is expected to stand at '+p.b+': find the cost carried to that date, in thousand dollars',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V_r30logi9(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.a,p.b)),'the index ratio is turned upside down'],[qa(x,Q(p.b-p.a)),'the rise in index points is added to the cost'],[qm(x,Q(p.b-p.a,p.a)),'only the rise is given, not the carried cost']]));
//@src
S('30·logi9.s_rod','30·logi9','millimetres','the spread of cut rods',()=>{ const m=pk([[Q(3,10),'0.3'],[Q(1,2),'0.5'],[Q(2),'2'],[Q(3),'3'],[Q(6),'6'],[Q(6,5),'1.2']]), w=pk(WHO); return {v:m[0],story:w+' reads the spread width of rod lengths from a cutting machine at '+AT()+': '+m[1]+' millimetres.'}; });
S('30·logi9.s_part','30·logi9','thousand dollars','one part of a building estimate',()=>{ const n=pk([150,250,400,560,600,800]), w=pk(WHO); return {v:Q(n),story:w+' prices the ground works of a workshop extension at '+AT()+': '+n+' thousand dollars.'}; });
