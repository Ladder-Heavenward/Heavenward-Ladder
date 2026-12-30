/* 29·nav10 Which Orbit Sees What, and When? (navigation, rung 29). Techniques: cap-and-band, shadow-time, number-rate,
   bulge-turn, fixed-far-point, held-shape.
   Numbers from the page: a cap of radius λ is the share (1 − cos λ)/2 of the globe; p rings need (p − 1)(λ + c) + 2c ≥ 180°
   (λ = 19°, c = 9.7° gives 7 rings); with the sun in the plane the shadow takes 2ρ of the 360° of each turn (ρ ≈ 68°, 94.5 min,
   35.7 min); the bulge swings the crossing at a rate in cos i; k turns in j days take 1440 j/k minutes, and each turn lands
   360° × T/1440 further west; the nearest point stops turning where 5 cos² i − 1 = 0. Other half-angles, cap radii and tilts are
   made-up cases with exact cosines.
   No link: the number-rate technique's rates carry GM and the orbit's own speed, and the held-shape stretch −(J₃/2J₂)(R/a) sin i the
   measured J₂ and J₃, so neither comes out short and exact. */
//@nl
const W_r29nav10=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29nav10=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* cap-and-band: the share of the globe a cap of radius λ covers, (1 − cos λ)/2 */
nl('29·nav10.share',{cite:'the cap-and-band technique',mk:()=>({}),
  say:(p,x,nm)=>'a satellite’s cap has a radius λ, measured at the earth’s centre, with cos λ = '+nm+'; give the share of the whole globe it covers',
  f:x=>x.p>0&&x.p<x.q?G_r29nav10(qm(qa(Q(1),qn(x)),Q(1,2))):null,
  w:x=>W_r29nav10(qm(qa(Q(1),qn(x)),Q(1,2)),[['the cap is put over πR², not the whole skin 4πR², doubling it',qm(qa(Q(1),qn(x)),Q(2))],['the half is left out',qa(Q(1),qn(x))],['cos λ itself is halved',qm(x,Q(1,2))],['1 + cos λ is taken, the rest of the globe',qm(qa(Q(1),x),Q(1,2))]]),
  ln:(x,p,r)=>'(1 − '+qs(x)+') ÷ 2 = '+r});
/* cap-and-band: rings over the poles stand λ + c apart, so p rings need (p − 1)(λ + c) + 2c ≥ 180° */
nl('29·nav10.rings',{cite:'the cap-and-band technique',mk:()=>({c:pick([5,8,10,12,15])}),
  say:(p,x,nm)=>'satellites see caps of radius '+nm+'° and each ring of them keeps a band of half-width '+p.c+'° covered; rings over the poles stand λ + c apart, and only 2c at the seam: give the fewest rings that fill 180°',
  f:(x,p)=>{ const l=wh(x); if(!l||l<=p.c||l>60) return null; return Q(Math.ceil((180-2*p.c)/(l+p.c))+1); },
  w:(x,p)=>{ const l=wh(x), r=Math.ceil((180-2*p.c)/(l+p.c))+1; return W_r29nav10(Q(r),[['the seam is not counted, so the last ring is left off',Q(r-1)],['each ring is given only its band, 2c apart',Q(Math.ceil(180/(2*p.c)))],['the rings are spaced by the cap’s width 2λ alone',Q(Math.ceil(180/(2*l)))],['the count is rounded down',Q(Math.floor((180-2*p.c)/(l+p.c))+1)],['the rings are spaced 2(λ + c) apart',Q(Math.ceil(180/(2*(l+p.c))))]]); },
  ln:(x,p,r)=>'(180 − 2 · '+p.c+') ÷ ('+qs(x)+' + '+p.c+') = '+(180-2*p.c)+'/'+(wh(x)+p.c)+', rounded up, plus 1 = '+r});
/* bulge-turn: k turns in j days repeat the ground track, so each turn takes 1440 j/k minutes */
nl('29·nav10.repeat',{cite:'the bulge-turn technique',mk:()=>({j:pick([1,1,2,3,16])}),
  say:(p,x,nm)=>'a sun-turning orbit is to repeat its ground track after '+nm+' turns in '+p.j+' day'+(p.j===1?'':'s')+', and the ground turns under its plane once each day of 1440 minutes; give the period in minutes',
  f:(x,p)=>{ const k=wh(x); return k&&k>=12*p.j&&k<=17*p.j?G_r29nav10(Q(1440*p.j,k)):null; },
  w:(x,p)=>{ const k=wh(x); return W_r29nav10(Q(1440*p.j,k),[['the days are left out, as if it repeated each day',p.j>1?Q(1440,k):null],['the star day of 1436 minutes is used',Q(1436*p.j,k)],['one turn too few is counted',k>1?Q(1440*p.j,k-1):null],['the hours, not the minutes, are shared',Q(24*p.j,k)]]); },
  ln:(x,p,r)=>'T = 1440 × '+p.j+' ÷ '+qs(x)+' = '+r});
