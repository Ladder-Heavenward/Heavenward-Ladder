/* 9·aero What Limits a Flight Before It Starts? (jet aircraft, rung 9). Techniques: three-weight, clear-slope, one-engine, runway-code,
   landing-factor, dumping, ice-rate, wait-allowance. Numbers only from the page: landing cap 66 t plus 9 t trip fuel; clear slope 2 percent,
   one in fifty, from 60 m beyond the end (1500 × 2/100 = 30 m); obstacle climb = one-engine climb less 0.8 percent (3.0 − 0.8 = 2.2, over
   5000 m); codes 5 for slush up to 3 mm, 2 for standing water or slush over 3 mm, 3 for wet snow over 3 mm; factors 1.0, 1.3, 1.5, 1.7, 2.0,
   2.6 for codes 6 to 1 (the page's own made-up figures); dump 1 t a minute, hold burning 2.5 t an hour; ice 0.5 g a cubic metre × 100 m a
   second × 0.6, ice 900 kg a cubic metre, 2 mm a minute. Other trip fuels, distances, rates and clouds are made-up cases.
   No link: the wait-allowance technique (read from a printed table and compared; the only sum, taxi plus queue, is a plain addition). */
//@nl
const W3_r09aero=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* runway-code: a third under slush, water or wet snow of a depth in mm to its code */
const RC_r09aero={slush:[5,2],'wet snow':[5,3],'standing water':[5,2]};
nl('9·aero.code',{cite:'the runway-code technique',mk:()=>({k:pick(['slush','wet snow','standing water'])}),
  say:(p,x,nm)=>'a third of a runway lies under '+p.k+' '+nm+' mm deep; a third with up to 3 mm of slush, wet snow or water is code 5, over 3 mm of wet snow code 3, and over 3 mm of slush or standing water code 2: give its code',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?Q(qlt(Q(3),x)?RC_r09aero[p.k][1]:RC_r09aero[p.k][0]):null,
  w:(x,p)=>{ const r=qlt(Q(3),x)?RC_r09aero[p.k][1]:RC_r09aero[p.k][0]; return W3_r09aero(Q(r),[['the third is coded as dry',6],['the depth is left out and the deep row read',RC_r09aero[p.k][1]],['the depth is left out and the shallow row read',RC_r09aero[p.k][0]],['wet snow and water are swapped',p.k==='wet snow'?2:3],['the depth is read as the code',wh(x)!==null&&wh(x)<=6?wh(x):null]]); },
  ln:(x,p,r)=>p.k+' '+qs(x)+' mm is '+(qlt(Q(3),x)?'over':'up to')+' 3 mm: code '+r});
sd('9·aero.depths','9·aero','depths on a runway, in mm',()=>pick([1,2,3,4,5,6,8,10]));
//@st
const V3_r09aero=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>1000||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* three-weight: the landing cap plus the trip fuel caps the take-off weight */
T('9·aero.landcap','9·aero','tonnes','tonnes','the three-weight technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<10||qf(q.v)>600) return null; const f=pk([3,5,9,12,20].filter(f=>f*4<qf(q.v))); return f?{f}:null; },
  p=>'that is an airliner’s landing cap, and the trip will burn '+p.f+' tonnes of fuel, so it lands lighter by that much: find the cap this sets on the take-off weight, in tonnes',
  (p,x)=>qa(x,Q(p.f)),
  (p,x)=>V3_r09aero(qa(x,Q(p.f)),[[x,'the landing cap is taken as the take-off cap'],[qa(x,Q(-p.f)),'the trip fuel is taken away, not added'],[qa(x,Q(2*p.f)),'the trip fuel is counted twice']]),{par:1});
/* clear-slope: distance from the slope's start to the height allowed there, one in fifty */
T('9·aero.slope','9·aero','metres','metres','the clear-slope technique',
  q=>q.v.p>0&&qf(q.v)>=50&&qf(q.v)<=15000&&nice(qd(q.v,Q(50)))?{}:null,
  ()=>'that is how far an object stands from the start of a runway’s clear slope, which rises at 2 percent, one in fifty: find the most height it may stand above the runway’s level, in metres',
  (p,x)=>qd(x,Q(50)),
  (p,x)=>V3_r09aero(qd(x,Q(50)),[[qm(x,Q(2)),'the percent is forgotten, so the distance is doubled'],[qd(x,Q(100)),'2 percent is read as 1 percent'],[qm(x,Q(50)),'the distance is multiplied by fifty, not divided']]));
