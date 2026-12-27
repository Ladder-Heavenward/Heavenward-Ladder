/* 5·eng17 How Does a Long Path Fit in a Small Box? (engineering, rung 5). Techniques: needed-length, fold, travel, price.
   Numbers only from the page: dough resting 40 minutes on a belt at 3 m a minute, 120 m, a room 10 m long, 12 legs, 11 turns, or 20 m,
   6 legs, 5 turns; 90 cm of sheet travel in a box 30 cm wide, 3 legs; 600 stores at 1/12,000 s a tick, 1/20 s. Other speeds, rooms,
   legs and ticks are stated cases. No link: the price technique's shares passed on at each turn (9/10 three times is 729/1000) give
   fractions past the number links' limits; its turn count is linked. */
//@nl
const ok_r05eng17=r=>r&&r.p>0&&r.p<=999&&r.q<=12?r:null;
const W_r05eng17=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!ok_r05eng17(q)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fold: needed metres over the room's length gives the legs */
nl('5·eng17.legs',{cite:'the fold technique',mk:()=>({L:pick([5,10,20,30])}),
  say:(p,x,nm)=>'a job needs '+nm+' metres of path, and the room for it is '+p.L+' metres long; give how many legs as long as the room the path folds into',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.L)); return wh(r)&&r.p>=2?ok_r05eng17(r):null; },
  w:(x,p)=>{ const r=qd(x,Q(p.L)); return W_r05eng17(r,[['the box is put over the path',qd(Q(p.L),x)],['the room’s length is taken off the path, not divided into it',qsub(x,Q(p.L))],['the turns are counted, not the legs',qsub(r,Q(1))],['a leg is added for the last turn',qa(r,Q(1))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+' = '+r});
/* price: legs in a row meet at one turn fewer than the legs */
nl('5·eng17.snag',{cite:'the price technique',mk:()=>({}),
  say:(p,x,nm)=>'a folded path runs in '+nm+' legs in a row; give how many turns it has, the places where what rides it can snag',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=200?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r05eng17(Q(n-1),[['each leg is counted as a turn',n],['a turn is counted at each end of the path too',n+1],['each leg is given a turn at both its ends',2*n]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* travel: a step path's delay is the steps times the time of one tick */
nl('5·eng17.delay',{cite:'the travel technique',mk:()=>({t:pick([2,3,4,5,10,12])}),
  say:(p,x,nm)=>'a chain of '+nm+' small stores passes a signal on by one store at each tick of a clock, a tick lasting 1/'+p.t+' of a millisecond; give the delay, in milliseconds',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?ok_r05eng17(Q(n,p.t)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05eng17(Q(n,p.t),[['the stores are multiplied by '+p.t+', not by 1/'+p.t,n*p.t],['each tick is taken as a whole millisecond',n],['the time is put over the stores, upside down',Q(p.t,n)],['the store the signal starts in is not counted',Q(n-1,p.t)],['one store too many is counted',Q(n+1,p.t)]]); },
  ln:(x,p,r)=>qs(x)+' × 1/'+p.t+' = '+r});
sd('5·eng17.counts','5·eng17','path lengths, legs and stores',()=>pick([3,6,12,24,60,90,120,240]));
//@st
const V_r05eng17=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05eng17=(a,b)=>qa(a,qn(b));
/* needed-length: minutes of stay to metres of path, at a belt speed of v metres a minute */
T('5·eng17.need','5·eng17','minutes','metres','the needed-length technique',
  q=>{ if(qf(q.v)>600) return null; const v=pk([1,2,3,4,5,6].filter(v=>nice(qm(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is how long dough must rest while it rises on a moving belt, and the belt runs '+p.v+' metre'+(p.v===1?'':'s')+' a minute; the needed length is the time times the speed, found before any thought of the box: find it in metres',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r05eng17(qm(x,Q(p.v)),[[qd(x,Q(p.v)),'the time is divided by the speed, and the units do not check'],[qa(x,Q(p.v)),'the speed is added to the time'],[x,'the minutes are taken as metres']]));
/* fold: metres of path folded into k legs to the length of each leg, the box's length */
T('5·eng17.box','5·eng17','metres','metres','the fold technique',
  q=>{ if(qf(q.v)>5000) return null; const k=pk([2,3,4,6,8,10,12].filter(k=>nice(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the length of a path folded back and forth into '+p.k+' equal legs side by side; folding keeps the length, and the path is the legs times the length of a leg: find the length of each leg, the box’s length, in metres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r05eng17(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the path is multiplied by the legs'],[qd(x,Q(p.k-1)),'the turns are counted for the legs'],[x,'folding is taken to change nothing']]));
//@src
S('5·eng17.s_rest','5·eng17','minutes','dough rising on a belt',()=>{ const n=pk([20,30,40,45,60]), w=pk(WHO); return {v:Q(n),story:w+' times how long shaped dough must rest to rise at '+AT()+': '+n+' minutes.'}; });
S('5·eng17.s_path','5·eng17','metres','a long path for a small room',()=>{ const n=pk([60,90,120,240]), w=pk(WHO); return {v:Q(n),story:w+' works out the length of belt a job needs at '+AT()+': '+n+' metres.'}; });
