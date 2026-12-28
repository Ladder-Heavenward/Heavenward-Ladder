/* 13·eng10 How Does Heat Decide What a Material Becomes? (engineering, rung 13). Techniques: outrun, rate-bar, slow-band, seed, flux,
   pressure. Numbers only from the page: 800 °C to 200 in 3 s (−200 °C a second) or 600 s (−1); plain steel's band 700 to 500 °C, change
   time about 5 s, least rate 200 ÷ 5 = 40 °C a second; the rate bar's points 2, 5, 10, 20, 40, 80 mm at 1, 2.5, about 7, about 17, 40,
   100 s in a 200° band, plain steel 5 s, the other 50 s; glass band 550 to 500 °C, lag 20 s, 2 °C a second to a 40° gap, 0.05 to 1°,
   50 ÷ 0.05 = 1000 s; 0.05 g of sugar an hour on each square centimetre of seed, 2 and 200 cm², 300 g in 30 h; a seal lasting 1000 h
   at 100 °C and 250 h at 120 °C, 200 h and 50 h using two fifths. Other widths, times, lags and surfaces are cases.
   No link: the flux technique has no amounts on the page (what a flux holds and the rate its skin forms are not given); the pressure
   technique's flash share is 84 ÷ 2260, not a small exact fraction (its life-by-legs sum is linked). */
//@nl
const W3_r13eng10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pressure: life used leg by leg, each leg's hours over the life at its temperature */
nl('13·eng10.life',{cite:'the pressure technique',mk:()=>({}),
  say:(p,x,nm)=>'a seal lasts 1000 hours at 100 °C and 250 hours at 120 °C, and each leg uses its hours over the life at its own heat; give the hours at 120 °C that use as much of its life as '+nm+' hours at 100 °C',
  f:x=>qpos(x)&&x.q<=3&&qlt(x,Q(3000))?qm(x,Q(1,4)):null,
  w:x=>W3_r13eng10(qm(x,Q(1,4)),[['the lives are turned over, so the hotter hours are taken to last longer',qm(x,Q(4))],['an hour is taken to use the same life at any heat',x],['the life at the average heat, 625 hours, is used',qm(x,Q(5,8))],['the hotter life is taken off the cooler, 750 hours',qm(x,Q(3,4))]]),
  ln:(x,p,r)=>qs(x)+' × 250 ÷ 1000 = '+r});
/* rate-bar: the deepest point of the bar that comes out hard, where the time in the band is less than the change time */
const BAR_r13eng10=[[2,Q(1)],[5,Q(5,2)],[10,Q(7)],[20,Q(17)],[40,Q(40)],[80,Q(100)]];
nl('13·eng10.bar',{cite:'the rate-bar technique',mk:()=>({}),
  say:(p,x,nm)=>'a rate bar sprayed at one end has points 2, 5, 10, 20, 40 and 80 mm along that spend about 1, 2.5, 7, 17, 40 and 100 seconds in a 200° setting band; a steel whose change needs '+nm+' seconds is hard where its time in the band is less than that: give the deepest of those points that comes out hard, in mm',
  f:x=>{ if(!qpos(x)||!qlt(Q(1),x)||qlt(Q(150),x)) return null; let d=null; BAR_r13eng10.forEach(([m,t])=>{ if(qlt(t,x)) d=m; }); return d?Q(d):null; },
  w:x=>{ let i=-1; BAR_r13eng10.forEach(([m,t],j)=>{ if(qlt(t,x)) i=j; }); const B=BAR_r13eng10; return W3_r13eng10(Q(B[i][0]),[['the first point that stays soft is read',i+1<B.length?Q(B[i+1][0]):null],['the point before the last hard one is read',i>0?Q(B[i-1][0]):null],['a quench is taken to harden the bar right through',Q(80)],['the seconds are read as millimetres',x]]); },
  ln:(x,p,r)=>'the deepest point whose time in the band is under '+qs(x)+' s is at '+r+' mm'});
