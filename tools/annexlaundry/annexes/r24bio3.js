/* 24·bio3 How Does the Body Hold Itself Steady? (biology, rung 24). Techniques: push-back, delay, copy, crossing, control-share,
   two-shape, threshold, night-length, mid-sleep. Numbers only from the page: a loop leaves 1/(1 + G) of a sag (G = 4: a fifth); an error
   is multiplied by −G each round trip and rings with a period of about twice the delay (0.25 s: 0.5 s); a miss shrinks by 1 − 0.3 each
   toss (10, 7, 4.9); the return line Q = (filling pressure − P)/resistance (7 and 1; 10 and 0.7); the chain's shares e₂/(e₁ + e₂) and
   e₁/(e₁ + e₂) (2 and 3: 0.6 and 0.4) and flow e₁e₂a/(e₁ + e₂); the two-shape share α(1 + α)³/(L + (1 + α)⁴); the task chance
   s²/(s² + θ²) and the steady share δ/α (0.3); day = 2H/15 hours (H = 105°: night 10 h); average sleep (5 × 7 + 2 × 8.5)/7; six zones
   east, three shifted beforehand. The L values, gains, enzymes and pressures dealt are made-up cases.
   No link: the pump curve's crossing with the return line needs a root that is not exact; the date from the night length needs the
   sine and tangent of angles that are not exact; the eyes' reflex gain (minus the magnification) is a sign, not a step. */
//@nl
const U_r24bio3=v=>typeof v==='number'?Q(v):v;
const W_r24bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.q>=1)||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r24bio3=x=>!!x&&x.p>0&&x.q>=1;
const PW_r24bio3=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
/* push-back: the share of a sag a loop of gain G leaves */
nl('24·bio3.left',{cite:'the push-back technique',mk:()=>({}),
  say:(p,x,nm)=>'a reflex loop pushes back on the sag it sees with gain '+nm+', so sag = d − G·sag; give the share of the sag it would have without the loop that is left',
  f:x=>P_r24bio3(x)&&x.p<=30*x.q?qi(qa(Q(1),x)):null,
  w:x=>W_r24bio3(qi(qa(Q(1),x)),[['the sag is divided by the gain alone',qi(x)],['the share pushed back is given, not the share left',qd(x,qa(Q(1),x))],['the loop is taken to close the sag fully',null],['the gain is taken off as a share, 1 over (1 + 2G)',qi(qa(Q(1),qm(Q(2),x)))]]),
  ln:(x,p,r)=>'left = 1/(1 + G) = 1/(1 + '+qs(x)+') = '+r});
/* delay: the size of an error after n round trips, multiplied by G each */
nl('24·bio3.ring',{cite:'the delay technique',mk:()=>({G:pick([2,3,Q(1,2),Q(1,3),Q(3,2)]),n:pick([2,3])}),
  say:(p,x,nm)=>'a loop with a delay and gain '+qs(U_r24bio3(p.G))+' starts with an error of '+nm+' units and multiplies it by −'+qs(U_r24bio3(p.G))+' on each round trip; give the size of the error after '+p.n+' round trips',
  f:(x,p)=>P_r24bio3(x)?qm(x,PW_r24bio3(U_r24bio3(p.G),p.n)):null,
  w:(x,p)=>W_r24bio3(qm(x,PW_r24bio3(U_r24bio3(p.G),p.n)),[['the gain is multiplied by the trips, not raised to them',qm(x,qm(U_r24bio3(p.G),U_r24bio3(p.n)))],['one round trip is missed',qm(x,PW_r24bio3(U_r24bio3(p.G),p.n-1))],['one round trip too many is counted',qm(x,PW_r24bio3(U_r24bio3(p.G),p.n+1))]]),
  ln:(x,p,r)=>'|e| = '+qs(x)+' × '+qs(U_r24bio3(p.G))+'^'+p.n+' = '+r});
