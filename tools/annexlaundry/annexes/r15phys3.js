/* 15·phys3 What Does a Running Total Remember? (physics, rung 15). Techniques: clock, climb, shift-average, stroke,
   displacement-total, storm-tally, warm-layer. Numbers only from the page: 5 minutes and a 3-second increment, n moves taking at
   most T + (n − 1)i, under a delay T + n·d, a game of 40 moves each at most 2(300 + 117) seconds; climb less descent is the net
   change (125 − 35 = 90); 660 ppm h over eight hours, 82.5 ppm against a limit of 100, shares of each limit added (82.5/100 + 30/50);
   a triangle of speed, ½ × 0.33 s × 120 cm/s, times 3.1 cm², times 70 a minute; a push of x cm passing 0.05x litres a second;
   squared winds, 24 readings at 40 knots against a short strong storm; ½ × 60 m × 3 degrees above 26. Other limits, times, areas,
   rates, depths and winds are made-up cases. Every technique linked. */
//@nl
const W_r15phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* shift-average: two substances that act alike, each average as a percent of its own limit, added */
nl('15·phys3.mix',{cite:'the shift-average technique',mk:()=>({s:pick([60,30,45,25,80,50])}),
  say:(p,x,nm)=>'a worker’s shift average of one solvent is '+nm+' percent of its own eight-hour limit, and of a second solvent that acts on the body the same way '+p.s+' percent of its own; give the mix’s total, in percent of a limit, which passes only at 100 or less',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qa(x,Q(p.s)):null,
  w:(x,p)=>W_r15phys3(qa(x,Q(p.s)),[['the two shares are averaged',qd(qa(x,Q(p.s)),Q(2))],['each is judged alone, so the larger is taken',qlt(x,Q(p.s))?Q(p.s):x],['the second solvent is left out',x],['the shares are multiplied',qd(qm(x,Q(p.s)),Q(100))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.s+' = '+r});
/* storm-tally: readings at a weaker wind that give the same tally, the sum of squared winds, so readings go as the inverse square */
nl('15·phys3.storm',{cite:'the storm-tally technique',mk:()=>pick([{a:80,b:40},{a:90,b:45},{a:60,b:40},{a:70,b:35},{a:100,b:50},{a:90,b:60},{a:60,b:30},{a:100,b:40},{a:75,b:50},{a:120,b:40}]),
  say:(p,x,nm)=>'a storm holds a top wind of '+p.a+' knots for '+nm+' six-hourly readings; give how many readings at '+p.b+' knots make the same tally, the sum of the squared winds',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||n>200) return null; const r=Q(n*p.a*p.a,p.b*p.b); return r.q===1?r:null; },
  w:(x,p)=>W_r15phys3(qm(x,Q(p.a*p.a,p.b*p.b)),[['the winds are not squared',qm(x,Q(p.a,p.b))],['the storms are counted, not their energy, so the readings stay the same',x],['the ratio is turned over',qm(x,Q(p.b*p.b,p.a*p.a))],['the winds are cubed',qm(x,Q(p.a*p.a*p.a,p.b*p.b*p.b))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.a+'² ÷ '+p.b+'² = '+r});
/* warm-layer: the area between the temperature and 26 degrees, a triangle from the surface down to depth d */
nl('15·phys3.warm',{cite:'the warm-layer technique',mk:()=>({t:pick([3,2,4,5,6,1])}),
  say:(p,x,nm)=>'the sea under a storm is '+p.t+' degree'+(p.t===1?'':'s')+' above 26 °C at the surface, falling evenly to 26 °C at '+nm+' metres down; give the area between the temperature and 26 °C, in degree-metres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(p.t,2)):null,
  w:(x,p)=>W_r15phys3(qm(x,Q(p.t,2)),[['the triangle is not halved',qm(x,Q(p.t))],['the surface temperature is used, not the degrees above 26',qm(x,Q(26+p.t,2))],['the depth is divided by the degrees',qd(x,Q(2*p.t))]]),
  ln:(x,p,r)=>'½ × '+qs(x)+' × '+p.t+' = '+r});
sd('15·phys3.counts','15·phys3','shares, readings and depths',()=>pick([pick([Q(165,2),40,60,75,90]),pick([6,4,8,9,3,12]),pick([60,120,40,80,100,30])]));
//@st
const F_r15phys3=a=>a.p/a.q;
const SI_r15phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15phys3=v=>nice(v)&&SI_r15phys3(v);
const V_r15phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15phys3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r15phys3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
SING['parts per million']='part per million'; SING['parts per million hours']='part per million hour';
/* clock: seconds on each clock at the start to the longest a game of n moves each can last */
T('15·phys3.game','15·phys3','seconds','seconds','the clock technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<60||q.v.p>1800) return null; const k=pk([].concat(...[40,30,20,60].map(n=>[[n,2,'i'],[n,3,'i'],[n,5,'i'],[n,10,'i'],[n,2,'d'],[n,5,'d']])).filter(([n,i,t])=>OK_r15phys3(Q(2*(q.v.p+(t==='i'?n-1:n)*i))))); return k?{n:k[0],i:k[1],t:k[2]}:null; },
  p=>'that is the time each player’s clock starts with in a game of chess, and '+(p.t==='i'?'after each of a player’s moves the clock adds '+p.i+' seconds back':'at the start of each move the clock waits '+p.i+' seconds before it counts')+': find the longest a game of '+p.n+' moves each can last, in seconds',
  (p,x)=>Q(2*(x.p+(p.t==='i'?p.n-1:p.n)*p.i)),
  (p,x)=>p.t==='i'?V_r15phys3(Q(2*(x.p+(p.n-1)*p.i)),[[Q(2*(x.p+p.n*p.i)),'an increment is counted after the last move too'],[Q(x.p+(p.n-1)*p.i),'only one player’s clock is counted'],[Q(2*x.p),'the increments are left out']])
    :V_r15phys3(Q(2*(x.p+p.n*p.i)),[[Q(2*(x.p+(p.n-1)*p.i)),'the delay is treated as an increment, missing on the last move'],[Q(x.p+p.n*p.i),'only one player’s clock is counted'],[Q(2*x.p),'the delays are left out']]));
/* climb: metres of net rise to the climb, the net rise plus the descent */
T('15·phys3.climb','15·phys3','metres','metres','the climb technique',
  (q,c)=>{ if(F_r15phys3(q.v)>2000) return null; const d=pk([35,20,50,15,80,120,45].filter(d=>OK_r15phys3(qa(q.v,Q(d))))); return d?{d}:null; },
  p=>'that is how much higher a hill track ends than it starts; on the way its downward steps add up to '+p.d+' metres: find its climb, the sum of its upward steps, in metres',
  (p,x)=>qa(x,Q(p.d)),
  (p,x)=>V_r15phys3(qa(x,Q(p.d)),[[x,'the end less the start is taken as the climb'],[qa(x,Q(2*p.d)),'the dips are counted twice'],[Q(p.d),'the descent is given'],[qa(x,Q(-p.d)),'the descent is taken off, not added']]),{par:1});
/* shift-average: parts per million hours of dose to the shift average, over eight hours */
T('15·phys3.avg','15·phys3','parts per million hours','parts per million','the shift-average technique',
  q=>F_r15phys3(q.v)<=8000&&OK_r15phys3(qd(q.v,Q(8)))?{}:null,
  ()=>'that is the dose a worker’s badge adds up over an eight-hour shift, including an hour at nothing over lunch, the area under the stepped record of the vapour: find the shift average in parts per million',
  (p,x)=>qd(x,Q(8)),
  (p,x)=>V_r15phys3(qd(x,Q(8)),[[qd(x,Q(7)),'the hour at nothing is left out of the eight'],[x,'the area is taken as the average'],[qd(x,Q(24)),'the dose is spread over a whole day']]));
/* shift-average: parts per million to the average as a percent of the eight-hour limit */
T('15·phys3.share','15·phys3','parts per million','percent','the shift-average technique',
  q=>{ if(F_r15phys3(q.v)>1000) return null; const L=pk([100,50,200,25,20,400].filter(L=>OK_r15phys3(qd(qm(q.v,Q(100)),Q(L))))); return L?{L}:null; },
  p=>'that is a worker’s shift average of a solvent vapour whose eight-hour limit is '+p.L+' parts per million: find the average as a percent of its limit',
  (p,x)=>qd(qm(x,Q(100)),Q(p.L)),
  (p,x)=>V_r15phys3(qd(qm(x,Q(100)),Q(p.L)),[[qd(Q(100*p.L),x),'the limit is put over the average'],[qd(x,Q(p.L)),'the share is not made a percentage'],[qd(qm(x,Q(100)),Q(8*p.L)),'the average is divided by the eight hours again']]));
/* stroke: centimetres a second of peak blood speed to the stroke distance, the area of a triangle */
T('15·phys3.stroke','15·phys3','centimetres a second','centimetres','the stroke technique',
  (q,c)=>{ if(F_r15phys3(q.v)>400) return null; const T0=pk([Q(1,3),Q(3,10),Q(2,5),Q(1,4)].filter(T0=>OK_r15phys3(qm(q.v,qd(T0,Q(2)))))); return T0?{T:T0}:null; },
  p=>'that is the peak speed of the blood leaving a heart, its trace over one beat close to a triangle '+D_r15phys3(p.T)+' s wide at the base: find the stroke distance, the area under the speed, in centimetres',
  (p,x)=>qm(x,qd(p.T,Q(2))),
  (p,x)=>V_r15phys3(qm(x,qd(p.T,Q(2))),[[qm(x,p.T),'the trace is taken as a box, not a triangle'],[x,'the peak speed is taken as the distance'],[qd(x,qm(Q(2),p.T)),'the speed is divided by the time']]));
/* stroke: centimetres of stroke distance to millilitres a beat, times the outlet's cross-section */
T('15·phys3.beat','15·phys3','centimetres','millilitres','the stroke technique',
  q=>{ if(F_r15phys3(q.v)>100) return null; const a=pk([Q(31,10),Q(3),Q(4),Q(5,2),Q(7,2),Q(2)].filter(a=>OK_r15phys3(qm(q.v,a)))); return a?{a}:null; },
  p=>'that is the stroke distance of the blood leaving a heart, through an outlet '+D_r15phys3(p.a)+' square centimetres in cross-section, a cubic centimetre being a millilitre: find the blood moved in one beat, in millilitres',
  (p,x)=>qm(x,p.a),
  (p,x)=>V_r15phys3(qm(x,p.a),[[qd(qm(x,p.a),Q(2)),'the cross-section is halved as if the outlet were half full'],[qd(x,p.a),'the distance is divided by the cross-section'],[qm(qm(x,p.a),Q(10)),'a cubic centimetre is taken as ten millilitres']]));
/* stroke: millilitres a beat to litres a minute, times the beats a minute */
T('15·phys3.flow','15·phys3','millilitres','litres a minute','the stroke technique',
  q=>{ if(F_r15phys3(q.v)>200) return null; const b=pk([70,60,80,72,50,90,75].filter(b=>OK_r15phys3(qd(qm(q.v,Q(b)),Q(1000))))); return b?{b}:null; },
  p=>'that is the blood a heart moves in one beat, and it beats '+p.b+' times a minute: find the flow in litres a minute',
  (p,x)=>qd(qm(x,Q(p.b)),Q(1000)),
  (p,x)=>V_r15phys3(qd(qm(x,Q(p.b)),Q(1000)),[[qm(x,Q(p.b)),'the millilitres are not turned into litres'],[qd(qm(x,Q(p.b)),Q(60000)),'the beats are taken as beats a second'],[qd(x,Q(1000)),'the beats a minute are left out']]));
/* displacement-total: centimetres of push held for t seconds to the litres a valve passes, 0.05 litres a second for each cm */
T('15·phys3.valve','15·phys3','centimetres','litres','the displacement-total technique',
  q=>{ if(F_r15phys3(q.v)>20) return null; const t=pk([10,5,20,8,12,30,40].filter(t=>OK_r15phys3(qm(q.v,Q(t,20))))); return t?{t}:null; },
  p=>'that is how far a lever is held pushed from closed on a valve that passes 0.05 litres a second for each centimetre of push, and it is held there for '+p.t+' seconds, so what passes is 0.05 times the area under the push against time: find the water passed, in litres',
  (p,x)=>qm(x,Q(p.t,20)),
  (p,x)=>V_r15phys3(qm(x,Q(p.t,20)),[[qm(x,Q(p.t)),'the 0.05 is left out'],[qm(x,Q(1,20)),'the time is left out'],[qm(x,Q(p.t,40)),'the area under a steady push is taken as a triangle']]));
//@src
S('15·phys3.s_badge','15·phys3','parts per million hours','a worker’s vapour badge',()=>{ const n=pk([660,480,720,400,560,800]), w=pk(WHO); return {v:Q(n),story:w+' reads the badge worn through an eight-hour shift in a print shop at '+AT()+': it has added up a dose of '+n+' parts per million hours.'}; });
S('15·phys3.s_heart','15·phys3','centimetres a second','blood speed from a heart scan',()=>{ const n=pk([120,90,100,150,80,60]), w=pk(WHO); return {v:Q(n),story:w+' reads a heart scan at '+AT()+': the blood leaving the heart peaks at '+n+' centimetres a second.'}; });
S('15·phys3.s_clock','15·phys3','seconds','a game clock',()=>{ const n=pk([300,180,600,900,120]), w=pk(WHO); return {v:Q(n),story:w+' sets a chess clock at '+AT()+' to '+n+' seconds a player.'}; });
