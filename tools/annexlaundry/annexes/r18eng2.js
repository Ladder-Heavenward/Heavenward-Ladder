/* 18·eng2 Can Layout Be Worked Out by Numbers? (engineering, rung 18). Techniques: reach-and-choose, step-chain, body-range, lift,
   hold, keyboard, triangle, page, seat-rise, crowd. Numbers only from the page: reach time 0.1 + 0.15 × log₂(2D/W) s; choosing grows
   with log₂(n + 1) (15 items, 4 steps); keystroke steps 1.35, 1.1, 0.2, 0.4, 0.2 a letter, 0.2 return; the p mark is rank p/100 of the
   count, rounded up (20 heights: 5 mark rank 1, 95 mark rank 19); lift ceiling 23 kg times factors, reach factor 25/H (25/40 = 0.625),
   lift ratio = load over ceiling; holds: all 6 s, a half 1 min, three tenths 2.5 min, a fifth 6.5 min; speed = strokes ÷ 5 ÷ minutes,
   less errors a minute (1,500 in 5 min with 10 errors gives 58); work-triangle legs by 18a2 (2.4, 1.8, 3.0 m, a 3-4-5 triangle);
   page canon: margins one ninth inside, two ninths outside, block two thirds of the page; seat rise e' = (e + 0.12 m) × d'/d, worked in cm;
   blocks of fourteen seats 0.5 m wide with aisles 1.2 m; crowding = people per m²; flow = crowding × 1.2 × (1 − crowding/4);
   time to empty = people ÷ (exit width × 1.2). Button widths, lift ceilings, row distances, hall areas and exit widths are cases. */
//@nl
const W_r18eng2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r18eng2=n=>{ let k=0, m=1; while(m<n) { m*=2; k++; } return m===n?k:null; };
/* reach-and-choose: choosing among n equally likely items costs log₂(n + 1) steps */
nl('18·eng2.choose',{cite:'the reach-and-choose technique',mk:()=>({}),
  say:(p,x,nm)=>'a screen list holds '+nm+' items, each as likely to be wanted as the others; give the steps the choice costs, the log to base two of one more than the count',
  f:x=>{ const n=wh(x); if(!n||n<1||n>999) return null; const k=L2_r18eng2(n+1); return k?Q(k):null; },
  w:x=>{ const n=wh(x); return W_r18eng2(Q(L2_r18eng2(n+1)),[['the items are counted, not the log taken',Q(n)],['one is added but no log taken',Q(n+1)],['the count plus one is halved as if that were the log',Q(n+1,2)],['the log is taken of the count alone and rounded down',Q(L2_r18eng2(n+1)-1)]]); },
  ln:(x,p,r)=>'log₂('+qs(x)+' + 1) = '+r});
/* body-range: the rank of the p mark in a sorted list of n, p/100 of the count rounded up */
nl('18·eng2.mark',{cite:'the body-range technique',mk:()=>pick([{p:5,u:'a shelf’s reach, for the small end'},{p:95,u:'a doorway’s clearance, for the large end'}]),
  say:(p,x,nm)=>'a list of '+nm+' measured heights is sorted, shortest first, to size '+p.u+'; give the rank of the '+(p.p===5?'five':'ninety-five')+' mark, '+p.p+' hundredths of the count rounded up',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=999?Q(Math.ceil(p.p*n/100)):null; },
  w:(x,p)=>{ const n=x.p, r=Math.ceil(p.p*n/100); return W_r18eng2(Q(r),[['the mark for the other end of the people is taken',Q(Math.ceil((100-p.p)*n/100))],['the percent is read as the rank',Q(p.p)],['the middle of the list is taken, as if for the average body',Q(Math.ceil(n/2))],['the rank is rounded down and one taken off',r>1?Q(r-1):null]]); },
  ln:(x,p,r)=>p.p+'/100 × '+qs(x)+', rounded up = '+r});
