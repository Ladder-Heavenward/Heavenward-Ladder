/* 33·chme How Does a Change Soak Into a Slab, a Liquid Film or a Column? (chemical engineering, rung 33). Techniques: one-temperature,
   lagging-middle, fresh-surface, random-renewal, band-spreading, loaded-column.
   Numbers from the page: a steel bead 3 mm across, V/A = r/3 = 0.5 mm, steel 8000 kg a cubic metre and 500 J a kg a kelvin,
   film 100 W a square metre a kelvin, τ = ρcV/(hA) = 20 s, 3τ = 60 s to show 95%; a sheet twice as thick takes four times as long;
   k grows with the root of D (D_B = 0.64 D_A gives k_B = 0.8 k_A) and falls with the root of the exposure; σ_t = t_R/√N
   (20 min, 5000 plates); bands parted when their centres are four widths apart; load ≲ gap − 4σ_t (1.5 − 1.1 = 0.4 min).
   Other bead sizes, films, retention times and gaps are cases.
   No link: the lagging-middle chart reading needs ln 12.7 and π; the skin ratio itself comes out a few thousandths, past what a card shows. */
//@nl
const W_r33chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33chme=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* random-renewal: a transfer speed measured for one gas scaled to another by the root of their spreading rates */
nl('33·chme.gas',{cite:'the random-renewal technique',mk:()=>pick([{r:'4',s:Q(2)},{r:'9',s:Q(3)},{r:'1/4',s:Q(1,2)},{r:'9/4',s:Q(3,2)},{r:'16/9',s:Q(4,3)},{r:'0.64',s:Q(4,5)}]),
  say:(p,x,nm)=>'one gas has a transfer number of '+nm+' in a stirred vessel, and a second gas spreads through the liquid '+p.r+' times as fast; give the second gas’s transfer number in the same vessel, same stirring',
  f:(x,p)=>x.p>0?G_r33chme(qm(x,p.s)):null,
  w:(x,p)=>W_r33chme(qm(x,p.s),[['the still-film picture is used, so the number grows with D itself',qm(x,qm(p.s,p.s))],['the ratio is turned over',qd(x,p.s)],['the spreading rates are taken not to matter',x],['the root is doubled instead of taken',qm(x,qm(Q(2),qm(p.s,p.s)))]]),
  ln:(x,p,r)=>'k_B = k_A √(D_B/D_A) = '+qs(x)+' · √'+p.r+' = '+qs(x)+' · '+qs(p.s)+' = '+r});
/* fresh-surface: the average transfer speed falls as the root of the exposure */
nl('33·chme.expose',{cite:'the fresh-surface technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'a liquid surface that lives a short while before mixing back has an average transfer speed of '+nm+' (any one unit); the exposure is made '+(p.m*p.m)+' times as long, all else the same: give the new average speed',
  f:(x,p)=>x.p>0?G_r33chme(qd(x,Q(p.m))):null,
  w:(x,p)=>W_r33chme(qd(x,Q(p.m)),[['the speed is divided by the exposure itself, not its root',qd(x,Q(p.m*p.m))],['a longer exposure is taken to soak in more each second',qm(x,Q(p.m))],['the exposure is taken not to matter, as in the still-film picture',x]]),
  ln:(x,p,r)=>'k ∝ 1/√t_e: '+qs(x)+' ÷ √'+(p.m*p.m)+' = '+qs(x)+' ÷ '+p.m+' = '+r});
/* band-spreading: a band's width in time from its time in the column and the count of plates, σ_t = t_R/√N */
nl('33·chme.width',{cite:'the band-spreading technique',mk:()=>({t:pick([12,20,24,30,36,60])}),
  say:(p,x,nm)=>'a column’s count of plates is the square of '+nm+', and a band leaves it '+p.t+' minutes after it went in; give the band’s width in time, in minutes',
  f:(x,p)=>{ const s=wh(x); return s&&s>=2&&s<=60?G_r33chme(Q(p.t,s)):null; },
  w:(x,p)=>{ const s=wh(x); return W_r33chme(Q(p.t,s),[['the time is divided by the plates, not their root',Q(p.t,s*s)],['four widths, the parting gap, is given as one',Q(4*p.t,s)],['the root is multiplied, not divided',Q(p.t*s)],['the time is halved by the root, as if the band spread both ways',Q(p.t,2*s)]]); },
  ln:(x,p,r)=>'σ_t = t_R/√N = '+p.t+' ÷ √('+qs(x)+'²) = '+p.t+' ÷ '+qs(x)+' = '+r});
/* band-spreading: a longer column parts better only as the root of its length */
nl('33·chme.longer',{cite:'the band-spreading technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'two bands leave a column with their centres '+nm+' widths apart; the column is made '+(p.m*p.m)+' times as long, the same beads and flow: give how many of the new widths now stand between their centres',
  f:(x,p)=>x.p>0?G_r33chme(qm(x,Q(p.m))):null,
  w:(x,p)=>W_r33chme(qm(x,Q(p.m)),[['the parting is taken to grow in step with the length',qm(x,Q(p.m*p.m))],['the widths are taken to grow faster than the gap',qd(x,Q(p.m))],['the length is taken not to matter',x]]),
  ln:(x,p,r)=>'gap ∝ L, width ∝ √L: '+qs(x)+' · √'+(p.m*p.m)+' = '+r});
