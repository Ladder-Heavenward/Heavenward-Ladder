/* 30·nav3 How Does a Search Map Update as You Look? (sea navigation, rung 30). Techniques: random-search, empty-search, log-odds,
   cell-rule, and the ring shares for lost people. Numbers from the page: a sweep width of 1 km, 100 km of track over 100 km², coverage
   WL/A = 1; cells at 0.4, 0.3, 0.2 and 0.1 and a finding chance of about 0.632; a hit 7 times in 10 from a filled cell and 2 in 10 from an
   empty one, a pass 3 in 10 and 8 in 10; cells 20 cm square and a reading at 2.3 m changing 12 cells. Other widths, areas, chances
   and cell sizes are made-up cases.
   No link: the chance a random search finds, 1 − e^(−c), and the log-odds amounts ln 3.5 and ln 0.375 are not exact (the log-odds link
   works on the odds they stand for); the ring shares of lost people divide by π. */
//@nl
const W_r30nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* random-search: the coverage WL/A */
nl('30·nav3.cover',{cite:'the random-search technique',mk:()=>pick([{W:1,A:100},{W:1,A:50},{W:2,A:100},{W:1,A:60},{W:2,A:120},{W:1,A:40}]),
  say:(p,x,nm)=>'a boat that sees a strip '+p.W+' km wide runs '+nm+' km of track over '+p.A+' km² of sea; give the coverage, the area swept over the area searched',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qm(x,Q(p.W)),Q(p.A)); return r.q<=12&&qlt(r,Q(6))?r:null; },
  w:(x,p)=>W_r30nav3(qd(qm(x,Q(p.W)),Q(p.A)),[['the sweep width is left out',qd(x,Q(p.A))],['the area is put over the area swept',qd(Q(p.A),qm(x,Q(p.W)))],['half the width is used, the reach to one side',qd(qm(x,Q(p.W)),Q(2*p.A))]]),
  ln:(x,p,r)=>'c = '+p.W+' × '+qs(x)+' ÷ '+p.A+' = '+r});
/* empty-search: the searched cell's chance after nothing is found, p(1 − q)/(1 − pq) */
nl('30·nav3.after',{cite:'the empty-search technique',mk:()=>pick([{q:Q(1,2)},{q:Q(1,3)},{q:Q(2,3)},{q:Q(1,4)},{q:Q(3,4)}]),
  say:(p,x,nm)=>'a cell of a search map holds a drifting dinghy with chance '+nm+', and a search of it finds the dinghy there with chance '+qs(p.q)+'; the search finds nothing: give the cell’s new chance',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const r=qd(qm(x,qsub(Q(1),p.q)),qsub(Q(1),qm(x,p.q))); return r.q<=12?r:null; },
  w:(x,p)=>W_r30nav3(qd(qm(x,qsub(Q(1),p.q)),qsub(Q(1),qm(x,p.q))),[['the cell is lowered but the map is not scaled back to add to 1',qm(x,qsub(Q(1),p.q))],['the rule for an unsearched cell is used',qd(x,qsub(Q(1),qm(x,p.q)))],['the empty search is taken to tell nothing',x],['the finding chance is taken off the cell’s chance',qlt(p.q,x)?qsub(x,p.q):null]]),
  ln:(x,p,r)=>qs(x)+'(1 − '+qs(p.q)+') ÷ (1 − '+qs(x)+' × '+qs(p.q)+') = '+r});
/* log-odds: each reading multiplies a cell's odds by P(reading | filled)/P(reading | empty); a hit 0.7/0.2, a pass 0.3/0.8 */
nl('30·nav3.odds',{cite:'the log-odds technique',mk:()=>pick([{h:1},{h:1},{h:0}]),
  say:(p,x,nm)=>'a map cell has odds '+nm+' that something is there, and a range beam '+(p.h?'reports a hit in it, which comes 7 times in 10 from a filled cell and 2 in 10 from an empty one':'passes through it, which happens 3 times in 10 for a filled cell and 8 in 10 for an empty one')+'; give the cell’s new odds',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,p.h?Q(7,2):Q(3,8)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30nav3(qm(x,p.h?Q(7,2):Q(3,8)),p.h?[['only the chance from a filled cell is used',qm(x,Q(7,10))],['the ratio is turned upside down',qm(x,Q(2,7))],['the ratio is added, not multiplied',qa(x,Q(7,2))]]:[['only the chance from a filled cell is used',qm(x,Q(3,10))],['the ratio is turned upside down',qm(x,Q(8,3))],['the ratio is added, not multiplied',qa(x,Q(3,8))]]),
  ln:(x,p,r)=>qs(x)+' × '+(p.h?'0.7/0.2':'0.3/0.8')+' = '+r});
/* cell-rule: a reading at distance d changes the cells it passed and the one it came back from, nothing beyond */
nl('30·nav3.cells',{cite:'the cell-rule technique',mk:()=>pick([{s:20},{s:10},{s:25},{s:50},{s:20}]),
  say:(p,x,nm)=>'a mower’s map has cells '+p.s+' cm long along its beam, and a reading reports something '+nm+' cm ahead; give how many cells the reading changes, the ones passed and the one it came back from',
  f:(x,p)=>{ const d=wh(x); return d!==null&&d>p.s&&d%p.s!==0&&d<=60*p.s?Q(Math.floor(d/p.s)+1):null; },
  w:(x,p)=>{ const d=wh(x), k=Math.floor(d/p.s); return W_r30nav3(Q(k+1),[['the cell it came back from is left out',Q(k)],['only the cell it came back from is changed',Q(1)],['one cell beyond is changed too',Q(k+2)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+(Math.floor(wh(x)/p.s))+' cells passed, plus the one hit = '+r});
sd('30·nav3.counts','30·nav3','track lengths, odds and distances',()=>pick([Q(1,2),Q(1,3),Q(2,5),Q(1,4),Q(3,10),1,2,4,50,100,120,230,145,90,75]));
//@st
const OK_r30nav3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-7; };
const V_r30nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30nav3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* random-search: kilometres of track to the square kilometres swept, sweep width times track length */
T('30·nav3.sweep','30·nav3','kilometres','square kilometres','the random-search technique',
  q=>{ const m=pk([[Q(1),'1 km'],[Q(2),'2 km'],[Q(1,2),'half a kilometre'],[Q(3,2),'1.5 km']].filter(([W])=>OK_r30nav3(qm(q.v,W)))); return m?{W:m[0],s:m[1]}:null; },
  p=>'that is the track a search boat runs, and it sees a strip '+p.s+' wide, its sweep width: find the area swept in square kilometres',
  (p,x)=>qm(x,p.W),
  (p,x)=>V_r30nav3(qm(x,p.W),[[x,'the sweep width is left out'],[qm(x,qd(p.W,Q(2))),'the reach to one side is used as the width'],[qm(x,qm(p.W,Q(2))),'the width is counted once each side of the track']]));
//@src
S('30·nav3.s_track','30·nav3','kilometres','a search boat’s track',()=>{ const n=pk([20,40,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' logs a search boat’s track at '+AT()+', looking for a dinghy that slipped its mooring: '+n+' km.'}; });