/* lift: the lift ratio, a load over the lift's ceiling */
nl('18·eng2.ratio',{cite:'the lift technique',mk:()=>({c:pick([6,8,10,12])}),
  say:(p,x,nm)=>'a box of '+nm+' kg is lifted all day, and the factors for reach, start height, distance raised, twist, how often and grip bring the lift’s ceiling to '+p.c+' kg; give the lift ratio, the load over the ceiling',
  f:(x,p)=>qpos(x)&&qlt(x,Q(60))?qd(x,Q(p.c)):null,
  w:(x,p)=>W_r18eng2(qd(x,Q(p.c)),[['the ceiling is put over the load',qd(Q(p.c),x)],['the ceiling is taken off the load',qlt(Q(p.c),x)?qsub(x,Q(p.c)):null],['the best-case 23 kg is used and the factors forgotten',qd(x,Q(23))],['the load is multiplied by the ceiling',qm(x,Q(p.c))]]),
  ln:(x,p,r)=>'ratio = '+qs(x)+' ÷ '+p.c+' = '+r});
/* hold: endurance read from the falling curve, share of full strength to seconds */
nl('18·eng2.hold',{cite:'the hold technique',mk:()=>({}),
  say:(p,x,nm)=>'a hold pushes with '+nm+' of full strength; the measured curve gives about 6 s for all of it, 1 minute for a half, 2.5 minutes for three tenths and 6.5 minutes for a fifth: give its endurance, in seconds',
  f:x=>{ const T=[[Q(1),6],[Q(1,2),60],[Q(3,10),150],[Q(1,5),390]].find(a=>qe(a[0],x)); return T?Q(T[1]):null; },
  w:x=>{ const T=[[Q(1),6],[Q(1,2),60],[Q(3,10),150],[Q(1,5),390]], i=T.findIndex(a=>qe(a[0],x)); if(i<0) return []; const r=Q(T[i][1]);
    return W_r18eng2(r,[['the row below is read',i<3?Q(T[i+1][1]):null],['the row above is read',i>0?Q(T[i-1][1]):null],['the minutes are read as seconds',i===0?null:Q(T[i][1],60)],['the time is taken to fall in step with the share, from 6 s at all of it',i===0?null:qd(Q(6),x)]]); },
  ln:(x,p,r)=>'off the curve at '+qs(x)+' of full strength: '+r+' s'});
