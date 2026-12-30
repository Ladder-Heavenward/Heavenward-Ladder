/* 31·nav2 How Do You Find Where You Are by Matching a Picture? (navigation, rung 31). Techniques: two-direction, best-turn, shape-key,
   three-peg, nearest-pair, strip-fit, frozen-field. Numbers only from the page: in the plane tan θ = Σ(r × b) ÷ Σ(r · b) (0.284 over 2.983);
   picture sides 250, 200, 120 cells, key 0.80 and 0.48, catalogue side 62.5 minutes, 4 cells a minute; pegs: a² + b² − 2ab·0.6 = 100;
   chart depths every 50 m, the strip began at shift 2, 100 m along; the best offset is the average miss; ties 6 m at 0.78, 9 m at 0.99,
   10 m at 1.07, 19 m at 1.78 million years, 15 m read as 1.07 + 5/9 × 0.71. Other spacings, sides and ties are made-up cases.
   No link: the two-direction technique builds arrows, not an amount; the nearest-pair technique repeats the best-turn fit and the
   centre-onto-centre slide (an average, linked as the strip's offset) until the pairs hold, so it adds no new step on a number. */
//@nl
const W3_r31nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* best-turn: in the plane, tan θ is the sum of the cross parts over the sum of the dot parts */
nl('31·nav2.tan',{cite:'the best-turn technique',mk:()=>({d:pick([2,3,4,5,6,8,10,12])}),
  say:(p,x,nm)=>'matched directions in the plane, catalogue against reading, have dot parts that add to '+p.d+' and upright cross parts that add to '+nm+', all weights equal; give tan θ of the best turn',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.d))?qd(x,Q(p.d)):null,
  w:(x,p)=>W3_r31nav2(qd(x,Q(p.d)),[['the sums are put the wrong way up',qd(Q(p.d),x)],['the two sums are multiplied',qm(x,Q(p.d))],['the cross sum is taken over the dot and cross sums together',qd(x,qa(x,Q(p.d)))],['the cross sum alone is taken as tan θ',x]]),
  ln:(x,p,r)=>'tan θ = Σ(r × b) ÷ Σ(r · b) = '+qs(x)+' ÷ '+p.d+' = '+r});
/* shape-key: the key's first number, middle side over longest, is kept by any slide, turn and stretch, so it gives a copy's middle side */
nl('31·nav2.key',{cite:'the shape-key technique',mk:()=>({k:pick([Q(4,5),Q(3,5),Q(1,2),Q(3,4),Q(2,3),Q(5,6)])}),
  say:(p,x,nm)=>'a catalogue star triangle has the key’s first number, middle side over longest, '+qs(p.k)+', and a slid, turned and scaled copy of it in a picture has its longest side '+nm+' cells; give the copy’s middle side in cells',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W3_r31nav2(qm(x,p.k),[['the longest side is divided by the key’s number',qd(x,p.k)],['the share left over, 1 less the key’s number, is used',qm(x,qsub(Q(1),p.k))],['the scale is taken to change the key, so the catalogue’s middle side is kept as the longest',x],['the key’s number itself is given',p.k]]),
  ln:(x,p,r)=>'middle = longest × key = '+qs(x)+' × '+qs(p.k)+' = '+r});
/* shape-key: the scale, picture cells a minute of sky, from matched longest sides */
nl('31·nav2.scale',{cite:'the shape-key technique',mk:()=>({c:pick([20,25,30,40,50,60])}),
  say:(p,x,nm)=>'a picture triangle’s longest side is '+nm+' cells, and the catalogue triangle with the same key has its longest side '+p.c+' minutes of arc; give the picture’s scale in cells a minute',
  f:(x,p)=>qpos(x)?qd(x,Q(p.c)):null,
  w:(x,p)=>W3_r31nav2(qd(x,Q(p.c)),[['the minutes are put over the cells, which gives minutes a cell',qd(Q(p.c),x)],['the cells are multiplied by the minutes',qm(x,Q(p.c))],['the minutes are taken off the cells',qsub(x,Q(p.c))]]),
  ln:(x,p,r)=>'scale = '+qs(x)+' cells ÷ '+p.c+' minutes = '+r});
