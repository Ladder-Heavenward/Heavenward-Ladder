/* 5·eng2 How Does a Machine Trade Force for Distance? (engineering, rung 5). Techniques: lever, slope, count, stroke.
   Numbers only from the page: a counting scale with arms of 5 cm and 50 cm, 12 samples for 120 in the heap; a wedge 200 mm long and
   25 mm thick, 8, 500 N to at most 4,000 N; a screw jack whose handle travels 600 mm a turn for a 3 mm rise, 200, 100 N to at most
   20,000 N; four strands, 4 m of rope for 1 m of lift, 250 N to 1,000 N; gears of 12 and 48 teeth, 4, two pairs 16; a toggle's knee
   moving 10 mm for 5 mm of platen early, 2, and for 1 mm near closing, 10. Other arms, strands and teeth are stated cases.
   Every technique linked. */
//@nl
const ok_r05eng2=r=>r&&r.p>0&&r.p<=999&&r.q<=12?r:null;
const W_r05eng2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!ok_r05eng2(q)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* lever: samples on the long arm of a counting scale to the count in the heap on the short arm */
nl('5·eng2.heap',{cite:'the lever technique',mk:()=>pick([{a:5,b:50},{a:4,b:40},{a:5,b:25},{a:2,b:20},{a:3,b:30}]),
  say:(p,x,nm)=>'a counting scale hangs the heap '+p.a+' cm from its pivot and the sample pan '+p.b+' cm out on the other side, and the bar floats level with '+nm+' sample washers; give how many washers are in the heap',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?ok_r05eng2(Q(n*p.b/p.a)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05eng2(Q(n*p.b/p.a),[['the arms are put the wrong way up',Q(n*p.a,p.b)],['the arms’ ratio is added to the samples, not multiplied',n+p.b/p.a],['the long arm alone is multiplied in',n*p.b],['the samples are taken as the heap',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.b+'/'+p.a+' = '+r});
/* count: driven teeth over driving teeth gives a gear pair's ratio */
nl('5·eng2.gear',{cite:'the count technique',mk:()=>({d:pick([10,12,15,20])}),
  say:(p,x,nm)=>'a small gear of '+p.d+' teeth drives a wheel of '+nm+' teeth, the teeth passing the meeting point one for one; give how many turns the small gear makes for each turn of the wheel',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d?ok_r05eng2(Q(n,p.d)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05eng2(Q(n,p.d),[['the driving teeth are put over the driven',Q(p.d,n)],['the teeth are taken away, not divided',n-p.d],['the teeth of the wheel are taken as the turns',n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' = '+r});
/* count: stages in a row multiply their ratios */
nl('5·eng2.stages',{cite:'the count technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a gear pair of ratio '+nm+' is followed in a row by a second pair of ratio '+p.k+'; give the ratio of the two together',
  f:(x,p)=>qpos(x)&&x.q<=12?ok_r05eng2(qm(x,Q(p.k))):null,
  w:(x,p)=>W_r05eng2(qm(x,Q(p.k)),[['the ratios are added, not multiplied',qa(x,Q(p.k))],['the second pair is left out',x],['the second ratio is taken to divide',qd(x,Q(p.k))],['the first pair is left out',p.k]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* stroke: the knee's small move over the platen's at one point of a toggle's stroke */
nl('5·eng2.toggle',{cite:'the stroke technique',mk:()=>({k:pick([10,12,20])}),
  say:(p,x,nm)=>'at one point of a press’s stroke the knee of its toggle moves '+p.k+' mm while the platen moves '+nm+' mm; give the path ratio there, the input’s move over the output’s',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.k))?ok_r05eng2(qd(Q(p.k),x)):null,
  w:(x,p)=>W_r05eng2(qd(Q(p.k),x),[['the output’s move is put over the input’s',qd(x,Q(p.k))],['the moves are taken away, not divided',qsub(Q(p.k),x)],['the moves are multiplied',qm(Q(p.k),x)]]),
  ln:(x,p,r)=>p.k+' ÷ '+qs(x)+' = '+r});
sd('5·eng2.counts','5·eng2','samples, teeth, ratios and platen moves',()=>pick([1,2,4,5,12,36,48,60]));
//@st
const V_r05eng2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* lever: newtons on the long arm to newtons on the load, long arm over short */
T('5·eng2.lever','5·eng2','newtons','newtons','the lever technique',
  q=>{ const c=pk([[50,5],[60,10],[40,8],[30,5],[90,15]].filter(([a,b])=>nice(qm(q.v,Q(a,b)))&&qf(q.v)*a/b<=99999)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the push on a lever '+p.a+' cm from its pivot, and the load sits '+p.b+' cm out on the other side; push times arm is the same on both sides: find the push on the load, in newtons',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r05eng2(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the arms are put the wrong way up'],[x,'the lever is taken to pass the push unchanged'],[qa(x,Q(p.a,p.b)),'the arms’ ratio is added, not multiplied']]));
/* slope: newtons pushed in to the most newtons out, slope length over rise */
T('5·eng2.slope','5·eng2','newtons','newtons','the slope technique',
  q=>{ const c=pk([['a wedge 200 mm long and 25 mm thick at its back',8],['a screw jack whose handle end travels 600 mm round while the screw rises 3 mm',200],['a ramp 3 m long that rises 1 m',3],['a screw whose handle end travels 300 mm round while it rises 2 mm',150]].filter(c=>nice(qm(q.v,Q(c[1])))&&qf(q.v)*c[1]<=99999)); return c?{s:c[0],k:c[1]}:null; },
  p=>'that is the push into '+p.s+'; leaving rubbing aside, the push out is at most the push in times the slope’s length over its rise: find that most, in newtons',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05eng2(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the push is divided by the ratio, as if the slope cost push'],[x,'the slope is taken to pass the push unchanged'],[qa(x,Q(p.k)),'the ratio is added to the push']]));
/* count: metres of lift of a tackle's hook to metres of rope through the hands, by the strands */
T('5·eng2.rope','5·eng2','metres','metres','the count technique',
  q=>{ if(qf(q.v)>200) return null; const n=pk([2,3,4,5,6].filter(n=>nice(qm(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is how far the hook of a block and tackle must rise, and '+p.n+' lengths of rope hold its moving block, each shortening by the lift: find how much rope passes through the hands, in metres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r05eng2(qm(x,Q(p.n)),[[qd(x,Q(p.n)),'the lift is shared among the strands'],[x,'the rope is taken to move as far as the hook'],[qm(x,Q(p.n+1)),'the rope running to the hand is counted as a strand']]));
//@src
S('5·eng2.s_push','5·eng2','newtons','a push on a handle',()=>{ const n=pk([100,200,250,400,500]), w=pk(WHO); return {v:Q(n),story:w+' pushes steadily on a handle at '+AT()+': '+n+' newtons.'}; });
S('5·eng2.s_lift','5·eng2','metres','a lift with a tackle',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' must lift an engine clear of its frame with a block and tackle at '+AT()+': '+n+' metre'+(n===1?'':'s')+'.'}; });