/* loaded-column: the longest slug of feed before neighbouring bands touch, gap less four widths */
nl('33·chme.load',{cite:'the loaded-column technique',mk:()=>({s:pick([Q(1,4),Q(1,2),Q(1,3),Q(1),Q(3,4)])}),
  say:(p,x,nm)=>'two bands in a production column have centres '+nm+' minutes apart, and each band has a width in time of '+qs(p.s)+' minute'+(p.s.p<=p.s.q?'':'s')+' from spreading alone; give the longest load time, in minutes, before neighbouring bands just touch at the outlet',
  f:(x,p)=>{ const r=qsub(x,qm(Q(4),p.s)); return r.p>0?G_r33chme(r):null; },
  w:(x,p)=>W_r33chme(qsub(x,qm(Q(4),p.s)),[['only one width is taken off',qsub(x,p.s)],['the band’s four widths are added to the gap',qa(x,qm(Q(4),p.s))],['two widths are taken off, half a band each side',qsub(x,qm(Q(2),p.s))]]),
  ln:(x,p,r)=>'t_load ≲ gap − 4σ_t = '+qs(x)+' − 4 · '+qs(p.s)+' = '+r});
sd('33·chme.counts','33·chme','plates, widths apart and transfer numbers',()=>pick([pick([4,9,16,25,36,100,400,900]),pick([2,3,4,6,8,12]),pick([Q(3,2),Q(5,2),Q(1,2),Q(4)])]));
//@st
const D_r33chme=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r33chme=(r,ws)=>nice(r)&&D_r33chme(r)&&ws.every(w=>nice(w)&&D_r33chme(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]);
/* one-temperature: a steel bead's diameter in mm to its lag τ = ρcV/(hA), with V/A = d/6 for a ball: τ = 2000d/(3h) seconds */
const F_r33chme_tau=(p,x)=>qm(x,Q(2000,3*p.h)), W_r33chme_tau=(p,x)=>[[qm(x,Q(2000,p.h)),'V/A is taken as the radius, not a third of it'],[qm(x,Q(4000,3*p.h)),'the diameter is used where the radius belongs'],[qm(x,Q(4000,p.h)),'V/A is taken as the whole diameter']];
T('33·chme.tau','33·chme','millimetres','seconds','the one-temperature technique',
  q=>{ const h=pk([50,100,200,400,500].filter(h=>{ const p={h}; return qf(q.v)>=1&&qf(q.v)<=12&&OK_r33chme(F_r33chme_tau(p,q.v),W_r33chme_tau(p,q.v).map(a=>a[0])); })); return h?{h}:null; },
  p=>'that is the diameter of a steel thermometer bead, steel holding 8000 kg a cubic metre and 500 joules a kilogram a kelvin, in a gas film of '+p.h+' watts a square metre a kelvin; a ball’s volume over its skin is a third of its radius, and its lag is τ = ρcV/(hA): find τ in seconds',
  F_r33chme_tau, W_r33chme_tau);
/* one-temperature: the lag τ to the time to show 95% of a step, 3τ since e to the minus 3 is about 0.05 */
const W_r33chme_three=(p,x)=>[[x,'τ itself is taken, which shows only about 63%'],[qm(x,Q(2)),'two lags are taken, which show only about 86%'],[qm(x,Q(20)),'the 5% left is turned over and taken as twenty lags']];
T('33·chme.three','33·chme','seconds','seconds','the one-temperature technique',
  q=>qf(q.v)<=400&&OK_r33chme(qm(q.v,Q(3)),W_r33chme_three({},q.v).map(a=>a[0]))?{}:null,
  ()=>'that is the lag τ of a small body treated as one temperature, whose gap to its surroundings fades as e to the minus t over τ, and e to the minus 3 is about 0.05: find in seconds how long it takes to show 95% of a step',
  (p,x)=>qm(x,Q(3)), W_r33chme_three);
/* lagging-middle: a cure time to the cure time of a sheet k times as thick, time growing with the thickness squared */
const W_r33chme_thick=(p,x)=>[[qm(x,p.k),'twice as thick is taken as twice as long'],[qm(x,qm(p.k,qm(p.k,p.k))),'the thickness is cubed'],[qd(x,qm(p.k,p.k)),'the thicker sheet is taken to heat faster']];
T('33·chme.thick','33·chme','minutes','minutes','the lagging-middle technique',
  q=>{ const k=pk([Q(2),Q(3),Q(1,2),Q(3,2)].filter(k=>{ const p={k}, r=qm(q.v,qm(k,k)); return qf(r)<=600&&OK_r33chme(r,W_r33chme_thick(p,q.v).map(a=>a[0])); })); return k?{k}:null; },
  p=>'that is how long the middle of a rubber sheet pressed between hot platens takes to come near the platen temperature; time enters only through κt over the half thickness squared, and a sheet '+(qe(p.k,Q(1,2))?'half':qs(p.k)+' times')+' as thick is pressed: find its time in minutes',
  (p,x)=>qm(x,qm(p.k,p.k)), W_r33chme_thick);
//@src
S('33·chme.s_bead','33·chme','millimetres','a thermometer bead',()=>{ const n=pk([Q(3),Q(6),Q(9),Q(12)]), w=pk(WHO); return {v:n,story:w+' measures the steel tip of a thermometer in a gas line at '+AT()+': it is '+qs(n)+' mm across.'}; });
S('33·chme.s_cure','33·chme','minutes','a cure time',()=>{ const n=pk([8,12,15,16,20,30]), w=pk(WHO); return {v:Q(n),story:w+' times the cure of a rubber sheet in a hot press at '+AT()+': its middle comes near the platen temperature after '+n+' minutes.'}; });
