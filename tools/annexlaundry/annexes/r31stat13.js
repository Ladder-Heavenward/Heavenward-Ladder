/* 31·stat13 How Do You Sort Cases When One Kind Is Rare? (statistics, rung 31). Techniques: rebalance, between-neighbours,
   read-and-rank, leftover-sample. Numbers only from the page: 200 cracked of 20 000, a tenth of the sound kept, odds among kept
   multiplied by the keep ratio 10; pitch 410 and 430 Hz, darkness 3.0 and 2.0, u = 0.25, new case (415, 2.75); 9 yes in 1500 drawn
   from 92 000 unread, 552 missed, catch share 1700/(1700 + 552). Other ratios, counts and pitches are made-up cases.
   Odds stand in for log-odds: subtracting ln(a/b) from the log-odds is dividing the odds by a/b, and keeps the answers exact.
   No link: the read-and-rank technique orders documents by a refitted rule; its batch yields are read off, not worked out. */
//@nl
const W3_r31stat13=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rebalance: the odds a fit on rebalanced cases gives, divided by the keep ratio, are the true odds */
nl('31·stat13.odds',{cite:'the rebalance technique',mk:()=>pick([{a:1,b:Q(1,10),k:10},{a:1,b:Q(1,5),k:5},{a:1,b:Q(1,4),k:4},{a:1,b:Q(1,2),k:2},{a:1,b:Q(1,3),k:3}]),
  say:(p,x,nm)=>'a logistic fit trained on every rare case and a random '+qs(p.b)+' of the common ones gives a new case odds of '+nm+' of being the rare kind; give the true odds, the keep ratio of '+p.k+' taken back out',
  f:(x,p)=>qpos(x)?qd(x,Q(p.k)):null,
  w:(x,p)=>W3_r31stat13(qd(x,Q(p.k)),[['the odds are multiplied by the keep ratio, not divided',qm(x,Q(p.k))],['the rebalanced odds are taken as true',x],['the keep ratio is taken off the odds, as it would be off the log-odds',qsub(x,Q(p.k))],['the odds are divided by one more than the ratio',qd(x,Q(p.k+1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* rebalance: a chance from odds, o/(1 + o), the step after the odds are put back */
nl('31·stat13.chance',{cite:'the rebalance technique',mk:()=>({}),
  say:(p,x,nm)=>'once the keep ratio is taken back out, a tile’s true odds of being cracked are '+nm+'; give its true chance of being cracked',
  f:x=>qpos(x)?qd(x,qa(Q(1),x)):null,
  w:x=>W3_r31stat13(qd(x,qa(Q(1),x)),[['the odds are taken as the chance',qlt(x,Q(1))?x:null],['the chance of sound is given',qd(Q(1),qa(Q(1),x))],['the odds are put over one less, not one more',qlt(x,Q(1))?qd(x,qsub(Q(1),x)):null],['the odds are put over 2',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+qs(x)+') = '+r});
/* leftover-sample: missed = sample's share of yes times the unread pile */
nl('31·stat13.missed',{cite:'the leftover-sample technique',mk:()=>pick([{n:1000,N:50000},{n:1500,N:90000},{n:500,N:40000},{n:2000,N:92000},{n:1200,N:60000}]),
  say:(p,x,nm)=>'after a review stops, '+p.n.toLocaleString('en-US')+' documents are drawn at random from the '+p.N.toLocaleString('en-US')+' left unread, and the rare kind counts '+nm+' among them; give how many of the rare kind the review missed',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<=40?Q(k*p.N,p.n):null; },
  w:(x,p)=>{ const k=wh(x); return k?W3_r31stat13(Q(k*p.N,p.n),[['the sample’s count is taken as the missed count',Q(k)],['the share is put over the whole pile, not the sample',Q(k*p.n,p.N)],['the sample is left out of the pile it came from',Q(k*(p.N-p.n),p.n)],['the sample’s share is given, not times the pile',Q(k,p.n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' × '+p.N+' = '+r});
/* leftover-sample: the catch share, found over found plus missed */
nl('31·stat13.catch',{cite:'the leftover-sample technique',mk:()=>({F:pick([100,200,300,400,600,800,900,1200])}),
  say:(p,x,nm)=>'a review found '+p.F+' of the rare kind, and a random sample of what it left unread puts the count missed at '+nm+'; give its catch share, found over found plus missed',
  f:(x,p)=>qpos(x)?qd(Q(p.F),qa(Q(p.F),x)):null,
  w:(x,p)=>W3_r31stat13(qd(Q(p.F),qa(Q(p.F),x)),[['the missed share is given',qd(x,qa(Q(p.F),x))],['found is put over missed',qd(Q(p.F),x)],['the missed are taken off found below',qlt(x,Q(p.F))?qd(Q(p.F),qsub(Q(p.F),x)):null],['the found are taken as all there is',Q(1)]]),
  ln:(x,p,r)=>p.F+' ÷ ('+p.F+' + '+qs(x)+') = '+r});
sd('31·stat13.counts','31·stat13','odds, counts in samples and counts missed',()=>pick([pick([Q(1,2),1,2,3,4,5,10,20]),pick([3,6,9,12,15]),pick([100,200,300,400,600])]));
//@st
const OK_r31stat13=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const f=v.p/v.q; if(!isFinite(f)||f<1||f>999.9) return false; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const EQ_r31stat13=(a,b)=>a.p*b.q===b.p*a.q;
const V3_r31stat13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r31stat13(v)||EQ_r31stat13(v,r)||o.some(z=>EQ_r31stat13(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* between-neighbours: a rare case's tap pitch to a new rare case's, a fraction u along to a near rare neighbour d hertz away */
const W_r31stat13_n=(p,x)=>{ const d=Q(p.d), r=qa(x,qm(p.u,d)); return V3_r31stat13(r,[[qa(x,d),'the new case is put at the neighbour itself, the whole way along'],[qa(x,qm(qa(Q(1),qn(p.u)),d)),'the fraction is measured from the neighbour’s end'],[qm(p.u,qa(x,d)),'the fraction is taken of the neighbour’s pitch, not of the gap'],[qa(x,qm(p.u,qm(d,Q(2)))),'the gap is doubled']]); };
T('31·stat13.between','31·stat13','hertz','hertz','the between-neighbours technique',
  (q,c)=>{ if(qf(q.v)<100||qf(q.v)>900) return null; const o=pk([20,40,60,-20,-40].flatMap(d=>[Q(1,4),Q(1,2),Q(3,4),Q(1,5)].map(u=>({d,u}))).filter(o=>{ const r=qa(q.v,qm(o.u,Q(o.d))); return nice(r)&&OK_r31stat13(r)&&W_r31stat13_n(o,q.v).length===3; })); return o?Object.assign({},o):null; },
  p=>'that is the pitch of the ring of a cracked tile when tapped; its nearest cracked neighbour rings '+Math.abs(p.d)+' hertz '+(p.d>0?'higher':'lower')+', and a new cracked case is put '+qs(p.u)+' of the way along the segment from the first tile to the neighbour: find the new case’s pitch in hertz',
  (p,x)=>qa(x,qm(p.u,Q(p.d))),W_r31stat13_n,{par:1});
//@src
S('31·stat13.s_tap','31·stat13','hertz','a tapped tile',()=>{ const n=pk([400,410,420,430,440,480,500]), w=pk(WHO); return {v:Q(n),story:w+' taps a cracked tile on the line at '+AT()+': it rings at '+n+' hertz.'}; });
