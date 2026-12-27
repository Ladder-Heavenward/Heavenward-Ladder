/* 8·logi How Full Can the Lorries Be? (logistics, rung 8: fractions as answers). Techniques: layer, first-with-room,
   biggest-first, differencing, free-first, station, stowage. Numbers only from the page: loads 2, 5, 4, 7, 1, 3, 8 tonnes, lorries of
   10, floor 30 ÷ 10 = 3, first with room uses fewer than twice the total over the room plus one; differencing {8,7,6,5,4} to a gap of
   2, biggest-first a gap of 4, floor half the total; 3 bays, jobs 5, 5, 4, 4, 3, 3, 3, floor the greater of 27 ÷ 3 = 9 and the
   biggest job 5, free-first at most twice the best, longest first at most a third above; stations under a beat of 10, total 30, 4 used,
   idle 40 − 30; a stack of 24 + 18 + 12 = 54 ≤ 60 tonnes. Other lorry sizes, beats and limits in the links are made-up cases.
   No link: the layer technique counts cartons by whole fits along and across a pallet, a count of cartons from millimetres that
   no existing unit carries; biggest-first's eleven-ninths bound is only quoted, not worked. */
//@nl
const W3_r08logi=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null) continue; const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r08logi=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* first-with-room: the floor, the total over one lorry's room, rounded up */
nl('8·logi.floor',{cite:'the first-with-room technique',mk:()=>({C:pick([10,12,20])}),
  say:(p,x,nm)=>'loads adding to '+nm+' tonnes go in lorries that carry '+p.C+' tonnes each; give the floor, the fewest lorries any packing could use',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.C&&n<=999?Q(Math.ceil(n/p.C)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(n/p.C); return W3_r08logi(Q(r),[['the total over the room is rounded down',Math.floor(n/p.C)],['the total over the room is left as it is',n%p.C?Q(n,p.C):null],['a spare lorry is added on top',r+1],['the room is taken off the total, not divided into it',n-p.C]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.C+' rounded up = '+r});
/* first-with-room: at most one lorry is half full or less, so (k − 1) · C/2 < total */
nl('8·logi.most',{cite:'the first-with-room technique',mk:()=>({C:pick([10,12,20])}),
  say:(p,x,nm)=>'loads adding to '+nm+' tonnes go, first with room, in lorries of '+p.C+' tonnes; every lorry but one is more than half full; give the most lorries the rule can use',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.C&&n<=999?Q(Math.ceil(2*n/p.C)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(2*n/p.C); return W3_r08logi(Q(r),[['the floor is given, not the most',Math.ceil(n/p.C)],['one more is added after rounding up',r+1],['every lorry is taken to be more than half full',Math.ceil(2*n/p.C-1)===r?null:Math.ceil(2*n/p.C-1)],['the room is doubled, not the total',Math.ceil(n/(2*p.C))]]); },
  ln:(x,p,r)=>'(k − 1) · '+p.C+'/2 < '+qs(x)+', so k − 1 < '+qs(Q(2*wh(x),p.C))+' and k ≤ '+r});
/* differencing: replace the two biggest loads by their difference until one number, the gap, is left */
const KK_r08logi=a=>{ let s=a.slice(); while(s.length>1){ s.sort((u,v)=>v-u); const d=s[0]-s[1]; s=s.slice(2); s.push(d); } return s[0]; };
const LPT_r08logi=a=>{ let u=0,v=0; a.slice().sort((p,q)=>q-p).forEach(z=>{ if(u<=v) u+=z; else v+=z; }); return Math.abs(u-v); };
nl('8·logi.diff',{cite:'the differencing technique',mk:()=>{ const o=[pick([7,8,9]),pick([5,6,7]),pick([4,5]),pick([2,3,4])]; return {o}; },
  say:(p,x,nm)=>'loads of '+nm+', '+p.o.join(', ')+' tonnes are shared between two lorries by differencing, the two biggest replaced by their difference again and again; give the gap between the lorries, in tonnes',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>20) return null; const g=KK_r08logi([n].concat(p.o)); return g>0?Q(g):null; },
  w:(x,p)=>{ const a=[wh(x)].concat(p.o), g=KK_r08logi(a), t=a.reduce((s,v)=>s+v,0); return W3_r08logi(Q(g),[['biggest first is run, each load to the lighter lorry',LPT_r08logi(a)],['half the total is given, the floor, not the gap',Q(t,2)],['the two biggest are taken apart once and the gap read there',Math.max(...a)-a.slice().sort((u,v)=>v-u)[1]],['the biggest less the smallest is taken',Math.max(...a)-Math.min(...a)]]); },
  ln:(x,p,r)=>'differencing {'+[wh(x)].concat(p.o).sort((u,v)=>v-u).join(', ')+'} down to one number: '+r});
/* free-first: no plan finishes before the total over the bays or before the biggest job */
nl('8·logi.bays',{cite:'the free-first technique',mk:()=>({b:pick([2,3,4]),J:pick([4,5,6,8])}),
  say:(p,x,nm)=>'jobs adding to '+nm+' hours are shared among '+p.b+' bays, the biggest job '+p.J+' hours; give the floor on the finish, in hours',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.J),x)||!qlt(x,Q(301))) return null; const t=qd(x,Q(p.b)); return OK_r08logi(qlt(t,Q(p.J))?Q(p.J):t); },
  w:(x,p)=>{ const t=qd(x,Q(p.b)), r=qlt(t,Q(p.J))?Q(p.J):t; return W3_r08logi(r,[['only the total over the bays is used',t],['only the biggest job is used',Q(p.J)],['the two floors are added',qa(t,Q(p.J))],['the whole total is taken, as if on one bay',x]]); },
  ln:(x,p,r)=>'greater of '+qs(x)+' ÷ '+p.b+' = '+qs(qd(x,Q(p.b)))+' and '+p.J+': '+r});
