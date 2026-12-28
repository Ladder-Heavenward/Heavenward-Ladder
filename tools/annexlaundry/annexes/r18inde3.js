/* 18·inde3 Which Way Should a Picker Walk Through the Aisles? (industrial engineering, rung 18). Techniques: snake, largest-gap,
   pick-rate, order-grouping, shelf-to-picker, light-directed. Numbers only from the page: aisles 20 m long, 3 m apart; snake walks
   every aisle holding a line whole and comes back along the front (20 + 3 + 20 + 3 + 20 + 6 + 20 + 12 = 104); in-and-out walks twice
   the farthest depths and twice the front run (2(4 + 17 + 15 + 3) + 2 × 12 = 102); largest gap: a middle aisle costs twice its length
   less its largest gap (2(6 + 5) = 22); a walk sets out in 60 s, walks, and spends 10 s finding and 8 s taking a line (214 s for
   3 lines, 50.5 lines an hour); pick rate = lines × 3600 ÷ seconds; a lamp cuts finding from 10 s to 3 s a line (193 s);
   shelf-to-picker: units kept in turn = (fetch + picking) ÷ picking ((40 + 20)/20 = 3). Aisle counts, lengths and times other than
   the page's are cases.
   No link: the order-grouping technique, whose batch, zone and wave trade-offs are judged, not worked: its pick rate is the pick-rate link. */
//@nl
const W_r18inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pick-rate: lines an hour from the lines of a walk and its seconds */
nl('18·inde3.rate',{cite:'the pick-rate technique',mk:()=>({k:pick([2,3,4,6,12])}),
  say:(p,x,nm)=>'a picking walk of '+p.k+' lines takes '+nm+' seconds from setting out to the last line ticked; give the pick rate, in lines an hour',
  f:(x,p)=>{ const n=wh(x); return n&&n>=20&&n<=3600?Q(3600*p.k,n):null; },
  w:(x,p)=>W_r18inde3(Q(3600*p.k,x.p),[['the hour is taken as 60 seconds',Q(60*p.k,x.p)],['the lines of the walk are left out',Q(3600,x.p)],['the seconds are put over the lines',Q(x.p,p.k)],['the hour is taken as 1,000 seconds',Q(1000*p.k,x.p)]]),
  ln:(x,p,r)=>p.k+' ÷ '+qs(x)+' × 3600 = '+r});
/* snake: k whole aisles of length L (k even) and the front run out to the farthest aisle and back */
nl('18·inde3.snake',{cite:'the snake technique',mk:()=>({k:pick([2,4]),X:pick([6,9,12])}),
  say:(p,x,nm)=>'a picker snakes through the '+p.k+' aisles that hold lines, each '+nm+' m long, walking each whole aisle, up one and down the next; the farthest of them is '+p.X+' m along the front from the bench’s aisle: give the whole walk from the bench and back, in metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=5&&n<=100?Q(p.k*n+2*p.X):null; },
  w:(x,p)=>W_r18inde3(Q(p.k*x.p+2*p.X),[['the walk back along the front is forgotten',Q(p.k*x.p+p.X)],['only the aisles are counted',Q(p.k*x.p)],['each aisle is walked up and back',Q(2*p.k*x.p+2*p.X)]]),
  ln:(x,p,r)=>p.k+' × '+qs(x)+' + 2 × '+p.X+' = '+r});