/* copy: the miss after n tosses, each correcting a share s of the last */
nl('24·bio3.miss',{cite:'the copy technique',mk:()=>({s:pick([Q(3,10),Q(1,2),Q(1,4),Q(1,3)]),n:pick([1,2])}),
  say:(p,x,nm)=>'a thrower in prism goggles misses by '+nm+' degrees on the first toss and shifts the aim by '+qs(p.s)+' of each miss; give the miss '+p.n+' toss'+(p.n===1?'':'es')+' later, in degrees',
  f:(x,p)=>P_r24bio3(x)?qm(x,PW_r24bio3(qsub(Q(1),p.s),p.n)):null,
  w:(x,p)=>W_r24bio3(qm(x,PW_r24bio3(qsub(Q(1),p.s),p.n)),[['the share corrected is taken as the share left',qm(x,PW_r24bio3(p.s,p.n))],['the same amount is taken off each toss',qm(x,qsub(Q(1),qm(p.s,U_r24bio3(p.n))))],['one toss is missed',qm(x,PW_r24bio3(qsub(Q(1),p.s),p.n-1))],['the share is applied once more than the tosses',qm(x,PW_r24bio3(qsub(Q(1),p.s),p.n+1))]]),
  ln:(x,p,r)=>'miss = '+qs(x)+' × (1 − '+qs(p.s)+')'+(p.n===1?'':'^'+p.n)+' = '+r});
/* crossing: the veins' return at a given pressure at the heart, (filling pressure − P)/resistance */
nl('24·bio3.ret',{cite:'the crossing technique',mk:()=>({P:pick([1,2,3]),R:pick([1,Q(1,2),Q(7,10),Q(5,4)])}),
  say:(p,x,nm)=>'the veins’ average filling pressure is '+nm+' and their resistance '+qs(U_r24bio3(p.R))+'; at a pressure at the heart of '+p.P+', give the blood they bring back a minute, by the return line',
  f:(x,p)=>P_r24bio3(x)&&qlt(U_r24bio3(p.P),x)?qd(qsub(x,U_r24bio3(p.P)),U_r24bio3(p.R)):null,
  w:(x,p)=>W_r24bio3(qd(qsub(x,U_r24bio3(p.P)),U_r24bio3(p.R)),[['the pressure at the heart is left out',qd(x,U_r24bio3(p.R))],['the pressure at the heart is added, not taken away',qd(qa(x,U_r24bio3(p.P)),U_r24bio3(p.R))],['the gap is multiplied by the resistance',qm(qsub(x,U_r24bio3(p.P)),U_r24bio3(p.R))]]),
  ln:(x,p,r)=>'Q = ('+qs(x)+' − '+p.P+') ÷ '+qs(U_r24bio3(p.R))+' = '+r});