/* free-first: taken longest first, the finish is never more than a third above the best */
nl('8·logi.third',{cite:'the free-first technique',mk:()=>({}),
  say:(p,x,nm)=>'the best plan for some jobs on parallel bays finishes in '+nm+' hours; give the latest the free-first rule can finish with the jobs taken longest first',
  f:x=>qpos(x)&&qlt(x,Q(301))?OK_r08logi(qm(x,Q(4,3))):null,
  w:x=>W3_r08logi(qm(x,Q(4,3)),[['the bound for jobs in any order, twice the best, is used',qm(x,Q(2))],['a third of the best is given, not the finish',qd(x,Q(3))],['a third is added as an hour',qa(x,Q(1,3))],['the finish is taken a third below the best',qm(x,Q(2,3))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(x)+'/3 = '+r});
/* station: idle time is stations times the beat less the total work */
nl('8·logi.idle',{cite:'the station technique',mk:()=>({b:pick([10,12,15]),W:pick([30,40,45,50])}),
  say:(p,x,nm)=>'a line uses '+nm+' stations under a beat of '+p.b+' minutes to do '+p.W+' minutes of work on each cart; give the idle minutes in each beat, all stations together',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12&&n*p.b>p.W?OK_r08logi(Q(n*p.b-p.W)):null; },
  w:(x,p)=>{ const n=wh(x), r=n*p.b-p.W; return W3_r08logi(Q(r),[['the work is left out, so every station counts as idle',n*p.b],['the idle time of one station on average is given',Q(r,n)],['one station too many is counted',r+p.b],['the floor on the stations is used, not those used',Math.ceil(p.W/p.b)*p.b-p.W]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.b+' − '+p.W+' = '+r});
/* stowage: a stack's weights may add to no more than its limit */
nl('8·logi.stow',{cite:'the stowage technique',mk:()=>({a:pick([12,18,20,24]),b:pick([6,8,10,12])}),
  say:(p,x,nm)=>'a stack on a ship may bear '+nm+' tonnes and already holds boxes of '+p.a+' and '+p.b+' tonnes; give the most the box on top may weigh, in tonnes',
  f:(x,p)=>qpos(x)&&qlt(Q(p.a+p.b),x)&&qlt(x,Q(301))?OK_r08logi(qsub(x,Q(p.a+p.b))):null,
  w:(x,p)=>W3_r08logi(qsub(x,Q(p.a+p.b)),[['only the lowest box is taken off',qsub(x,Q(p.a))],['the boxes are added to the limit',qa(x,Q(p.a+p.b))],['the limit is shared among three boxes',qd(x,Q(3))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.a+' − '+p.b+' = '+r});
sd('8·logi.counts','8·logi','loads, hours and stations',()=>pick([pick([30,27,54,60]),pick([3,4,5,6,8]),pick([24,36,45])]));
//@st
const V3_r08logi=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* free-first: hours of jobs to the floor on the finish over b bays, no job longer than that share */
T('8·logi.finish','8·logi','hours','hours','the free-first technique',
  (q,c)=>{ if(qf(q.v)>600) return null; const b=pk([2,3,4].filter(b=>nice(qd(q.v,Q(b))))); return b?{b}:null; },
  p=>'that is the time of all the jobs waiting at a depot, shared among '+p.b+' bays, no single job longer than a fair share; no plan can finish before the total over the bays: find that floor on the finish, in hours',
  (p,x)=>qd(x,Q(p.b)),
  (p,x)=>V3_r08logi(qd(x,Q(p.b)),[[x,'the jobs are taken to run on one bay'],[qm(x,Q(p.b)),'the total is multiplied by the bays'],[qd(x,Q(p.b+1)),'one bay too many is counted'],[qm(qd(x,Q(p.b)),Q(2)),'twice the best, the rule’s bound, is given']]));
/* differencing: tonnes of loads for two lorries to the floor on the heavier lorry, half the total */
T('8·logi.half','8·logi','tonnes','tonnes','the differencing technique',
  (q,c)=>nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the total of the loads to be shared between two lorries, none heavier than half of it; no split can make the heavier lorry lighter than half the total: find that floor, in tonnes',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V3_r08logi(qd(x,Q(2)),[[x,'the whole total is put on one lorry'],[qd(x,Q(4)),'the total is halved for each lorry again'],[qm(x,Q(2)),'the total is doubled for two lorries']]));
//@src
S('8·logi.s_loads','8·logi','tonnes','loads waiting at a depot',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' adds up the loads waiting at a depot at '+AT()+': '+n+' tonnes.'}; });
S('8·logi.s_jobs','8·logi','hours','jobs waiting for the bays',()=>{ const n=pk([12,18,24,27,30]), w=pk(WHO); return {v:Q(n),story:w+' adds up the loading jobs waiting for the bays at '+AT()+': '+n+' hours of work.'}; });