/* one-engine: one-engine climb in percent, less the 0.8 margin, over d metres to the height gained */
T('9·aero.climb','9·aero','percent','metres','the one-engine technique',
  (q,c)=>{ if(!(qf(q.v)>0.8)||qf(q.v)>10) return null; const d=pk([1000,2000,4000,5000].filter(d=>nice(qm(qa(q.v,Q(-4,5)),Q(d,100))))); return d?{d}:null; },
  p=>'that is an aircraft’s one-engine climb, and obstacles are cleared on the obstacle climb, the one-engine climb less the book’s margin of 0.8 percent: find the height that climb gains over '+p.d.toLocaleString('en-US')+' m, in metres',
  (p,x)=>qm(qa(x,Q(-4,5)),Q(p.d,100)),
  (p,x)=>V3_r09aero(qm(qa(x,Q(-4,5)),Q(p.d,100)),[[qm(x,Q(p.d,100)),'the obstacle is cleared on the one-engine climb, without the margin'],[qm(qa(x,Q(-8,5)),Q(p.d,100)),'the margin is taken off twice'],[qm(qa(x,Q(-4,5)),Q(p.d)),'the percent is forgotten']]));
/* landing-factor: dry landing distance times the factor for the lowest code */
const LF_r09aero={5:Q(13,10),4:Q(3,2),3:Q(17,10),2:Q(2),1:Q(13,5)};
T('9·aero.factor','9·aero','metres','metres','the landing-factor technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<300||qf(q.v)>5000) return null; const k=pk([5,4,3,2,1].filter(k=>nice(qm(q.v,LF_r09aero[k])))); return k?{k}:null; },
  p=>'that is the distance an aircraft at its landing weight needs to stop on a dry runway, and the lowest code of the runway’s three thirds is '+p.k+', for which its book prints a factor of '+qs(LF_r09aero[p.k])+': find the landing distance it needs, in metres',
  (p,x)=>qm(x,LF_r09aero[p.k]),
  (p,x)=>V3_r09aero(qm(x,LF_r09aero[p.k]),[[x,'the dry distance is used on a slippery runway'],[qd(x,LF_r09aero[p.k]),'the dry distance is divided by the factor'],[qm(x,LF_r09aero[p.k===5?4:5]),'the code of a better third is used, not the lowest']]));
/* dumping: tonnes to lose to the minutes to dump them */
T('9·aero.dump','9·aero','tonnes','minutes','the dumping technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const r=pk([Q(1),Q(2),Q(1,2)].filter(r=>nice(qd(q.v,r)))); return r?{r}:null; },
  p=>'that is the fuel an airliner must lose before it lands again, and it dumps '+qs(p.r)+' tonne'+(qf(p.r)<=1?'':'s')+' a minute: find the time to dump it, in minutes',
  (p,x)=>qd(x,p.r),
  (p,x)=>V3_r09aero(qd(x,p.r),[[qm(x,p.r),'the fuel is multiplied by the rate'],[qm(qd(x,p.r),Q(60)),'the rate is taken as tonnes an hour, so the hours are turned into minutes'],[qd(p.r,x),'the rate is divided by the fuel']]));
/* dumping: tonnes to lose to the hours to burn them off in a hold */
T('9·aero.burnoff','9·aero','tonnes','hours','the dumping technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>60) return null; const b=pk([Q(5,2),Q(2),Q(3)].filter(b=>nice(qd(q.v,b)))); return b?{b}:null; },
  p=>'that is the fuel an airliner must lose before it lands again, and going round in a holding pattern it burns '+qs(p.b)+' tonnes an hour: find the time to burn it off, in hours',
  (p,x)=>qd(x,p.b),
  (p,x)=>V3_r09aero(qd(x,p.b),[[qm(x,p.b),'the fuel is multiplied by the burn'],[qd(p.b,x),'the burn is divided by the fuel'],[x,'the fuel is taken to burn at one tonne an hour']]));
