/* 29·econ What Is Interest Worth Between the Stars? (economics, rung 29). Techniques: two-clock, common-clock, same-rate, whose-clock.
   Numbers from the page: two planets at rest with each other, 8 light years apart; a ship at four fifths of light speed takes 10
   years on the planets' clocks and 6 on its own; gamma = 1/√(1 − v²) = 5/3 (29phys1). Other speeds are made-up cases whose gamma
   is exact (three fifths gives 5/4, five thirteenths 13/12, twelve thirteenths 13/5). Crew wages a year are made-up cases.
   No link: the common-clock technique's least arrival price p e^(rT) and the whose-clock spoilage e^(−δT/γ) are not exact amounts
   (the page's own are 164.9 and 135.0, rounded); the same-rate technique says two rates come to one value and gives no number. */
//@nl
const W_r29econ=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29econ=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* two-clock: light years between the planets straight to years on the ship's clock, (d ÷ v) ÷ γ, γ = 1 ÷ √(1 − v²) worked by the learner */
const SP_r29econnl=[{v:'four fifths',s:Q(4,5),g:Q(5,3)},{v:'three fifths',s:Q(3,5),g:Q(5,4)},{v:'twelve thirteenths',s:Q(12,13),g:Q(13,5)},{v:'five thirteenths',s:Q(5,13),g:Q(13,12)}];
nl('29·econ.shipyears',{cite:'the two-clock technique',mk:()=>pick(SP_r29econnl),
  say:(p,x,nm)=>'two planets at rest with each other lie '+nm+' light years apart, and a ship crosses at '+p.v+' of light speed; its clock runs slow by γ = 1 ÷ √(1 − v²): give the years that pass on the ship',
  f:(x,p)=>x.p>0?G_r29econ(qd(qd(x,p.s),p.g)):null,
  w:(x,p)=>W_r29econ(qd(qd(x,p.s),p.g),[['the planets’ years are given, the slowing left out',qd(x,p.s)],['the moving clock is taken to run fast, so γ multiplies',qm(qd(x,p.s),p.g)],['the voyage is timed at light speed, distance over c, and then slowed',qd(x,p.g)],['the square root is left out of γ',qm(qd(x,p.s),qsub(Q(1),qm(p.s,p.s)))]]),
  ln:(x,p,r)=>'γ = 1 ÷ √(1 − ('+qs(p.s)+')²) = '+qs(p.g)+'; '+qs(x)+' ÷ '+qs(p.s)+' ÷ '+qs(p.g)+' = '+r});
/* two-clock: the years the crew are spared, T − T/γ, for a voyage of T years on the planets' clocks */
nl('29·econ.gap',{cite:'the two-clock technique',mk:()=>pick([{v:'four fifths',g:Q(5,3)},{v:'three fifths',g:Q(5,4)}]),
  say:(p,x,nm)=>'a voyage between two planets at rest with each other lasts '+nm+' years on the planets’ clocks, on a ship at '+p.v+' of light speed, whose clock runs slow by γ = '+qs(p.g)+'; give how many years fewer pass on the ship',
  f:(x,p)=>x.p>0?G_r29econ(qsub(x,qd(x,p.g))):null,
  w:(x,p)=>W_r29econ(qsub(x,qd(x,p.g)),[['the ship’s own years are given, not the gap',qd(x,p.g)],['the planets’ years are multiplied by γ and the gap taken from that',qsub(qm(x,p.g),x)],['the gap is taken as the planets’ years over γ less 1',qd(x,qsub(p.g,Q(1)))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+' ÷ '+qs(p.g)+' = '+r});
sd('29·econ.speeds','29·econ','distances in light years and voyage years',()=>pick([Q(8),Q(4),Q(12),Q(10),Q(15),Q(20),Q(5),Q(6),Q(13)]));
//@st
const SI_r29econ=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r29econ=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r29econ(v);
const V_r29econ=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29econ(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SP_r29econ=[['four fifths',Q(4,5),Q(5,3)],['three fifths',Q(3,5),Q(5,4)],['twelve thirteenths',Q(12,13),Q(13,5)],['five thirteenths',Q(5,13),Q(13,12)]];
SING['light years']='light year';
/* two-clock: light years between the planets to years on the planets' clocks, T = distance ÷ speed */
const WV_r29econ=(x,c)=>V_r29econ(qd(x,c[1]),[[x,'the voyage is timed at light speed, distance over c'],[qm(x,c[1]),'the distance is multiplied by the speed share'],[qd(qd(x,c[1]),c[2]),'the ship’s clock is read, though the planets’ clocks are asked for']]);
T('29·econ.voyage','29·econ','light years','years','the two-clock technique',
  q=>{ const c=pk(SP_r29econ.filter(c=>OK_r29econ(qd(q.v,c[1]))&&WV_r29econ(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the distance between two planets at rest with each other, and a ship crosses it at '+p.c[0]+' of light speed; the voyage lasts the distance over the speed on the planets’ clocks: find that in years',
  (p,x)=>qd(x,p.c[1]),
  (p,x)=>WV_r29econ(x,p.c));
/* two-clock: years on the planets' clocks to years on the ship's, τ = T ÷ γ */
const WS_r29econ=(x,c)=>V_r29econ(qd(x,c[2]),[[qm(x,c[2]),'the moving clock is taken to run fast, so γ multiplies'],[x,'one clock is used for both'],[qm(x,c[1]),'the speed share is taken as the slowing factor']]);
T('29·econ.ship','29·econ','years','years','the two-clock technique',
  (q,c0)=>{ const c=pk(SP_r29econ.filter(c=>OK_r29econ(qd(q.v,c[2]))&&WS_r29econ(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is how long a voyage between two planets at rest with each other lasts on the planets’ clocks; the ship runs at '+p.c[0]+' of light speed, so its clock runs slow by γ = '+qs(p.c[2])+': find the years that pass on the ship',
  (p,x)=>qd(x,p.c[2]),
  (p,x)=>WS_r29econ(x,p.c));
/* whose-clock: years on the planets' clocks to the crew's wages, which run on the ship's clock */
const WW_r29econ=(x,c,w)=>V_r29econ(qm(qd(x,c[2]),Q(w)),[[qm(x,Q(w)),'the wages are run on the planets’ clock, as interest is'],[qm(qm(x,c[2]),Q(w)),'the moving clock is taken to run fast'],[qm(qm(x,c[1]),Q(w)),'the speed share is taken as the slowing factor']]);
T('29·econ.wages','29·econ','years','thousand dollars','the whose-clock technique',
  (q,c0)=>{ const o=[]; SP_r29econ.forEach(c=>[20,30,40,50,60].forEach(w=>{ if(OK_r29econ(qm(qd(q.v,c[2]),Q(w)))&&WW_r29econ(q.v,c,w).length===3) o.push({c,w}); })); return pk(o)||null; },
  p=>'that is how long a voyage between two planets lasts on the planets’ clocks, on a ship at '+p.c[0]+' of light speed whose clock runs slow by γ = '+qs(p.c[2])+'; the crew are paid '+p.w+' thousand dollars a year of their own time: find the wages for the voyage in thousand dollars',
  (p,x)=>qm(qd(x,p.c[2]),Q(p.w)),
  (p,x)=>WW_r29econ(x,p.c,p.w));
//@src
S('29·econ.s_route','29·econ','light years','a trade route between two planets',()=>{ const n=pk([3,4,6,8,8,12,15,20,24]), w=pk(WHO); return {v:Q(n),story:w+' reads a star chart for a trade game at '+AT()+': two planets at rest with each other lie '+n+' light years apart.'}; });