sd('13·eng10.times','13·eng10','change times and hours run',()=>pick([pick([2,3,5,8,10,20,30,50,60]),pick([25,50,75,100,125])]));
//@st
const SI_r13eng10=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13eng10=(v,u)=>u?SI_r13eng10(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13eng10=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng10(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r13eng10=[0,-9,0];
SING['degrees of cooling a second']='degree of cooling a second';
/* outrun: a setting band's width to the least cooling rate that traps the change, the width over the change time */
T('13·eng10.trap','13·eng10','degrees','degrees of cooling a second','the outrun technique',
  q=>{ const t=pk([2,4,5,10,20,50].filter(t=>qf(q.v)<=400&&OK_r13eng10(qd(q.v,Q(t))))); return t?{t}:null; },
  p=>'that is the width of a setting band, the span of temperature where a material’s change runs, and the change needs about '+p.t+' seconds in the band to finish: find the least cooling rate that traps it, in degrees a second',
  (p,x)=>qd(x,Q(p.t)),
  (p,x)=>V3_r13eng10(qd(x,Q(p.t)),[[qd(Q(p.t),x),'the change time is divided by the width, and the units fail'],[qm(x,Q(p.t)),'the width is multiplied by the change time'],[qd(x,Q(2*p.t)),'half the band is taken']]));
/* outrun: a cooling rate to the time spent in a band of W degrees, the width over the rate */
T('13·eng10.band','13·eng10','degrees of cooling a second','seconds','the outrun technique',
  (q,c)=>{ const W=pk([200,50,100,150].filter(W=>OK_r13eng10(qd(Q(W),q.v),S_r13eng10))); return W?{W}:null; },
  p=>'that is how fast a part cools through a setting band '+p.W+' degrees wide: find its time in the band, in seconds',
  (p,x)=>qd(Q(p.W),x),
  (p,x)=>V3_r13eng10(qd(Q(p.W),x),[[qd(x,Q(p.W)),'the rate is divided by the width'],[qm(x,Q(p.W)),'the rate is multiplied by the width'],[qd(Q(p.W,2),x),'half the band is taken']],S_r13eng10));
/* outrun: the time a part takes to cool across a span to its cooling rate, the span over the time */
T('13·eng10.rate','13·eng10','seconds','degrees of cooling a second','the outrun technique',
  (q,c)=>{ const F=pk([[600,'from 800 down to 200 °C, a steel tip in water or air'],[300,'from 800 down to 500 °C, a steel tip'],[200,'from 700 down to 500 °C, across plain steel’s setting band'],[50,'from 550 down to 500 °C, across a glass’s setting band']].filter(F=>qf(q.v)<=2000&&OK_r13eng10(qd(Q(F[0]),q.v))&&qf(qd(Q(F[0]),q.v))<=1000)); return F?{F:F[0],t:F[1]}:null; },
  p=>'that is how long a part takes to cool '+p.t+'; the slope of its temperature against time, taken as one straight piece, is its cooling rate: find that rate, in degrees a second',
  (p,x)=>qd(Q(p.F),x),
  (p,x)=>V3_r13eng10(qd(Q(p.F),x),[[qd(x,Q(p.F)),'the time is divided by the fall'],[qm(x,Q(p.F)),'the fall is multiplied by the time'],[qd(Q(800),x),'the starting temperature is taken as the fall']]));
/* slow-band: the cooling rate through the band to the gap between face and middle, the rate times the lag */
T('13·eng10.gap','13·eng10','degrees of cooling a second','degrees','the slow-band technique',
  q=>{ const l=pk([20,10,30,40,60].filter(l=>OK_r13eng10(qm(q.v,Q(l)))&&qf(q.v)*l<=300)); return l?{l}:null; },
  p=>'that is how fast the face of a thick glass part cools through its setting band, and its middle reaches each temperature about '+p.l+' seconds after the face: find the gap between face and middle while both cool at that rate, in degrees',
  (p,x)=>qm(x,Q(p.l)),
  (p,x)=>V3_r13eng10(qm(x,Q(p.l)),[[qd(x,Q(p.l)),'the rate is divided by the lag'],[qd(Q(p.l),x),'the lag is divided by the rate'],[qm(x,Q(2*p.l)),'the lag is counted on both sides of the wall']]));
/* seed: extra sugar in a syrup to the hours it takes to come out, mass over 0.05 g an hour a square centimetre of seed */
T('13·eng10.seed','13·eng10','grams','hours','the seed technique',
  q=>{ const A=pk([2,20,50,100,200,40].filter(A=>qf(q.v)<=2000&&OK_r13eng10(qm(q.v,Q(20,A))))); return A?{A}:null; },
  p=>'that is the extra sugar a cooled syrup holds beyond what it should, and seed crystals with '+p.A+' square centimetres of surface are hung in it, each square centimetre taking about 0.05 grams an hour: find the time for it to come out, in hours',
  (p,x)=>qm(x,Q(20,p.A)),
  (p,x)=>V3_r13eng10(qm(x,Q(20,p.A)),[[qm(x,Q(p.A,20)),'the sugar is multiplied by the rate, not divided'],[qd(x,Q(p.A)),'the 0.05 grams an hour is left out'],[qm(x,Q(2,p.A)),'0.05 is read as 0.5']]));
//@src
S('13·eng10.s_band','13·eng10','degrees','a setting band off a sheet',()=>{ const c=pk([[200,'a plain steel changes from 700 down to 500 °C'],[50,'a common glass stiffens from 550 down to 500 °C'],[100,'an alloy changes from 600 down to 500 °C']]), w=pk(WHO); return {v:Q(c[0]),story:w+' reads from a maker’s sheet at '+AT()+' that '+c[1]+': a setting band '+c[0]+' degrees wide.'}; });
S('13·eng10.s_cool','13·eng10','degrees of cooling a second','a part cooling',()=>{ const c=pk([[2,'a thick glass jar cooling in open air'],[1,'a steel tip cooling in air'],[5,'a casting cooling in a draught'],[3,'a glass bowl cooling on a bench']]), w=pk(WHO); return {v:Q(c[0]),story:w+' watches '+c[1]+' at '+AT()+': it cools '+c[0]+' degree'+(c[0]===1?'':'s')+' a second through its setting band.'}; });
S('13·eng10.s_syrup','13·eng10','grams','sugar held over in a syrup',()=>{ const n=pk([100,200,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' cools a hot syrup at '+AT()+': it now holds '+n+' grams more sugar than it should.'}; });