/* dumping: the fuel to lose, the weight now less the fuel the way back burns less the landing cap */
T('9·aero.tolose','9·aero','tonnes','tonnes','the dumping technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<20||qf(q.v)>600) return null; const k=pk([[1,20],[1,30],[1,40],[2,50],[1,60],[1,66],[2,62],[2,70],[1,80],[3,100],[2,120],[1,140],[2,160],[2,180],[3,200],[3,250],[3,300],[3,400]].filter(([b,m])=>{ const v=qf(q.v)-b-m; return v>=1&&v<=qf(q.v)/4; })); return k?{b:k[0],m:k[1]}:null; },
  p=>'that is an airliner’s weight when it must turn back; the way back will burn '+p.b+' tonne'+(p.b===1?'':'s')+' of fuel and its landing cap is '+p.m+' tonnes: find the fuel to lose before landing, in tonnes',
  (p,x)=>qa(x,Q(-p.b-p.m)),
  (p,x)=>V3_r09aero(qa(x,Q(-p.b-p.m)),[[qa(x,Q(-p.m)),'the fuel the way back burns is forgotten'],[qa(x,Q(p.b-p.m)),'the fuel the way back burns is added, not taken away'],[qa(x,Q(-p.b)),'the landing cap is forgotten, so all but the fuel back is lost']]),{par:1});
/* ice-rate: minutes in cloud to the thickness of ice on a wing's edge */
const IC_r09aero=[[Q(1,2),100,Q(3,5)],[Q(3,10),100,Q(3,5)],[Q(1,2),150,Q(3,5)],[Q(1,2),100,Q(3,10)],[Q(1,4),120,Q(1,2)]];
T('9·aero.ice','9·aero','minutes','millimetres','the ice-rate technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>60) return null; const c=pk(IC_r09aero.filter(([w,v,s])=>nice(qd(qm(qm(qm(w,Q(v*60)),s),q.v),Q(900))))); return c?{w:c[0],v:c[1],s:c[2]}:null; },
  p=>'that is the time a wing spends in a cloud holding '+qs(p.w)+' g of supercooled water in each cubic metre, meeting the air at '+p.v+' m a second, with '+qs(p.s)+' of the drops in its path striking its edge; the grams laid on each square metre each second are water load times speed times catch share, and ice is 900 kg a cubic metre: find the thickness of ice, in millimetres',
  (p,x)=>qd(qm(qm(qm(p.w,Q(p.v*60)),p.s),x),Q(900)),
  (p,x)=>{ const r=qd(qm(qm(qm(p.w,Q(p.v*60)),p.s),x),Q(900)); return V3_r09aero(r,[[qd(r,Q(60)),'the minutes are taken as seconds'],[qd(r,p.s),'every drop in the path is taken to strike'],[qm(r,Q(1000)),'the kilograms are not turned into grams over the density']]); });
//@src
S('9·aero.s_tow','9·aero','tonnes','an airliner turning back',()=>{ const n=pk([70,74,79,150,230]), w=pk(WHO); return {v:Q(n),story:w+' flies an airliner that took off from '+AT()+' at '+n+' tonnes; ten minutes later the airport ahead closes for fog.'}; });
S('9·aero.s_cap','9·aero','tonnes','a maker’s landing cap',()=>{ const n=pk([50,58,62,66,70,140]), w=pk(WHO); return {v:Q(n),story:w+' reads the maker’s book for an airliner at '+AT()+': its landing cap is '+n+' tonnes.'}; });
S('9·aero.s_mast','9·aero','metres','a mast under the approach',()=>{ const n=pk([900,1000,1500,2000,2500]), w=pk(WHO); return {v:Q(n),story:w+' surveys the ground under a runway’s approach at '+AT()+': a radio mast stands '+n.toLocaleString('en-US')+' m from the start of the clear slope.'}; });
S('9·aero.s_cloud','9·aero','minutes','a climb through icing cloud',()=>{ const n=pk([1,2,3,5,10]), w=pk(WHO); return {v:Q(n),story:w+'’s climb at '+AT()+' passes through a cloud of supercooled drops for '+n+' minute'+(n===1?'':'s')+'.'}; });
