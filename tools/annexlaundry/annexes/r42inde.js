/* 42·inde Should Machines Be Grouped by Kind or by Product? (industrial engineering: layout). Techniques: path-or-web, cell-cut,
   bent-line, relink, spare-stage. Numbers only from the page: 8 of the C(5, 2) = 10 pairs of five machines carry parts; 40
   crossing trips a week, each a cart, waiting and handling; eight stations at a pitch of 1.5 m, 7 × 1.5 = 10.5 m each way, walked
   at 1 m a second; a U with legs 2 m apart; stages of 2 × 30, 3 × 15 and 2 × 25 parts an hour give min(60, 45, 50) = 45, and
   2 × 3 × 2 = 12 routes. Minutes a trip, stages and machine counts other than these are made-up teaching cases.
   No link: the relink technique changes which links join fixed dots, a choice of routes, not an amount. */
//@nl
const W_r42inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const N_r42inde=(x,lo,hi)=>{ const n=x?wh(x):null; return n!==null&&n>=lo&&n<=hi?n:null; };
/* path-or-web: the pairs of k machines that could carry parts */
nl('42·inde.pairs',{cite:'the path-or-web technique',mk:()=>({}),
  say:(p,x,nm)=>'a shop has '+nm+' kinds of machine drawn as dots, and a link joins two when parts go between them; give how many pairs of machines there are that a link could join',
  f:x=>{ const k=N_r42inde(x,3,44); return k===null?null:Q(k*(k-1)/2); },
  w:x=>{ const k=wh(x); return W_r42inde(Q(k*(k-1)/2),[['each pair is counted both ways round',k*(k-1)],['the links of one path through them are counted',k-1],['each machine is paired with itself as well',k*k]]); },
  ln:(x,p,r)=>'pairs = k(k − 1) ÷ 2 = '+qs(x)+' × '+(x&&wh(x)?wh(x)-1:'(k − 1)')+' ÷ 2 = '+r});
/* spare-stage: routes through three stages, every machine linked to every machine of the next */
nl('42·inde.routes',{cite:'the spare-stage technique',mk:()=>pick([{b:3,c:2},{b:2,c:2},{b:2,c:3},{b:4,c:2},{b:3,c:3}]),
  say:(p,x,nm)=>'a line has '+nm+' machines in its first stage, '+p.b+' in its second and '+p.c+' in its third, and every machine of a stage feeds every machine of the next; give how many routes a part can take',
  f:(x,p)=>{ const a=N_r42inde(x,1,40); return a===null||a*p.b*p.c>999?null:Q(a*p.b*p.c); },
  w:(x,p)=>{ const a=wh(x); return W_r42inde(Q(a*p.b*p.c),[['the machines are added, not multiplied',a+p.b+p.c],['the last stage is forgotten',a*p.b],['only the links between the first two stages and the last two are added',a*p.b+p.b*p.c]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.b+' × '+p.c+' = '+r});
/* spare-stage: output is the smallest stage total, the smallest cut */
nl('42·inde.out',{cite:'the spare-stage technique',mk:()=>pick([{r:15,a:60,c:50},{r:15,a:60,c:75},{r:20,a:60,c:50},{r:10,a:45,c:40}]),
  say:(p,x,nm)=>'a line’s milling stage makes '+p.a+' parts an hour in all and its boring stage '+p.c+', and its drilling stage has '+nm+' machines of '+p.r+' parts an hour each, every machine feeding every machine of the next stage; give the line’s output in parts an hour',
  f:(x,p)=>{ const n=N_r42inde(x,1,12); return n===null?null:Q(Math.min(p.a,p.c,n*p.r)); },
  w:(x,p)=>{ const n=wh(x), s=n*p.r, r=Math.min(p.a,p.c,s); return W_r42inde(Q(r),[['the stages are added',p.a+p.c+s],['the stages are averaged',Q(p.a+p.c+s,3)],['the largest stage is taken',Math.max(p.a,p.c,s)],['one drill is taken for the whole stage',Math.min(p.a,p.c,p.r)]]); },
  ln:(x,p,r)=>'min('+p.a+', '+p.c+', '+qs(x)+' × '+p.r+') = '+r});
sd('42·inde.counts','42·inde','counts of machines and kinds of machine',()=>pick([pick([2,3,4,5]),pick([5,6,8,10,12])]));
//@st
const D_r42inde=v=>{ if(!v||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1) return false; while(f>=1000) f/=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r42inde=a=>a.every(v=>D_r42inde(v)&&nice(v))&&a.every((v,i)=>a.findIndex(u=>qe(u,v))===i);
/* bent-line: the length of a straight cell to the seconds of the walk there and back each cycle */
T('42·inde.walk','42·inde','metres','seconds','the bent-line technique',
  q=>{ const v=q.v, s=pk([1].filter(()=>OK_r42inde([qm(v,Q(2)),v,qm(v,Q(4)),Q(4)])&&qf(v)<=200)); return s?{s}:null; },
  p=>'that is the length of a straight cell from its first station to its last; one worker loads each part at the first station and takes it off at the last, so walks the length and back every cycle at 1 metre a second: find that walk in seconds',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>[[x,'the walk is counted one way only'],[qm(x,Q(4)),'the round is counted there and back twice'],[Q(4),'the walk of a U with legs 2 m apart is given, as if the cell were already bent']]);
/* cell-cut: trips a day that leave their cell to the minutes a day the crossing link costs */
T('42·inde.cross','42·inde','trips a day','minutes','the cell-cut technique',
  q=>{ const m=pk([5,6,8,10,12,15,20,30].filter(m=>{ const v=qm(q.v,Q(m)); return qf(v)<=999&&OK_r42inde([v,q.v,qd(q.v,Q(m)),qa(q.v,Q(m))]); })); return m?{m}:null; },
  p=>'those are trips on the one link crossing the cut between two cells, each a part leaving its cell for a machine in the other, and each trip costs '+p.m+' minutes of cart, waiting and handling: find the minutes a day that link costs',
  (p,x)=>qm(x,Q(p.m)),
  (p,x)=>[[x,'each trip is taken to cost one minute'],[qd(x,Q(p.m)),'the trips are divided by the minutes a trip'],[qa(x,Q(p.m)),'the minutes a trip are added, not multiplied']]);
//@src
S('42·inde.s_cell','42·inde','metres','a straight cell',()=>{ const n=pk([4,5,6,7,8,9]), w=pk(WHO); return {v:Q(3*(n-1),2),story:w+' lays out a straight cell of '+n+' stations at a pitch of 1.5 m at '+AT()+': from the first station to the last is '+(3*(n-1)/2)+' metres.'}; });
S('42·inde.s_trips','42·inde','trips a day','parts leaving a cell',()=>{ const n=pk([4,6,8,10,12,16,20]), w=pk(WHO); return {v:Q(n),story:w+' counts the parts that leave one cell for the grinder in the other at '+AT()+': '+n+' trips a day.'}; });