/* control-share: the first enzyme's control share of a two-step chain, e₂/(e₁ + e₂) */
nl('24·bio3.share',{cite:'the control-share technique',mk:()=>({e:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a two-step chain has v₁ = e₁(a − X) and v₂ = e₂X, with e₁ = '+nm+' and e₂ = '+p.e+'; give the first enzyme’s control share of the steady flow',
  f:(x,p)=>P_r24bio3(x)&&x.p<=60?qd(U_r24bio3(p.e),qa(x,U_r24bio3(p.e))):null,
  w:(x,p)=>W_r24bio3(qd(U_r24bio3(p.e),qa(x,U_r24bio3(p.e))),[['the enzyme’s own share of the total is given',qd(x,qa(x,U_r24bio3(p.e)))],['the one step is taken to own the whole flow',Q(1)],['the two amounts are divided',qd(x,U_r24bio3(p.e))]]),
  ln:(x,p,r)=>'share = e₂/(e₁ + e₂) = '+p.e+'/('+qs(x)+' + '+p.e+') = '+r});
/* control-share: the steady flow of the two-step chain, e₁e₂a/(e₁ + e₂) */
nl('24·bio3.flow',{cite:'the control-share technique',mk:()=>pick([{a:2,b:3},{a:1,b:1},{a:2,b:2},{a:1,b:3},{a:3,b:6},{a:4,b:4}]),
  say:(p,x,nm)=>'a two-step chain has v₁ = e₁(a − X) and v₂ = e₂X with e₁ = '+p.a+' and e₂ = '+p.b+', fed at a = '+nm+'; give the steady flow, where v₁ = v₂',
  f:(x,p)=>P_r24bio3(x)?qd(qm(Q(p.a*p.b),x),Q(p.a+p.b)):null,
  w:(x,p)=>W_r24bio3(qd(qm(Q(p.a*p.b),x),Q(p.a+p.b)),[['the slower step is taken to set the flow alone',qm(Q(Math.min(p.a,p.b)),x)],['the first step is run as if nothing built up',qm(U_r24bio3(p.a),x)],['the second step is run on the whole feed',qm(U_r24bio3(p.b),x)],['the sum below is left out',qm(Q(p.a*p.b),x)],['the two rates are added, as if the steps ran side by side',qm(Q(p.a+p.b),x)],['the feed is taken as the flow',x]]),
  ln:(x,p,r)=>'J = e₁e₂a/(e₁ + e₂) = '+(p.a*p.b)+' × '+qs(x)+' ÷ '+(p.a+p.b)+' = '+r});
/* two-shape: the share of seats filled, α(1 + α)³/(L + (1 + α)⁴) */
nl('24·bio3.fill',{cite:'the two-shape technique',mk:()=>({L:pick([8,16,24,27,9,64,128,48])}),
  say:(p,x,nm)=>'a protein of four seats flips as a whole between a tight shape that binds nothing and a relaxed one whose seats bind freely, tight outnumbering relaxed by '+p.L+' with nothing bound; at α = '+nm+', give the share of seats filled',
  f:(x,p)=>{ if(!P_r24bio3(x)||x.p>20*x.q) return null; const a1=qa(Q(1),x), w=PW_r24bio3(a1,4); return qd(qm(x,PW_r24bio3(a1,3)),qa(U_r24bio3(p.L),w)); },
  w:(x,p)=>{ const a1=qa(Q(1),x), w=PW_r24bio3(a1,4), r=qd(qm(x,PW_r24bio3(a1,3)),qa(U_r24bio3(p.L),w)); return W_r24bio3(r,[['the share of proteins in the relaxed shape is given, not of seats filled',qd(w,qa(U_r24bio3(p.L),w))],['the switch is left out, so α/(1 + α)',qd(x,a1)],['the relaxed shape’s weight is left out of the bottom',qd(qm(x,PW_r24bio3(a1,3)),U_r24bio3(p.L))]]); },
  ln:(x,p,r)=>{ const a1=qa(Q(1),x); return qs(x)+' × '+qs(a1)+'³ ÷ ('+p.L+' + '+qs(a1)+'⁴) = '+r; }});
/* threshold: a worker's chance of doing the task, s²/(s² + θ²) */
nl('24·bio3.chance',{cite:'the threshold technique',mk:()=>({t:pick([1,2,3,4,8])}),
  say:(p,x,nm)=>'a worker bee has threshold '+p.t+' for fanning, and the hive’s stimulus is '+nm+'; give her chance of fanning, s²/(s² + θ²)',
  f:(x,p)=>P_r24bio3(x)?qd(qm(x,x),qa(qm(x,x),Q(p.t*p.t))):null,
  w:(x,p)=>W_r24bio3(qd(qm(x,x),qa(qm(x,x),Q(p.t*p.t))),[['the squares are left off, so s/(s + θ)',qd(x,qa(x,U_r24bio3(p.t)))],['the chance of not fanning is given',qd(Q(p.t*p.t),qa(qm(x,x),Q(p.t*p.t)))],['the stimulus over the threshold is squared',qd(qm(x,x),Q(p.t*p.t))]]),
  ln:(x,p,r)=>qs(x)+'² ÷ ('+qs(x)+'² + '+p.t+'²) = '+r});
/* threshold: the steady share of workers busy, δ/α */
nl('24·bio3.steady',{cite:'the threshold technique',mk:()=>({a:pick([1,2,Q(1,2),3])}),
  say:(p,x,nm)=>'a hive’s heat rises by '+nm+' each minute and falls by '+qs(U_r24bio3(p.a))+' times the share of bees fanning; give the share fanning when the heat is steady',
  f:(x,p)=>P_r24bio3(x)&&qlt(x,U_r24bio3(p.a))?qd(x,U_r24bio3(p.a)):null,
  w:(x,p)=>W_r24bio3(qd(x,U_r24bio3(p.a)),[['the rise is multiplied by the fall',qm(x,U_r24bio3(p.a))],['the rise itself is taken as the share',x],['the share is taken as what is left idle',qsub(Q(1),qd(x,U_r24bio3(p.a)))]]),
  ln:(x,p,r)=>'x = δ/α = '+qs(x)+' ÷ '+qs(U_r24bio3(p.a))+' = '+r});
/* night-length: the night from the sun's hour angle at sunset, 24 − 2H/15 hours */
nl('24·bio3.night',{cite:'the night-length technique',mk:()=>({}),
  say:(p,x,nm)=>'the sun sets at an hour angle of '+nm+' degrees, the day lasting 2H/15 hours; give the night’s length in hours',
  f:x=>{ const n=wh(x); return n&&n>=30&&n<=165?qsub(Q(24),Q(2*n,15)):null; },
  w:x=>W_r24bio3(qsub(Q(24),Q(2*x.p,15)),[['the day’s length is given, not the night’s',Q(2*x.p,15)],['the 2 is left out, so 24 − H/15',qsub(Q(24),Q(x.p,15))],['the half day is taken from 12',qsub(Q(12),Q(x.p,15))]]),
  ln:(x,p,r)=>'night = 24 − 2 × '+qs(x)+'/15 = '+r});
/* mid-sleep: the week's average sleep, five work nights and two free */
nl('24·bio3.avg',{cite:'the mid-sleep technique',mk:()=>({f:pick([8,Q(17,2),9,Q(19,2)])}),
  say:(p,x,nm)=>'a sleeper sleeps '+nm+' hours on each of five work nights and '+qs(U_r24bio3(p.f))+' hours on each of two free nights; give the week’s average sleep a night, in hours',
  f:(x,p)=>P_r24bio3(x)&&x.p>=4*x.q&&x.p<=12*x.q?qd(qa(qm(Q(5),x),qm(Q(2),U_r24bio3(p.f))),Q(7)):null,
  w:(x,p)=>W_r24bio3(qd(qa(qm(Q(5),x),qm(Q(2),U_r24bio3(p.f))),Q(7)),[['the two kinds of night are averaged as if equal in number',qd(qa(x,U_r24bio3(p.f)),Q(2))],['the work nights alone are taken',x],['the free nights alone are taken',U_r24bio3(p.f)],['the total is divided by 5, the work nights',qd(qa(qm(Q(5),x),qm(Q(2),U_r24bio3(p.f))),Q(5))]]),
  ln:(x,p,r)=>'(5 × '+qs(x)+' + 2 × '+qs(U_r24bio3(p.f))+') ÷ 7 = '+r});
/* mid-sleep: days of shift left after a flight east, an hour a day, less the hours shifted beforehand */
nl('24·bio3.zones',{cite:'the mid-sleep technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a flight crosses '+nm+' time zones east, the body clock following at about an hour a day, and bedtime is moved an hour earlier '+(p.k===1?'on the one day':'on each of the '+p.k+' days')+' before it; give about how many days of shifting are left on arrival',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=12?Q(n-p.k):null; },
  w:(x,p)=>W_r24bio3(Q(x.p-p.k),[['the shift beforehand is left out',x],['the shift beforehand is taken to halve what is left whatever its size',qd(x,Q(2))],['the days beforehand are added',Q(x.p+p.k)]]),
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
sd('24·bio3.counts','24·bio3','gains, errors and hours',()=>pick([pick([1,2,3,4,9]),pick([7,6,Q(13,2),8,Q(15,2)]),pick([90,105,120,75,60]),pick([6,3,5,8]),pick([Q(3,10),Q(1,2),Q(1,5)])]));
//@st
const SI_r24bio3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24bio3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24bio3(v);
const V_r24bio3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24bio3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* push-back: the sag a load would make with no loop to the sag left, d/(1 + G) */
T('24·bio3.sag','24·bio3','millimetres','millimetres','the push-back technique',
  q=>{ const G=pk([1,2,3,4,9].filter(G=>qf(q.v)<=200&&OK_r24bio3(qd(q.v,Q(1+G))))); return G?{G}:null; },
  p=>'that is how far a load would stretch an arm’s muscle with no reflex, and the stretch loop pushes back on the sag it sees with gain '+p.G+', so sag = d − G·sag: find the sag left, in millimetres',
  (p,x)=>qd(x,Q(1+p.G)),
  (p,x)=>V_r24bio3(qd(x,Q(1+p.G)),[[qd(x,Q(p.G)),'the sag is divided by the gain alone'],[qd(qm(x,Q(p.G)),Q(1+p.G)),'the part pushed back is given, not the part left'],[x,'the loop is taken to leave the sag as it was']]));
/* delay: a loop's delay to the period of its ringing, about twice the delay */
T('24·bio3.ring2','24·bio3','milliseconds','milliseconds','the delay technique',
  q=>qf(q.v)>=10&&qf(q.v)<=2000&&OK_r24bio3(qm(q.v,Q(2)))?{}:null,
  ()=>'that is the delay round a loop like the pupil’s, lit at its edge so its gain is far above one; the error flips sign each delay and grows, so it rings with a period of about twice the delay: find that period in milliseconds',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r24bio3(qm(x,Q(2)),[[qm(x,Q(4)),'the period is taken as four delays, as for a lagged population'],[x,'the period is taken as one delay'],[qd(x,Q(2)),'the delay is taken as two periods']]));
/* copy: a first miss in degrees to the miss after the aim is shifted by a share s of each miss */
T('24·bio3.aim','24·bio3','degrees of angle','degrees of angle','the copy technique',
  (q,c)=>{ const o=pk([[Q(3,10),1],[Q(3,10),2],[Q(1,2),1],[Q(1,2),2],[Q(1,4),1]].filter(([s,n])=>qf(q.v)<=90&&OK_r24bio3(qm(q.v,n===1?qa(Q(1),qn(s)):qm(qa(Q(1),qn(s)),qa(Q(1),qn(s)))))));
    return o?{s:o[0],n:o[1]}:null; },
  p=>'that is how far a first toss misses in goggles that shift the scene, and after each toss the aim is shifted by '+qs(p.s)+' of the miss, so each miss is 1 − '+qs(p.s)+' of the last: find the miss '+p.n+' toss'+(p.n===1?'':'es')+' later, in degrees',
  (p,x)=>{ const k=qa(Q(1),qn(p.s)); return qm(x,p.n===1?k:qm(k,k)); },
  (p,x)=>{ const k=qa(Q(1),qn(p.s)), r=qm(x,p.n===1?k:qm(k,k)); return V_r24bio3(r,[[qm(x,p.n===1?p.s:qm(p.s,p.s)),'the share corrected is taken as the share left'],[qm(x,qa(Q(1),qn(qm(p.s,Q(p.n+1))))),'the same amount is taken off one toss too many'],[p.n===1?x:qm(x,k),p.n===1?'the miss is taken to stay until the aim is retuned':'one toss is missed'],[qm(x,qm(k,qm(k,k))),'one toss too many is counted']]); });
/* night-length: the sun's hour angle at sunset to the day's length in hours, 2H/15 */
T('24·bio3.day','24·bio3','degrees of angle','hours','the night-length technique',
  q=>q.v.q===1&&q.v.p>=30&&q.v.p<=165&&OK_r24bio3(Q(2*q.v.p,15))?{}:null,
  ()=>'that is the sun’s hour angle at sunset, H, from cos H = −tan φ tan δ; the sun turns 15 degrees an hour and the day runs from −H to H: find the day’s length in hours',
  (p,x)=>qm(x,Q(2,15)),
  (p,x)=>V_r24bio3(qm(x,Q(2,15)),[[qm(x,Q(1,15)),'only half the day, sunrise to noon, is counted'],[qsub24_r24bio3(x),'the night is given, not the day'],[qm(x,Q(2,12)),'the sun is taken to turn 12 degrees an hour']]));
function qsub24_r24bio3(x){ return qa(Q(24),qn(qm(x,Q(2,15)))); }
//@src
S('24·bio3.s_sag','24·bio3','millimetres','a cup filled at arm’s length',()=>{ const n=pk([5,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' finds at '+AT()+' that tea poured into a held cup would let the arm drop '+n+' mm if no reflex pushed back.'}; });
S('24·bio3.s_pupil','24·bio3','milliseconds','a pupil that answers late',()=>{ const n=pk([200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' times a pupil’s answer to a flash of light at '+AT()+': it starts to narrow '+n+' milliseconds after the change.'}; });
S('24·bio3.s_sun','24·bio3','degrees of angle','the sun at sunset',()=>{ const n=pk([75,90,105,120]), w=pk(WHO); return {v:Q(n),story:w+' works out the sun’s hour angle at sunset for a garden at '+AT()+': '+n+' degrees.'}; });
