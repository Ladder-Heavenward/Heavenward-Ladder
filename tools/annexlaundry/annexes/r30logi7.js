/* 30·logi7 Where Should You Look Next? (logistics, rung 30). Techniques: random-sweep, effort-spread, index, look-then-leap.
   Numbers from the page: a strip of 4000 square metres, a detector sweeping 1 metre, 2000 metres walked, a swept share 0.5; zones at 0.5,
   0.3 and 0.2, sweeps 0.2 and 0.6 an hour; recipes tried 5, 3 and 2 times; ten flats, let r − 1 go, (r − 1)/(k − 1) for the best at k.
   No link: the chance a wandering search finds, 1 − e^(−WL/A), the effort-spread chances p e^(−cz) and the index bonus √(2 ln n ÷ n_i)
   are exact for no dealt amount; their inputs, the swept share and a zone's chance after a miss with a stated finding chance, are linked. */
//@nl
const W_r30logi7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* random-sweep: the swept share WL/A, the share neat rows would cover */
nl('30·logi7.share',{cite:'the random-sweep technique',mk:()=>pick([{W:1,A:12},{W:1,A:24},{W:2,A:24},{W:1,A:60},{W:1,A:120},{W:2,A:60}]),
  say:(p,x,nm)=>'a metal detector that sweeps a path '+p.W+' metre'+(p.W===1?'':'s')+' wide is walked '+nm+' metres over a sandpit of '+p.A+' square metres; give the swept share, WL/A, the chance neat side-by-side rows would find a ring somewhere in it',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.W,p.A)); return qlt(Q(1),r)||r.q>12?null:r; },
  w:(x,p)=>W_r30logi7(qm(x,Q(p.W,p.A)),[['the width is left out',qd(x,Q(p.A))],['the half-metre reach is used as the width',qm(x,Q(p.W,2*p.A))],['the share is counted twice, once each way along a row',qm(x,Q(2*p.W,p.A))],['the sandpit is put over the area swept',qd(Q(p.A),qm(x,Q(p.W)))],['a nought is dropped from the sandpit’s area',qm(x,Q(10*p.W,p.A))]]),
  ln:(x,p,r)=>'WL ÷ A = '+p.W+' × '+qs(x)+' ÷ '+p.A+' = '+r});
/* effort-spread: a zone of chance p searched with finding chance d and missed keeps p(1 − d)/(1 − pd) */
nl('30·logi7.after',{cite:'the effort-spread technique',mk:()=>pick([{d:Q(1,2)},{d:Q(1,3)},{d:Q(1,4)},{d:Q(2,3)}]),
  say:(p,x,nm)=>'a lost box is in a zone with chance '+nm+', and an hour there finds it, if it is there, with chance '+qs(p.d)+'; after an hour there with no find, give the zone’s chance by the belief update, p(1 − d) over the chance of no find',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const r=qd(qm(x,qsub(Q(1),p.d)),qsub(Q(1),qm(x,p.d))); return r.q<=12?r:null; },
  w:(x,p)=>W_r30logi7(qd(qm(x,qsub(Q(1),p.d)),qsub(Q(1),qm(x,p.d))),[['the chance is lowered but not scaled up by the chance of no find',qm(x,qsub(Q(1),p.d))],['the miss is taken to tell nothing',x],['the finding chance is taken off the zone’s chance',qsub(x,p.d)],['the chance of no find is given',qsub(Q(1),qm(x,p.d))]]),
  ln:(x,p,r)=>qs(x)+'(1 − '+qs(p.d)+') ÷ (1 − '+qs(x)+' × '+qs(p.d)+') = '+r});
/* look-then-leap: with r − 1 let go, the best at viewing k is taken with chance (r − 1)/(k − 1) */
nl('30·logi7.leap',{cite:'the look-then-leap technique',mk:()=>({g:pick([1,2,3,4])}),
  say:(p,x,nm)=>'flats are viewed one at a time in random order and the rule lets the first '+p.g+' go, then takes the first that beats every one seen; the best flat is at viewing '+nm+': give the chance the rule takes it, that the best of those before it lies among the '+p.g+' let go',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>p.g&&k<=13?Q(p.g,k-1):null; },
  w:(x,p)=>{ const k=wh(x); return W_r30logi7(Q(p.g,k-1),[['the viewing itself is counted among those before it',Q(p.g,k)],['the chance the best is at that viewing is given',Q(1,k)],['one more is counted as let go',Q(p.g+1,k-1)]]); },
  ln:(x,p,r)=>p.g+' ÷ ('+qs(x)+' − 1) = '+r});
sd('30·logi7.counts','30·logi7','viewings, walks and zone chances',()=>pick([3,4,5,6,8,10,12,200,300,500,1000,2000,Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,5)]));
//@st
const OK_r30logi7=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30logi7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30logi7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* random-sweep: the area a path sweeps is its width times its length, the most neat rows could cover */
T('30·logi7.sweep','30·logi7','metres','square metres','the random-sweep technique',
  q=>{ if(!(qf(q.v)>=1&&qf(q.v)<=50000)) return null; const m=pk([[Q(1),'1','half a metre'],[Q(2),'2','a metre'],[Q(1,2),'0.5','a quarter of a metre'],[Q(3),'3','a metre and a half']].filter(([W])=>OK_r30logi7(qm(q.v,W)))); return m?{W:m[0],s:m[1],h:m[2]}:null; },
  p=>'that is the length of path walked with a detector that finds anything within '+p.h+' of its line, so it sweeps a strip '+p.s+' metre'+(p.s==='1'?'':'s')+' wide: find the area swept, width times length, in square metres, the most neat rows could cover',
  (p,x)=>qm(x,p.W),
  (p,x)=>V_r30logi7(qm(x,p.W),[[qm(x,qd(p.W,Q(2))),'the reach to one side is used as the width'],[x,'the width is left out'],[qm(x,qm(p.W,p.W)),'the width is squared']]));
//@src
S('30·logi7.s_walk','30·logi7','metres','a search walk on a beach',()=>{ const n=pk([500,1000,2000,4000]), w=pk(WHO); return {v:Q(n),story:w+' walks a beach at '+AT()+' with a metal detector, looking for a lost ring: '+n.toLocaleString('en-US')+' metres in all.'}; });