/* fixed-far-point: the nearest point turns at a rate in 5 cos² i − 1 */
nl('29·nav10.turn',{cite:'the fixed-far-point technique',mk:()=>({}),
  say:(p,x,nm)=>'an orbit’s tilt has cos i = '+nm+'; the bulge turns its nearest point at a rate in 5 cos² i − 1: give that factor',
  f:x=>{ const v=qa(qm(Q(5),qm(x,x)),Q(-1)); return x.p>0&&x.p<=x.q&&v.p>0?G_r29nav10(v):null; },
  w:x=>W_r29nav10(qa(qm(Q(5),qm(x,x)),Q(-1)),[['cos i is not squared',qa(qm(Q(5),x),Q(-1))],['the 1 is left out',qm(Q(5),qm(x,x))],['the 5 is put on the 1, not the square',qa(qm(x,x),Q(-5))],['the 1 is added',qa(qm(Q(5),qm(x,x)),Q(1))]]),
  ln:(x,p,r)=>'5 · '+qs(x)+'² − 1 = '+r});
sd('29·nav10.values','29·nav10','cosines, cap radii and turns',()=>pick([Q(1,2),Q(4,5),Q(3,5),Q(1,2),1,15,20,25,30,45]));
//@st
const S4_r29nav10=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r29nav10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shadow-time: minutes of a turn to minutes in the earth's shadow, 2ρ/360 of the period with the sun in the plane */
T('29·nav10.shadow','29·nav10','minutes','minutes','the shadow-time technique',
  q=>{ const r=pk([60,72,75,67.5].filter(r=>{ const v=qm(q.v,Q(2*r*2,720)); return qf(q.v)>=80&&qf(q.v)<=800&&nice(v)&&S4_r29nav10(v); })); return r?{r}:null; },
  p=>'that is the period of a craft on a circle, with the sun in its orbit’s plane; the earth’s shadow covers the arc of half-angle '+p.r+'° about midnight: find the minutes it spends in shadow each turn',
  (p,x)=>qm(x,Q(4*p.r,720)),
  (p,x)=>V_r29nav10(qm(x,Q(4*p.r,720)),[[qm(x,Q(2*p.r,720)),'the half-angle is used, not the whole arc'],[qm(x,Q(1,2)),'the craft is taken to be in shadow for half of every turn'],[qm(x,Q(4*p.r,1440)),'the whole arc is put over 720°']]));
/* bulge-turn: the minutes of one turn to how far west the next turn lands, 360° × T/1440 */
T('29·nav10.west','29·nav10','minutes','degrees of angle','the bulge-turn technique',
  q=>{ const v=qd(q.v,Q(4)); return qf(q.v)>=80&&qf(q.v)<=130&&nice(v)&&S4_r29nav10(v)?{}:null; },
  ()=>'that is the period of a sun-turning orbit, whose plane keeps pace with the sun so the ground turns under it once in 1440 minutes: find how many degrees further west each turn lands',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>V_r29nav10(qd(x,Q(4)),[[qd(x,Q(24)),'the period is shared over 24 hours, not 1440 minutes'],[qd(Q(1440),x),'the turns in a day are given'],[qd(x,Q(2)),'the ground is taken to turn 360° in 720 minutes']]));
/* bulge-turn: the crossing's swing at one tilt to the swing at another at the same height, in step with cos i */
T('29·nav10.tilt','29·nav10','degrees a day','degrees a day','the bulge-turn technique',
  (q,c)=>{ const k=pk([[Q(1,2),'60°','an orbit over the equator'],[Q(2),'0°, over the equator,','an orbit tilted 60°']].filter(([k])=>{ const v=qm(q.v,k); return qf(q.v)<=20&&nice(v)&&S4_r29nav10(v); })); return k?{k:k[0],to:k[1],from:k[2]}:null; },
  p=>'that is how fast the bulge swings the rising crossing of '+p.from+'; the swing goes as cos i, all else the same: find the swing of an orbit at the same height tilted '+p.to+' in degrees a day',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r29nav10(qm(x,p.k),[[qd(x,p.k),'the cosine is put below, not on top'],[x,'the tilt is taken to leave the swing as it was'],[qm(x,qm(p.k,p.k)),'the cosine is squared']]));
/* bulge-turn: a swing in degrees a day to the days for the crossing to go once round, 360 over the rate */
T('29·nav10.round','29·nav10','degrees a day','days','the bulge-turn technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const v=qd(Q(360),q.v); return nice(v)&&S4_r29nav10(v)&&qf(v)<=999?{}:null; },
  ()=>'that is how fast the bulge swings an orbit’s rising crossing round the pole: find how many days the crossing takes to go once round, 360°',
  (p,x)=>qd(Q(360),x),
  (p,x)=>V_r29nav10(qd(Q(360),x),[[qd(Q(180),x),'half a turn is taken as once round'],[qm(Q(360),x),'360 is multiplied by the rate'],[qd(Q(365),x),'the days of a year are used for the degrees of a turn']]));
//@src
S('29·nav10.s_period','29·nav10','minutes','a satellite’s period',()=>{ const n=pk([90,96,100,120,180,720]), w=pk(WHO); return {v:Q(n),story:w+' tracks a satellite from '+AT()+': it goes once round the earth every '+n+' minutes.'}; });
S('29·nav10.s_swing','29·nav10','degrees a day','an orbit’s slow swing',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' fits a satellite’s orbit week by week at '+AT()+': its rising crossing swings round the pole '+n+' degrees a day.'}; });