/* snake: in and out of each aisle to its farthest line, and along the front out and back */
nl('18·inde3.inout',{cite:'the snake technique',mk:()=>({X:pick([6,9,12])}),
  say:(p,x,nm)=>'the farthest lines in the aisles that hold lines lie at depths adding to '+nm+' m; the picker goes into each such aisle only as far as its farthest line and back out, along the front to the farthest such aisle, '+p.X+' m away: give the whole walk from the bench and back, in metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=300?Q(2*n+2*p.X):null; },
  w:(x,p)=>W_r18inde3(Q(2*x.p+2*p.X),[['the walk back out of each aisle is forgotten',Q(x.p+2*p.X)],['the walk back along the front is forgotten',Q(2*x.p+p.X)],['the front is left out',Q(2*x.p)]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' + 2 × '+p.X+' = '+r});
/* largest-gap: a middle aisle of length L with largest gap g costs 2(L − g) */
nl('18·inde3.gap',{cite:'the largest-gap technique',mk:()=>({g:pick([5,6,9,11,17])}),
  say:(p,x,nm)=>'a middle aisle '+nm+' m long holds lines whose largest empty stretch is '+p.g+' m; the picker enters it from the front and from the back, each time only up to that gap and back: give the walk in that aisle, in metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.g&&n<=200?Q(2*(n-p.g)):null; },
  w:(x,p)=>W_r18inde3(Q(2*(x.p-p.g)),[['the way back out is forgotten',Q(x.p-p.g)],['the gap is taken off only once from twice the aisle',Q(2*x.p-p.g)],['the gap itself is walked twice',Q(2*p.g)],['the whole aisle is walked through',x]]),
  ln:(x,p,r)=>'2 × ('+qs(x)+' − '+p.g+') = '+r});
/* shelf-to-picker: the units kept working in turn, (fetch + picking) ÷ picking */
nl('18·inde3.units',{cite:'the shelf-to-picker technique',mk:()=>({t:pick([10,15,20,30])}),
  say:(p,x,nm)=>'a lift module takes '+nm+' seconds to put a tray away and bring the next, and the picker takes '+p.t+' seconds at each tray; give how many modules working in turn keep the picker from waiting',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.t&&n%p.t===0&&n<=60*p.t?Q((n+p.t)/p.t):null; },
  w:(x,p)=>W_r18inde3(Q((x.p+p.t)/p.t),[['the picking time is not added to the fetch',Q(x.p/p.t)],['one module is taken to be enough',Q(1)],['the picking time is put over the fetch',Q(x.p+p.t,x.p)],['the fetch time is doubled',Q((2*x.p+p.t)/p.t)]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.t+') ÷ '+p.t+' = '+r});
sd('18·inde3.counts','18·inde3','aisle lengths, depths and seconds',()=>pick([pick([20,24,30,40]),pick([39,40,50,60]),pick([214,180,240,360,492]),pick([40,60,90,120])]));
//@st
const OK_r18inde3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r18inde3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18inde3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r18inde3=(a,b)=>qa(a,qn(b));
/* pick-rate: a walk's walking seconds to its whole time, setting out 60 s and 10 s finding plus 8 s taking each line */
T('18·inde3.walk','18·inde3','seconds','seconds','the pick-rate technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<10||qf(q.v)>900) return null; const n=pk([2,3,4,5,6].filter(n=>OK_r18inde3(qa(q.v,Q(60+18*n)),'seconds'))); return n?{n}:null; },
  p=>'that is the walking time of one picking walk of '+p.n+' lines; setting out with a cart and a list takes 60 s, and each line takes about 10 s to find the slot and 8 s to take the items: find the walk’s whole time, in seconds',
  (p,x)=>qa(x,Q(60+18*p.n)),
  (p,x)=>V_r18inde3(qa(x,Q(60+18*p.n)),'seconds',[[qa(x,Q(18*p.n)),'setting out is left out'],[qa(x,Q(60+8*p.n)),'the finding is left out'],[qa(x,Q(78)),'the lines are counted as one'],[qa(x,Q(60+10*p.n)),'the taking is left out']]),{par:1});
/* light-directed: a walk's whole time by list to its time with a lamp at each slot, finding 10 s to 3 s a line */
T('18·inde3.light','18·inde3','seconds','seconds','the light-directed technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>1800) return null; const n=pk([2,3,4,5,6,12].filter(n=>qf(q.v)>=7*n+60&&OK_r18inde3(sub_r18inde3(q.v,Q(7*n)),'seconds'))); return n?{n}:null; },
  p=>'that is the whole time of a picking walk of '+p.n+' lines read from a list, each line taking about 10 s to find; a lamp at each slot, lit by the order and showing the count, cuts the finding to about 3 s a line: find the walk’s new time, in seconds',
  (p,x)=>sub_r18inde3(x,Q(7*p.n)),
  (p,x)=>V_r18inde3(sub_r18inde3(x,Q(7*p.n)),'seconds',[[sub_r18inde3(x,Q(10*p.n)),'the finding is taken away whole'],[sub_r18inde3(x,Q(7)),'the saving is counted for one line only'],[sub_r18inde3(x,Q(3*p.n)),'the new finding time is taken off'],[qa(x,Q(3*p.n)),'the new finding time is added']]),{par:1});
//@src
S('18·inde3.s_walk','18·inde3','seconds','walking on one picking walk',()=>{ const n=pk([60,80,100,120,160,200]), w=pk(WHO); return {v:Q(n),story:w+' times one picking walk at '+AT()+': '+n+' seconds of it are spent walking.'}; });