/* three-peg: the triangle rule for the squared distance between two pegs seen from the camera */
nl('31·nav2.peg',{cite:'the three-peg technique',mk:()=>pick([{b:5,c:Q(3,5)},{b:10,c:Q(3,5)},{b:5,c:Q(4,5)},{b:6,c:Q(1,2)},{b:4,c:Q(1,2)},{b:10,c:Q(1,2)}]),
  say:(p,x,nm)=>'a camera is '+nm+' metres from one surveyed peg and '+p.b+' metres from another, and the photo gives the cosine of the angle between them as '+qs(p.c)+'; give the squared distance between the pegs, in square metres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(31))?qsub(qa(qm(x,x),Q(p.b*p.b)),qm(Q(2*p.b),qm(x,p.c))):null,
  w:(x,p)=>{ const r=qsub(qa(qm(x,x),Q(p.b*p.b)),qm(Q(2*p.b),qm(x,p.c))); return W3_r31nav2(r,[['the 2ab cos θ term is added instead of taken off',qa(qa(qm(x,x),Q(p.b*p.b)),qm(Q(2*p.b),qm(x,p.c)))],['the 2 is left off the cross term',qsub(qa(qm(x,x),Q(p.b*p.b)),qm(Q(p.b),qm(x,p.c)))],['the cross term is forgotten, as if the angle were square',qa(qm(x,x),Q(p.b*p.b))]]); },
  ln:(x,p,r)=>'AB² = '+qs(x)+'² + '+p.b+'² − 2 · '+qs(x)+' · '+p.b+' · '+qs(p.c)+' = '+r});
/* strip-fit: the best shift in chart steps to the distance along the chart where the strip began */
nl('31·nav2.shift',{cite:'the strip-fit technique',mk:()=>({s:pick([25,50,100])}),
  say:(p,x,nm)=>'a chart stores the floor’s depth every '+p.s+' m, counting shifts from 0 at the chart’s first depth, and a strip of measured depths fits best at shift '+nm+'; give how far along the chart the strip began, in metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n*p.s<=999?Q(n*p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r31nav2(Q(n*p.s),[['the shifts are counted from 1, so one step too many is taken',Q((n+1)*p.s)],['the shifts are counted from 1, so one step too few is taken',Q((n-1)*p.s)],['the spacing is halved, as if each depth sat between two grid lines',Q(n*p.s/2)]]); },
  ln:(x,p,r)=>'start = shift × spacing = '+qs(x)+' × '+p.s+' = '+r});
/* strip-fit: the best unknown offset of the depth gauge is the average miss */
nl('31·nav2.offset',{cite:'the strip-fit technique',mk:()=>({n:pick([3,4,5,6,8,10])}),
  say:(p,x,nm)=>'at one shift, the '+p.n+' misses of a strip of depths from the chart add to '+nm+' metres, all the same sign; the depth gauge may be off by a fixed amount: give the best offset, in metres',
  f:(x,p)=>qpos(x)?qd(x,Q(p.n)):null,
  w:(x,p)=>W3_r31nav2(qd(x,Q(p.n)),[['the summed misses are taken as the offset',x],['the sum is divided by one less than the count, as for a spread',qd(x,Q(p.n-1))],['the sum is divided by the count squared',qd(x,Q(p.n*p.n))]]),
  ln:(x,p,r)=>'offset = average miss = '+qs(x)+' ÷ '+p.n+' = '+r});
/* frozen-field: the rate of piling between two tie points */
nl('31·nav2.rate',{cite:'the frozen-field technique',mk:()=>({t:pick([Q(1,2),Q(1,4),Q(3,4),Q(1,5),Q(2,5),Q(3,10),Q(1,10),Q(2)])}),
  say:(p,x,nm)=>'two matched flip boundaries in a cliff of mud are '+nm+' metres apart, and the dated list puts '+qs(p.t)+' million years between them; give the rate of piling there, in metres a million years',
  f:(x,p)=>qpos(x)?qd(x,p.t):null,
  w:(x,p)=>W3_r31nav2(qd(x,p.t),[['the years are put over the metres',qd(p.t,x)],['the metres are multiplied by the years',qm(x,p.t)],['the metres are taken as the rate, as if one stretch ran a million years',x]]),
  ln:(x,p,r)=>'rate = '+qs(x)+' m ÷ '+qs(p.t)+' million years = '+r});
