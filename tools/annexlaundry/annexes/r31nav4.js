/* 31·nav4 How Does Sound Map the Sea? (navigation, rung 31). Techniques: sound-channel, more-beacons, delay-map.
   Numbers only from the page: sine over speed kept along a ray; a sphere to 1 km then a band, 20 log₁₀ 10³ + 10 log₁₀ 10³ = 90 against
   120 dB; beacons on a square a kilometre across, circle i less circle 1: 2Bᵢ·X = |Bᵢ|² − rᵢ² + r₁²; XᵀX = (2 1; 1 2); a share of the
   time is the same share of the speed, about 1500 m/s; about 4 m/s a degree. Other ranges, beacon spacings and path times are made-up cases.
   The kept sine itself has no link: speeds near 1500 m/s give ratios such as 37/38 whose fractions no card can show; the band rule
   carries the technique's numbers instead. */
//@nl
const W3_r31nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* delay-map: the shadow of three timings on two boxes, (2 1; 1 2)(u_A, u_B) = (s₁, s₂), first unknown (2s₁ − s₂) ÷ 3 */
nl('31·nav4.box',{cite:'the delay-map technique',mk:()=>({b:pick([20,30,40,50,60,70,80,90])}),
  say:(p,x,nm)=>'three paths cross two boxes, one through the first, one through the second and one through both, and their early arrivals give XᵀX = (2 1; 1 2) and Xᵀd = ('+nm+', '+p.b+') in thousandths of a second; give the first box’s change, the shadow’s first unknown',
  f:(x,p)=>{ const r=qd(qsub(qm(Q(2),x),Q(p.b)),Q(3)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r31nav4(qd(qsub(qm(Q(2),x),Q(p.b)),Q(3)),[['the off-middle 1s are ignored, so the first sum is just halved',qd(x,Q(2))],['the second unknown is given',qd(qsub(qm(Q(2),Q(p.b)),x),Q(3))],['the second sum is added, not taken off',qd(qa(qm(Q(2),x),Q(p.b)),Q(3))],['the grid’s 3 is not divided out',qsub(qm(Q(2),x),Q(p.b))]]),
  ln:(x,p,r)=>'u_A = (2 · '+qs(x)+' − '+p.b+') ÷ 3 = '+r});
/* more-beacons: misses squared and added, the sum the fix makes least */
nl('31·nav4.miss',{cite:'the more-beacons technique',mk:()=>({}),
  say:(p,x,nm)=>'a fix from four beacons misses each of the three straight lines by '+nm+' metres; give the sum of squared misses the fix has made least',
  f:x=>qpos(x)&&qlt(x,Q(19))?qm(Q(3),qm(x,x)):null,
  w:x=>W3_r31nav4(qm(Q(3),qm(x,x)),[['the misses are added before squaring',qm(qm(Q(3),x),qm(Q(3),x))],['the misses are added, not squared',qm(Q(3),x)],['one miss squared is taken as the sum',qm(x,x)]]),
  ln:(x,p,r)=>'3 × '+qs(x)+'² = '+r});
sd('31·nav4.counts','31·nav4','early arrivals and misses',()=>pick([pick([40,50,60,70,80,90,100]),pick([Q(1,2),Q(1,3),1,2,3,4,5])]));
//@st
const SUB_r31nav4=(a,b)=>Q(a.p*b.q-b.p*a.q,a.q*b.q);
const EQ_r31nav4=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r31nav4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r31nav4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r31nav4(v)||EQ_r31nav4(v,r)||o.some(z=>EQ_r31nav4(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sound-channel: a range in kilometres, a power of ten, to the spreading loss: a sphere to 1 km (60 dB), then a band, 10 log₁₀ of the rest */
const W_r31nav4_loss=(p,x)=>V3_r31nav4(Q(60+10*p.k),[[Q(60+20*p.k),'the sphere’s 20 log₁₀ r is kept all the way, as in open water'],[Q(10*(p.k+3)),'the band’s 10 log₁₀ r is used from the start'],[Q(20*p.k),'the range is put into 20 log₁₀ r in kilometres, not metres'],[Q(60),'the band is taken to lose nothing']]);
T('31·nav4.loss','31·nav4','kilometres','decibels','the sound-channel technique',
  (q,c)=>{ const k=[1,10,100,1000,10000].indexOf(q.v.q===1?q.v.p:0); return k>0&&W_r31nav4_loss({k},q.v).length===3?{k}:null; },
  p=>'that is how far a low tone runs held in the sea’s sound channel, which is about a kilometre thick; it spreads over a sphere for the first kilometre, losing 20 log₁₀ 1000 = 60 decibels, and then over a band, losing 10 log₁₀ of the range over a kilometre: find the whole spreading loss in decibels',
  (p,x)=>Q(60+10*p.k),W_r31nav4_loss);
/* more-beacons: a level range to one beacon and the range to a second beacon L metres east give the craft's east place */
const E_r31nav4=(L,r1,r2)=>qd(qa(SUB_r31nav4(Q(L*L),Q(r2*r2)),Q(r1*r1)),Q(2*L));
const W_r31nav4_east=(p,x)=>{ const r=E_r31nav4(p.L,x.p,p.r2); return V3_r31nav4(r,[[SUB_r31nav4(Q(p.L),r),'the two ranges are swapped, which gives the distance from the second beacon'],[qm(r,Q(2)),'the 2 of 2Bᵢ·X is left out'],[qd(SUB_r31nav4(Q(x.p*x.p),Q(p.r2*p.r2)),Q(2*p.L)),'|Bᵢ|², the beacon’s own squared distance, is left out'],[qd(qa(SUB_r31nav4(Q(p.L*p.L),Q(p.r2*p.r2)),Q(x.p*x.p)),Q(p.L)),'the circles are divided by L, not 2L']]); };
T('31·nav4.east','31·nav4','metres','metres','the more-beacons technique',
  (q,c)=>{ if(q.v.q!==1) return null; const r1=q.v.p; if(r1<20||r1>900) return null; const m=[];
    for(const L of [100,200,300,400,500,600,800,1000]) for(let e=1;e<r1&&e<L;e++){ const s=L*L+r1*r1-2*L*e; const r2=Math.round(Math.sqrt(s)); if(r2*r2===s&&r2>0&&r2!==r1) m.push({L,r2}); }
    const o=pk(m.filter(o=>W_r31nav4_east(o,q.v).length===3)); return o||null; },
  p=>'that is the level range from a robot to a seabed beacon taken as the origin, and a second beacon '+p.L+' metres east of it reads a level range of '+p.r2+' metres; one circle taken from the other leaves the straight line 2Lx = L² − r₂² + r₁²: find how far east of the first beacon the robot is, in metres',
  (p,x)=>E_r31nav4(p.L,x.p,p.r2),W_r31nav4_east);
/* delay-map: milliseconds early over a path of t seconds to the change in the speed of sound, a share of the time the same share of 1500 m/s */
const W_r31nav4_dc=(p,x)=>V3_r31nav4(qm(x,Q(3,2*p.t)),[[qm(x,Q(1500,p.t)),'the milliseconds are not turned into seconds'],[qd(x,Q(p.t)),'the share of the time is given, not the share of the speed'],[qm(x,Q(2*p.t,3000)),'the share is turned over, the time over the speed'],[qd(x,Q(1000*p.t)),'the share is left as a share of the time in seconds']]);
T('31·nav4.dc','31·nav4','milliseconds','metres a second','the delay-map technique',
  q=>{ const t=pk([60,100,120,150,200,300].filter(t=>{ const r=qm(q.v,Q(3,2*t)); return nice(r)&&OK_r31nav4(r)&&qf(r)<=5&&W_r31nav4_dc({t},q.v).length===3; })); return t?{t}:null; },
  p=>'that is how early a coded tone now arrives over a path across the sea that sound takes '+p.t+' seconds to run at about 1500 metres a second; a share of the time is the same share of the speed: find how much faster the water now carries sound, in metres a second',
  (p,x)=>qm(x,Q(3,2*p.t)),W_r31nav4_dc);
/* delay-map: a change in the speed of sound to a change in warmth, about 4 m/s a degree */
const W_r31nav4_dT=(p,x)=>V3_r31nav4(qd(x,Q(4)),[[qm(x,Q(4)),'the speed change is multiplied by 4, not divided'],[x,'each metre a second is taken as a degree'],[qd(x,Q(2)),'the 4 is halved']]);
T('31·nav4.warm','31·nav4','metres a second','degrees','the delay-map technique',
  q=>{ const r=qd(q.v,Q(4)); return nice(r)&&OK_r31nav4(r)&&qf(q.v)<=40&&W_r31nav4_dT({},q.v).length===3?{}:null; },
  ()=>'that is how much faster sound runs through a box of sea water than it did; warmer water carries sound faster, about 4 metres a second for each degree: find how much warmer the water is, in degrees',
  (p,x)=>qd(x,Q(4)),W_r31nav4_dT);
//@src
S('31·nav4.s_tone','31·nav4','kilometres','a tone heard far off',()=>{ const n=pk([10,100,1000]), w=pk(WHO); return {v:Q(n),story:w+' hears a low tone at '+AT()+' from a loudspeaker moored '+n.toLocaleString('en-US')+' kilometres away.'}; });
S('31·nav4.s_early','31·nav4','milliseconds','a tone arriving early',()=>{ const n=pk([20,30,40,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' times a coded tone across a patch of ocean at '+AT()+': it arrives '+n+' milliseconds earlier than a year before.'}; });
S('31·nav4.s_range','31·nav4','metres','a range to a beacon',()=>{ const n=pk([300,400,500,600,700,800]), w=pk(WHO); return {v:Q(n),story:w+'’s survey robot near '+AT()+' times a call to a seabed beacon: the level range is '+n+' metres.'}; });
