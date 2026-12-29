/* 21·nav11 How Do You Win a Race Against the Wind? (navigation, rung 21). Techniques: fetch-line, shift, start-line, series,
   team-race, wind-loop, wind-step. Numbers only from the page: a boat tacking at θ sails D ÷ cos θ to a mark dead upwind (1000 m at
   45°: 1414), however many tacks; a swing δ turns a spread s into a lead s sin δ (200 m, 10°: 35 m); a line skewed from square puts
   one end ahead by its length times the sine of the skew (301.5 m, 5.7°: 30 m); five races, the worst dropped (13 − 5 = 8); two teams
   of three share places 1 to 6, total 21, a sum of 10 or less wins, 20 ways to share them; an upwind leg is timed at its speed made
   good, v cos θ (1000 miles at 5 cos 55°); each crossing of a wind step adds the step to the airspeed, a loop twice the step (10 m/s:
   20). Tacking angles with cosines 3/5 or 1/2, and swings and skews with sines 1/10 to 1/2, are made-up cases so the trig is exact.
   No link: the two legs D sin(θ ± α) ÷ sin 2θ to a mark off the wind are exact at no angle the page uses; the start line's side test
   is a sign, not an amount. */
//@nl
const W3_r21nav11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* series: a boat's kept score is its total with its worst race dropped */
nl('21·nav11.kept',{cite:'the series technique',mk:()=>({w:pick([4,5,6,7,8])}),
  say:(p,x,nm)=>'a boat’s places in a series of five races add to '+nm+', and its worst race was a '+p.w+'; each boat drops its worst race: give its kept score',
  f:(x,p)=>{ const s=wh(x); return s&&s>=p.w+4&&s<=5*p.w?Q(s-p.w):null; },
  w:(x,p)=>W3_r21nav11(Q(x.p-p.w),[['the worst race is not dropped',x.p],['the best race is dropped, a first',x.p-1],['the worst race is taken off twice',x.p-2*p.w]]),
  ln:(x,p,r)=>'kept = '+qs(x)+' − '+p.w+' = '+r});
/* team-race: two teams of n share places 1 to 2n, total n(2n + 1); a team wins with a sum below half of it */
nl('21·nav11.winsum',{cite:'the team-race technique',mk:()=>({}),
  say:(p,x,nm)=>'two teams of '+nm+' boats each race, all the places shared between them and the lower sum winning; give the largest sum of places that still wins',
  f:x=>{ const n=wh(x); if(!n||n<2||n>8) return null; const T=n*(2*n+1); return Q(T%2?(T-1)/2:T/2-1); },
  w:x=>{ const n=x.p, T=n*(2*n+1), r=T%2?(T-1)/2:T/2-1; return W3_r21nav11(Q(r),[['half the total is rounded up and taken to win',Math.ceil(T/2)],['the total of all the places is given',T],['the best possible sum, the first places, is given',n*(n+1)/2]]); },
  ln:(x,p,r)=>{ const n=x.p, T=n*(2*n+1); return 'places 1 to '+(2*n)+' add to '+T+(T%2?', half is '+(T/2)+', so ':', a sum of '+(T/2)+' ties, so ')+r; }});
/* team-race: the ways to share the 2n places, choosing n of them for one team */
nl('21·nav11.ways',{cite:'the team-race technique',mk:()=>({}),
  say:(p,x,nm)=>'two teams of '+nm+' boats each share all the places of a race; give how many ways there are to share the places between the teams',
  f:x=>{ const n=wh(x); if(!n||n<2||n>6) return null; let c=1; for(let i=1;i<=n;i++) c=c*(n+i)/i; return Q(c); },
  w:x=>{ const n=x.p; let c=1; for(let i=1;i<=n;i++) c=c*(n+i)/i; return W3_r21nav11(Q(c),[['only the winning sets are counted',c/2],['each place is given to either team freely',Math.pow(2,2*n)],['one place fewer is chosen',c*n/(n+1)],['the places of one team are counted, not the sets',2*n]]); },
  ln:(x,p,r)=>'choose '+qs(x)+' of '+(2*x.p)+' places: '+r});