/* frozen-field: a fossil between ties, read along the straight line from the upper tie */
nl('31·nav2.between',{cite:'the frozen-field technique',mk:()=>pick([{d:9,t:Q(3,4)},{d:9,t:Q(3,10)},{d:6,t:Q(3,4)},{d:4,t:Q(1,2)},{d:10,t:Q(1,2)},{d:12,t:Q(3,5)},{d:8,t:Q(2,5)}]),
  say:(p,x,nm)=>'a fossil lies '+nm+' metres below a tie point in a stretch of mud '+p.d+' metres thick between two ties that are '+qs(p.t)+' million years apart; give how many million years older than the upper tie it is, read along a straight line',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.d))?qm(qd(x,Q(p.d)),p.t):null,
  w:(x,p)=>{ const r=qm(qd(x,Q(p.d)),p.t); return W3_r31nav2(r,[['the share of the stretch is not taken, so the whole gap is added',p.t],['the share is turned over, stretch over depth',qm(qd(Q(p.d),x),p.t)],['the share left below the fossil is used',qm(qd(qsub(Q(p.d),x),Q(p.d)),p.t)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' × '+qs(p.t)+' = '+r});
sd('31·nav2.counts','31·nav2','shifts, sums, sides and metres of mud',()=>pick([pick([1,2,3,4,5,6]),pick([Q(1,2),Q(3,4),Q(3,2),2,3,5]),pick([100,120,150,200,240,250,300]),pick([2,3,4,5,6,8,9,12,15])]));
//@st
const SUB_r31nav2=(a,b)=>Q(a.p*b.q-b.p*a.q,a.q*b.q);
const EQ_r31nav2=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r31nav2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r31nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r31nav2(v)||EQ_r31nav2(v,r)||o.some(z=>EQ_r31nav2(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* strip-fit: the length of a track to the depths recorded along it, one at each end too */
const W_r31nav2_n=(p,x)=>V3_r31nav2(qa(qd(x,Q(p.s)),Q(1)),[[qd(x,Q(p.s)),'the gaps are counted, not the readings at their ends'],[SUB_r31nav2(qd(x,Q(p.s)),Q(1)),'the readings at both ends are left out'],[qa(qd(x,Q(2*p.s)),Q(1)),'the spacing is doubled']]);
T('31·nav2.reads','31·nav2','metres','readings','the strip-fit technique',
  (q,c)=>{ const s=pk([25,50,100].filter(s=>{ const g=qd(q.v,Q(s)); return g.q===1&&g.p>=2&&g.p<=60&&W_r31nav2_n({s},q.v).length===3; })); return s?{s}:null; },
  p=>'that is the length of a straight track along which an underwater robot records the sea floor’s depth every '+p.s+' m, starting and ending with a reading, to make a strip to slide over the chart: find how many readings the strip holds',
  (p,x)=>qa(qd(x,Q(p.s)),Q(1)),W_r31nav2_n);
/* strip-fit: a strip of readings back to the length of track it covers */
const W_r31nav2_m=(p,x)=>V3_r31nav2(qm(SUB_r31nav2(x,Q(1)),Q(p.s)),[[qm(x,Q(p.s)),'the readings are counted as gaps'],[qm(qa(x,Q(1)),Q(p.s)),'a gap is added at each end'],[qm(SUB_r31nav2(x,Q(2)),Q(p.s)),'the readings at both ends are left out as well as the gap count']]);
T('31·nav2.track','31·nav2','readings','metres','the strip-fit technique',
  (q,c)=>{ const n=q.v.q===1?q.v.p:0; if(n<3||n>40) return null; const s=pk([25,50,100].filter(s=>W_r31nav2_m({s},q.v).length===3)); return s?{s}:null; },
  p=>'that is how many depths an underwater robot records in a strip, one every '+p.s+' m along a straight track, the first at its start and the last at its end: find the length of the track in metres',
  (p,x)=>qm(SUB_r31nav2(x,Q(1)),Q(p.s)),W_r31nav2_m);
//@src
S('31·nav2.s_track','31·nav2','metres','a survey robot’s track',()=>{ const n=pk([150,200,300,400,500,600,800]), w=pk(WHO); return {v:Q(n),story:w+' plans a straight survey track for an underwater robot off '+AT()+': '+n+' metres long.'}; });