/* keyboard: speed in words a minute, strokes over five over minutes, less errors a minute */
nl('18·eng2.wpm',{cite:'the keyboard technique',mk:()=>({t:pick([1,2,5]),e:pick([2,5,10])}),
  say:(p,x,nm)=>'a typist makes '+nm+' strokes in '+p.t+' '+(p.t===1?'minute':'minutes')+' and leaves '+p.e+' errors in; a word is five strokes: give the speed in words a minute, less the errors a minute',
  f:(x,p)=>{ const n=wh(x); if(!n||n<10||n>9999) return null; const r=qsub(Q(n,5*p.t),Q(p.e,p.t)); return qpos(r)?r:null; },
  w:(x,p)=>W_r18eng2(qsub(Q(x.p,5*p.t),Q(p.e,p.t)),[['the errors are not taken off',Q(x.p,5*p.t)],['the errors are taken off whole, not a minute',qsub(Q(x.p,5*p.t),Q(p.e))],['the strokes are not cut into words of five',qsub(Q(x.p,p.t),Q(p.e,p.t))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 5 ÷ '+p.t+' − '+p.e+' ÷ '+p.t+' = '+r});
/* seat-rise: blocks of fourteen seats with an aisle at both ends of each, seats 0.5 m and aisles 1.2 m */
nl('18·eng2.blocks',{cite:'the seat-rise technique',mk:()=>({}),
  say:(p,x,nm)=>'a hall’s rows are cut into '+nm+' '+(wh(x)===1?'block':'blocks')+' of fourteen seats, no seat more than seven from an aisle, with an aisle at both ends of every block; seats are 0.5 m wide and aisles 1.2 m: give the width of a row, in metres',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=20?qa(Q(6*(n+1),5),Q(7*n)):null; },
  w:x=>{ const n=x.p; return W_r18eng2(qa(Q(6*(n+1),5),Q(7*n)),[['one aisle too few is counted',qa(Q(6*n,5),Q(7*n))],['the aisles are left out',Q(7*n)],['only one aisle is counted',qa(Q(6,5),Q(7*n))]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) × 1.2 + 14 × '+qs(x)+' × 0.5 = '+r});
/* crowd: crowding, people per square metre */
const AR_r18eng2=x=>{ const n=wh(x); if(!n||n<10||n>20000) return null; return [500,400,250,200,100,50,40,20].find(A=>{ const g=(a,b)=>b?g(b,a%b):a; return A/g(n,A)<=12&&n<=5*A&&n*4>=A; })||null; };
nl('18·eng2.crowding',{cite:'the crowd technique',mk:()=>({}),
  say:(p,x,nm)=>'a standing concert sells '+nm+' tickets for a hall with '+(AR_r18eng2(x)||100)+' m² of floor; give the crowding, in people a square metre',
  f:x=>{ const A=AR_r18eng2(x); return A?Q(x.p,A):null; },
  w:x=>{ const A=AR_r18eng2(x)||100; return W_r18eng2(Q(x.p,A),[['the floor is put over the people',Q(A,x.p)],['the floor is halved, as if half were stage',Q(2*x.p,A)],['the floor is doubled',Q(x.p,2*A)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+(AR_r18eng2(x)||100)+' = '+r});
/* crowd: flow through a metre of doorway, crowding × speed, the speed falling in a line from 1.2 m/s to nothing at 4 */
nl('18·eng2.flow',{cite:'the crowd technique',mk:()=>({}),
  say:(p,x,nm)=>'a crowd stands at '+nm+' people a square metre, and its walking speed falls in a line from 1.2 m a second on an empty floor to nothing at 4; give the flow through each metre of doorway, in people a second',
  f:x=>qpos(x)&&qlt(x,Q(4))?qm(qm(x,Q(6,5)),qsub(Q(1),qd(x,Q(4)))):null,
  w:x=>W_r18eng2(qm(qm(x,Q(6,5)),qsub(Q(1),qd(x,Q(4)))),[['the speed is taken to stay at 1.2 m a second',qm(x,Q(6,5))],['the crowding is left out, the speed alone given',qm(Q(6,5),qsub(Q(1),qd(x,Q(4))))],['the empty-floor speed is left out',qm(x,qsub(Q(1),qd(x,Q(4))))]]),
  ln:(x,p,r)=>qs(x)+' × 1.2 × (1 − '+qs(x)+'/4) = '+r});
sd('18·eng2.counts','18·eng2','items, people, loads and shares',()=>pick([pick([Q(1),Q(1,2),Q(3,10),Q(1,5)]),pick([3,7,15,31,63]),pick([20,40,50,60,100]),pick([6,8,9,12,16]),pick([Q(1),Q(1,2),Q(3,10),Q(1,5)]),pick([1,2,3,Q(1,2)]),pick([1500,600,1000])]));
//@st
const OK_r18eng2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r18eng2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18eng2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const L2s_r18eng2=n=>{ let k=0, m=1; while(m<n) { m*=2; k++; } return m===n?k:null; };
/* reach-and-choose: a button's distance in cm to the time to reach it, 100 + 150 log₂(2D/W) ms */
T('18·eng2.reach','18·eng2','centimetres','milliseconds','the reach-and-choose technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>128) return null; const W=pk([1,2,3,4,6,8].filter(W=>{ const r=qd(qm(q.v,Q(2)),Q(W)); if(r.q!==1) return false; const k=L2s_r18eng2(r.p); return k!==null&&k>=2&&k<=6; })); return W?{W,k:L2s_r18eng2(qd(qm(q.v,Q(2)),Q(W)).p)}:null; },
  p=>'that is how far a button’s centre is from where the hand rests; the button is '+p.W+' cm wide, and a reach takes 100 ms plus 150 ms for each step of difficulty, the log to base two of twice the distance over the width: find the time to reach it, in milliseconds',
  (p,x)=>Q(100+150*p.k),
  (p,x)=>V_r18eng2(Q(100+150*p.k),'milliseconds',[[Q(100+150*Math.pow(2,p.k)),'the log is not taken'],[Q(150*p.k),'the 100 ms start is left out'],[Q(100+150*(p.k-1)),'the 2 in twice the distance is forgotten'],[Q(100+150*(p.k+1)),'the distance is doubled twice']]));
/* step-chain: the seconds of the steps before typing to the task's time once the letters and the return are added */
T('18·eng2.keys','18·eng2','seconds','seconds','the step-chain technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>60) return null; const n=pk([4,5,6,8].filter(n=>OK_r18eng2(qa(q.v,Q(n+1,5)),'seconds'))); return n?{n}:null; },
  p=>'that is the time a task takes up to the hand reaching the keys, each step done one after another; then come '+p.n+' letters at 0.2 s each and a press of return at 0.2 s, also one after another: find the task’s time, in seconds',
  (p,x)=>qa(x,Q(p.n+1,5)),
  (p,x)=>V_r18eng2(qa(x,Q(p.n+1,5)),'seconds',[[qa(x,Q(p.n,5)),'the return is forgotten'],[qa(x,Q(7*(p.n+1),100)),'a finger’s cycle of 0.07 s is taken for each press'],[Q(p.n+1,5),'the steps before typing are left out'],[qa(x,Q(1,5)),'the letters are counted as one press']]),{par:1});
/* lift: a ceiling in kg with the hands H cm out (reach factor 25/H) to the ceiling once the load starts 25 cm out (factor 1) */
T('18·eng2.reachfix','18·eng2','kilograms','kilograms','the lift technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>23) return null; const H=pk([40,50].filter(H=>qf(q.v)*H/25<=23&&OK_r18eng2(qm(q.v,Q(H,25)),'kilograms'))); return H?{H}:null; },
  p=>'that is the ceiling of a lift whose hands start '+p.H+' cm out in front of the ankles, a reach factor of 25/'+p.H+'; the load is slid so the hands start 25 cm out, which makes that factor 1 and leaves the others as they were: find the new ceiling, in kilograms',
  (p,x)=>qm(x,Q(p.H,25)),
  (p,x)=>V_r18eng2(qm(x,Q(p.H,25)),'kilograms',[[qm(x,Q(25,p.H)),'the reach factor is put in a second time'],[Q(23),'the best-case 23 kg is given, the other factors forgotten'],[qa(x,Q(p.H-25,p.H)),'the factor’s rise is added to the ceiling'],[qm(x,Q(2)),'the ceiling is doubled']]));
/* triangle: one leg of a kitchen work triangle to the leg across, the cold store square to the sink, by the distance of 18a2 */
T('18·eng2.leg','18·eng2','metres','metres','the triangle technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1.2||qf(q.v)>2.7) return null; const r=pk([Q(3,4),Q(4,3)].filter(r=>OK_r18eng2(qm(q.v,r.p===3?Q(5,4):Q(5,3)),'metres'))); return r?{r,h:r.p===3?Q(5,4):Q(5,3)}:null; },
  p=>'that is one leg of a kitchen’s work triangle, from the sink along one wall to the cooker; the cold store stands along the other wall from the sink, square to the first, '+qs(p.r)+' as far: find the leg from the cooker to the cold store, in metres',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r18eng2(qm(x,p.h),'metres',[[qm(x,qa(Q(1),p.r)),'the two legs are added'],[qm(x,qa(Q(1),qm(p.r,p.r))),'the squares are added and no root taken'],[qm(x,p.r),'the other wall’s leg is given'],[x,'the leg across is taken as long as the first']]));
/* page: a page's width to the text block's width, one ninth inside and two ninths outside */
T('18·eng2.page','18·eng2','centimetres','centimetres','the page technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<6||qf(q.v)>60) return null; return nice(qm(q.v,Q(2,3)))?{}:null; },
  p=>'that is the width of a book’s page; the ruler-only canon puts one ninth of it in the inner margin and two ninths in the outer: find the width of the text block, in centimetres',
  (p,x)=>qm(x,Q(2,3)),
  (p,x)=>V_r18eng2(qm(x,Q(2,3)),'centimetres',[[qm(x,Q(8,9)),'the outer margin is forgotten'],[qm(x,Q(7,9)),'the inner margin is forgotten'],[qm(x,Q(1,3)),'the margins are given, not the block'],[qm(x,Q(2,9)),'the outer margin is taken as the block']]));
/* seat-rise: one row's eye height in cm to the next row's, (e + 12) × d'/d by similar triangles */
T('18·eng2.rise','18·eng2','centimetres','centimetres','the seat-rise technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>300) return null; const D=pk([[4,5],[5,6],[6,8],[4,6],[8,9],[5,7]].filter(([a,b])=>nice(qm(qa(q.v,Q(12)),Q(b,a))))); return D?{a:D[0],b:D[1]}:null; },
  p=>'that is the eye height of a row of seats '+p.a+' m out from the stage edge; the next row is '+p.b+' m out, and the line from its eye to the edge must pass 12 cm, a head’s height, above the eye in front: find the next row’s eye height, in centimetres',
  (p,x)=>qm(qa(x,Q(12)),Q(p.b,p.a)),
  (p,x)=>V_r18eng2(qm(qa(x,Q(12)),Q(p.b,p.a)),'centimetres',[[qa(x,Q(12)),'the ratio of the distances is left out'],[qm(x,Q(p.b,p.a)),'the clearance is left out'],[qa(x,qm(Q(12),Q(p.b,p.a))),'only the clearance is scaled'],[qm(qa(x,Q(12)),Q(p.a,p.b)),'the distances are put the wrong way up']]));
/* crowd: people in a hall to the seconds to empty it through exits w m wide in all, at the peak flow of 1.2 people a second a metre */
T('18·eng2.empty','18·eng2','people','seconds','the crowd technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<50||q.v.p>50000) return null; const w=pk([2,3,4,5,6,8,10,12].filter(w=>OK_r18eng2(Q(5*q.v.p,6*w),'seconds'))); return w?{w}:null; },
  p=>'that is how many people stand in a hall whose exits are '+p.w+' m wide in all, each metre passing at most 1.2 people a second at the best crowding: find the doors’ part of the time to empty it, in seconds',
  (p,x)=>Q(5*x.p,6*p.w),
  (p,x)=>V_r18eng2(Q(5*x.p,6*p.w),'seconds',[[Q(x.p,p.w),'the flow of a metre is left out'],[Q(10*x.p,9*p.w),'the flow at crowding 1, 0.9, is used'],[Q(6*x.p,5*p.w),'the people are multiplied by the flow, not divided'],[Q(5*x.p,6),'the exit width is left out']]));
//@src
S('18·eng2.s_button','18·eng2','centimetres','a button on a till screen',()=>{ const n=pk([4,8,12,16,24,32]), w=pk(WHO); return {v:Q(n),story:w+' measures a till screen at '+AT()+': a button sits '+n+' cm from where the hand rests.'}; });
S('18·eng2.s_crowd','18·eng2','people','tickets for a standing concert',()=>{ const n=pk([600,1000,1200,1500,2000,2400,3000]), w=pk(WHO); return {v:Q(n),story:w+' counts the tickets sold for a standing concert at '+AT()+': '+n.toLocaleString('en-US')+' people.'}; });