sd('21·nav11.counts','21·nav11','series totals and team sizes',()=>pick([pick([11,13,15,17]),pick([2,3,4,5])]));
//@st
const OK_r21nav11=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav11=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav11(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav11=a=>a.p/a.q;
/* fetch-line: a mark's distance dead upwind to the distance sailed, D ÷ cos θ, however many tacks */
T('21·nav11.fetch','21·nav11','metres','metres','the fetch-line technique',
  q=>{ const c=pk([[Q(3,5),'an angle whose cosine is 3/5, about 53°,'],[Q(1,2),'60°']].filter(([c])=>F_r21nav11(q.v)>=50&&F_r21nav11(q.v)<=20000&&OK_r21nav11(qd(q.v,c),'metres'))); return c?{c:c[0],cs:c[1]}:null; },
  p=>'that is the distance to a mark dead upwind of a boat that tacks at '+p.cs+' off the wind; each leg makes good its length times the cosine of that angle, whatever the number of tacks: find the distance sailed to the mark, in metres',
  (p,x)=>qd(x,p.c),
  (p,x)=>V_r21nav11(qd(x,p.c),'metres',[[qm(x,p.c),'the distance is multiplied by the cosine'],[x,'the boat is taken to sail the straight line to the mark'],[qm(x,Q(2)),'each tack is taken to sail the whole distance'],[qd(x,qm(p.c,p.c)),'the cosine is taken twice, once for each tack']]));
/* shift: a spread across the wind to the lead it becomes when the wind swings by δ, s sin δ */
T('21·nav11.shift','21·nav11','metres','metres','the shift technique',
  q=>{ const s=pk([[Q(1,10),'an angle whose sine is 1/10, about 6°'],[Q(1,5),'an angle whose sine is 1/5, about 12°'],[Q(1,2),'30°']].filter(([s])=>F_r21nav11(q.v)>=10&&F_r21nav11(q.v)<=2000&&OK_r21nav11(qm(q.v,s),'metres'))); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is the spread between two boats, their distance apart across the wind, when the wind swings through '+p.ss+' toward one of them; the spread becomes a lead of the spread times the sine of the swing: find that lead in metres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21nav11(qm(x,p.s),'metres',[[x,'the whole spread is taken as the lead'],[qd(x,p.s),'the spread is divided by the sine'],[qm(x,qm(Q(2),p.s)),'both boats are counted as gaining'],[qm(x,qm(p.s,p.s)),'the sine is taken twice']]));
/* start-line: a start line's length to the lead its upwind end gives, the length times the sine of its skew from square */
T('21·nav11.skew','21·nav11','metres','metres','the start-line technique',
  q=>{ const s=pk([[Q(1,10),'1/10'],[Q(1,5),'1/5'],[Q(1,4),'1/4'],[Q(1,8),'1/8']].filter(([s])=>F_r21nav11(q.v)>=50&&F_r21nav11(q.v)<=2000&&OK_r21nav11(qm(q.v,s),'metres'))); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is the length of a start line skewed from square to the wind by an angle whose sine is '+p.ss+'; a boat starting at the upwind end begins ahead along the wind by the line’s length times that sine: find how far ahead, in metres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21nav11(qm(x,p.s),'metres',[[x,'the whole line is taken as the lead'],[qd(x,p.s),'the length is divided by the sine'],[qm(x,qd(p.s,Q(2))),'the lead is shared between the two ends'],[qa(x,qm(qm(x,p.s),Q(-1))),'the lead is taken off the line’s length']]));
/* wind-loop: an upwind leg's distance to its time, timed at the speed made good, v cos θ */
T('21·nav11.loop','21·nav11','nautical miles','hours','the wind-loop technique',
  q=>{ const c=pk([[5,Q(3,5),'an angle whose cosine is 3/5, about 53°,'],[6,Q(1,2),'60°'],[4,Q(1,2),'60°'],[8,Q(3,5),'an angle whose cosine is 3/5, about 53°,'],[5,Q(1,2),'60°']].filter(([v,c])=>F_r21nav11(q.v)>=10&&F_r21nav11(q.v)<=3000&&OK_r21nav11(qd(q.v,qm(Q(v),c)),'hours'))); return c?{v:c[0],c:c[1],cs:c[2]}:null; },
  p=>'that is the length of a leg straight into a steady wind, sailed by a boat that tacks at '+p.cs+' off the wind at '+p.v+' knots; an upwind leg is timed at its speed made good, the speed times the cosine of that angle: find the leg’s time in hours',
  (p,x)=>qd(x,qm(Q(p.v),p.c)),
  (p,x)=>V_r21nav11(qd(x,qm(Q(p.v),p.c)),'hours',[[qd(x,Q(p.v)),'the leg is timed at the boat’s speed through the water'],[qd(qm(x,p.c),Q(p.v)),'the distance is multiplied by the cosine, not the speed'],[qd(x,qm(Q(p.v),qm(p.c,p.c))),'the cosine is taken twice'],[qm(x,qm(Q(p.v),p.c)),'the speed made good is multiplied by the distance']]));
/* wind-step: a flier's airspeed to its airspeed after one loop, the step added at each of its two crossings */
T('21·nav11.soar','21·nav11','metres a second','metres a second','the wind-step technique',
  (q,c)=>{ const s=pk([4,5,8,10].filter(s=>F_r21nav11(q.v)>=5&&F_r21nav11(q.v)<=60&&OK_r21nav11(qa(q.v,Q(2*s)),'metres a second'))); return s?{s}:null; },
  p=>'that is the airspeed of a seabird flying into the wind in the still air just above the waves, with air '+p.s+' metres a second faster a little higher; it climbs across the step heading into the wind, turns, and dives back across it heading with the wind, each crossing adding the step: find its airspeed after one such loop, before drag, in metres a second',
  (p,x)=>qa(x,Q(2*p.s)),
  (p,x)=>V_r21nav11(qa(x,Q(2*p.s)),'metres a second',[[qa(x,Q(p.s)),'only one crossing is counted'],[Q(2*p.s),'the gain is taken as the airspeed'],[qa(x,Q(4*p.s)),'each crossing is counted twice'],[x,'the bird is taken to gain nothing, its speed over the sea unchanged']]),{par:1});
//@src
S('21·nav11.s_mark','21·nav11','metres','a windward mark',()=>{ const n=pk([300,500,600,800,1000,1500]), w=pk(WHO); return {v:Q(n),story:w+' lays a windward mark dead upwind of the start at '+AT()+': '+n.toLocaleString('en-US')+' m away.'}; });
S('21·nav11.s_leg','21·nav11','nautical miles','a passage into the wind',()=>{ const n=pk([60,120,300,600,1000]), w=pk(WHO); return {v:Q(n),story:w+' plans a passage home from '+AT()+' straight into the trade wind: '+n.toLocaleString('en-US')+' nautical miles.'}; });
