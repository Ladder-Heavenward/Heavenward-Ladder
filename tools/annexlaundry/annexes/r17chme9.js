/* 17·chme9 How Do Gas, Liquid and Catalyst Meet in One Vessel? (chemical engineering, rung 17). Techniques: series-steps,
   trickle-bed, slurry, mixed-loop, bubble-column, airlift. Numbers only from the page: eases 0.2, 1.0 and 0.5 a second, slownesses
   adding in a row; pace = oil fed an hour over catalyst volume, its reciprocal the time in the bed, a hundredfold cut at pace 2
   becoming a ten-thousandfold cut at pace 1; area over volume six over width (3 mm pellets against grains of 10 µm: 300 times);
   mean stay τ = volume over flow; pressure at the foot 101 kPa plus 9.8 kPa a metre of water; the airlift's push, the gas shares'
   difference times 1000 × 9.8 × height. Other eases, paces, widths, volumes, flows, depths and shares are cases.
   No link: the share still inside a loop, e to the minus t over τ, and the bubble column's ln 5 over 40 are not exact. */
//@nl
const W_r17chme9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* series-steps: the overall ease is one over the sum of the slownesses, one over each ease */
nl('17·chme9.ease',{cite:'the series-steps technique',mk:()=>pick([{b:Q(1),c:Q(1,2)},{b:Q(1,2),c:Q(1)},{b:Q(1),c:Q(1)},{b:Q(1,4),c:Q(1,2)},{b:Q(1,3),c:Q(1)}]),
  say:(p,x,nm)=>'a gas reaches a catalyst in three steps in a row, with eases of '+nm+', '+qs(p.b)+' and '+qs(p.c)+' a second; give the overall ease, in a second',
  f:(x,p)=>{ if(!qpos(x)||x.p>12||x.q>12) return null; const s=qa(qa(qd(Q(1),x),qd(Q(1),p.b)),qd(Q(1),p.c)); return qd(Q(1),s); },
  w:(x,p)=>{ const r=qd(Q(1),qa(qa(qd(Q(1),x),qd(Q(1),p.b)),qd(Q(1),p.c))); const mn=qlt(x,p.b)?(qlt(x,p.c)?x:p.c):(qlt(p.b,p.c)?p.b:p.c); return W_r17chme9(r,[['the eases are added, as for steps side by side',qa(qa(x,p.b),p.c)],['the slownesses are added but not turned back into an ease',qa(qa(qd(Q(1),x),qd(Q(1),p.b)),qd(Q(1),p.c))],['the slowest step’s ease is taken alone',mn],['the eases are averaged',qd(qa(qa(x,p.b),p.c),Q(3))]]); },
  ln:(x,p,r)=>'1/k = 1/'+qs(x)+' + 1/'+qs(p.b)+' + 1/'+qs(p.c)+'; k = '+r});
/* trickle-bed: the oil's time in the bed is one over the pace, and the tenfolds of the exponential cut grow in step with the time */
nl('17·chme9.cut',{cite:'the trickle-bed technique',mk:()=>pick([{t:2,P:2},{t:2,P:1},{t:1,P:2},{t:3,P:2},{t:4,P:1}]),
  say:(p,x,nm)=>'a trickle bed run at a pace of '+p.P+' an hour cuts the sulfur in an oil '+(p.t===1?'tenfold':Math.pow(10,p.t)+'-fold')+', the fall exponential in the oil’s time in the bed; the pace is changed to '+nm+' an hour: give the cut on paper, as a count of tenfolds',
  f:(x,p)=>{ if(!qpos(x)||x.q>4||!qlt(x,Q(13))) return null; const r=qd(Q(p.t*p.P),x); return r.q<=6&&qlt(r,Q(41))&&!qe(x,Q(p.P))?r:null; },
  w:(x,p)=>W_r17chme9(qd(Q(p.t*p.P),x),[['the cut is taken to grow with the pace, not the time',qd(qm(Q(p.t),x),Q(p.P))],['the cut is taken not to change with the pace',p.t],['the tenfolds are taken to grow as the square of the slowing',qm(Q(p.t),qm(qd(Q(p.P),x),qd(Q(p.P),x)))],['the pace is taken as the time in the bed',qm(Q(p.t),x)]]),
  ln:(x,p,r)=>'time in bed 1/'+qs(x)+' h against 1/'+p.P+' h: '+p.t+' × '+p.P+' ÷ '+qs(x)+' = '+r+' tenfolds'});
/* slurry: a sphere's outside area over its volume is six over its width, so grains d µm across have pellet/grain times the area of pellets */
nl('17·chme9.fine',{cite:'the slurry technique',mk:()=>({g:pick([10,20,25,50])}),
  say:(p,x,nm)=>'a slurry uses grains '+p.g+' micrometres across in place of pellets '+nm+' mm across; a sphere’s outside area over its volume is six over its width: give how many times the outside area each litre of catalyst has',
  f:(x,p)=>{ if(!qpos(x)||x.q>4||!qlt(x,Q(20))) return null; const r=qd(qm(x,Q(1000)),Q(p.g)); return r.q===1&&r.p>=2?r:null; },
  w:(x,p)=>W_r17chme9(qd(qm(x,Q(1000)),Q(p.g)),[['the millimetres are taken as micrometres',qd(x,Q(p.g))],['the ratio is squared, as for a face',(()=>{ const r=qd(qm(x,Q(1000)),Q(p.g)); return qm(r,r); })()],['the six is put in on top again',qm(qd(qm(x,Q(1000)),Q(p.g)),Q(6))],['the widths are turned over',qd(Q(p.g),qm(x,Q(1000)))]]),
  ln:(x,p,r)=>'6/'+p.g+' µm over 6/'+qs(x)+' mm = '+qs(x)+' × 1000 ÷ '+p.g+' = '+r});
sd('17·chme9.counts','17·chme9','eases, cuts and widths',()=>pick([Q(1,5),Q(1,2),1,2,10,100,1000,3,Q(3,2),6]));
//@st
const SI_r17chme9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme9=v=>nice(v)&&v.p<=99999*v.q&&SI_r17chme9(v);
const V_r17chme9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme9(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* trickle-bed: the catalyst's volume to the oil fed an hour, times the pace */
T('17·chme9.pace','17·chme9','cubic metres','cubic metres','the trickle-bed technique',
  q=>{ if(!(qf(q.v)<=5000)) return null; const k=pk([Q(2),Q(1),Q(3,2),Q(1,2),Q(3)].filter(k=>OK_r17chme9(qm(q.v,k))&&!qe(k,Q(1)))); return k?{k}:null; },
  p=>'that is the catalyst in a trickle bed run at a pace of '+qs(p.k)+' an hour, the pace being the oil fed each hour over the catalyst’s volume: find the oil it takes each hour, in cubic metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chme9(qm(x,p.k),[[qd(x,p.k),'the volume is divided by the pace'],[x,'the bed is taken to take its own volume an hour'],[qd(Q(1),p.k),'the oil’s time in the bed is given'],[qm(x,qm(p.k,Q(2))),'the gas is counted with the oil']]));
/* mixed-loop: a loop's volume to the mean stay, the volume over the flow */
T('17·chme9.stay','17·chme9','cubic metres','hours','the mixed-loop technique',
  q=>{ if(!(qf(q.v)<=1000)) return null; const f=pk([20,50,40,100,60,25].filter(f=>OK_r17chme9(qd(q.v,Q(f))))); return f?{f}:null; },
  p=>'that is the volume of a loop reactor pumped round far faster than it is fed, so it acts as one well-stirred tank, fed '+p.f+' cubic metres an hour: find the mean stay, the volume over the flow, in hours',
  (p,x)=>qd(x,Q(p.f)),
  (p,x)=>V_r17chme9(qd(x,Q(p.f)),[[qm(x,Q(p.f)),'the volume is multiplied by the flow'],[qd(Q(p.f),x),'the flow is divided by the volume'],[qd(x,Q(p.f*60)),'the flow is taken a minute and the stay given in hours'],[qd(x,Q(2*p.f)),'the mean stay is taken as half, the time for half to leave']]));
/* bubble-column: a column's depth to the pressure at its foot, the open air's 101 kPa plus 9.8 kPa a metre of water */
T('17·chme9.foot','17·chme9','metres','kilopascals','the bubble-column technique',
  (q,c)=>{ const h=qf(q.v); if(!(h>=1&&h<=60)) return null; const v=qa(Q(101),qm(q.v,Q(49,5))); return OK_r17chme9(v)?{}:null; },
  ()=>'that is the depth of water in a tall bubble column, open at the top to air at 101 kPa, and the water adds 1000 × 9.8 pascals, 9.8 kPa, for each metre: find the pressure on a bubble at the foot, in kilopascals',
  (p,x)=>qa(Q(101),qm(x,Q(49,5))),
  (p,x)=>V_r17chme9(qa(Q(101),qm(x,Q(49,5))),[[qm(x,Q(49,5)),'the air above the water is left out'],[qa(Q(101),qm(x,Q(98))),'9.8 is read as 98 kPa a metre'],[qa(Q(101),x),'one kilopascal is taken for each metre'],[qa(Q(101),qm(x,Q(49,10))),'the depth is halved, as if read at the middle']]),{par:1});
/* airlift: the height of the two columns to the push driving the circulation, the gas shares' difference times 9.8 kPa a metre */
T('17·chme9.lift','17·chme9','metres','kilopascals','the airlift technique',
  (q,c)=>{ const h=qf(q.v); if(!(h>=2&&h<=200)) return null; const s=pk([[Q(1,10),Q(2,100)],[Q(1,10),Q(0)],[Q(3,20),Q(1,20)],[Q(1,5),Q(1,20)],[Q(3,20),Q(1,10)]].filter(s=>OK_r17chme9(qm(q.v,qm(qa(s[0],qn(s[1])),Q(49,5)))))); return s?{r:s[0],d:s[1]}:null; },
  p=>'that is the height of an airlift’s riser and downcomer; gas fills '+qs(p.r)+' of the riser and '+(p.d.p===0?'none':qs(p.d))+' of the downcomer, and liquid like water weighs 9.8 kPa a metre: find the push driving the circulation, in kilopascals',
  (p,x)=>qm(x,qm(qa(p.r,qn(p.d)),Q(49,5))),
  (p,x)=>V_r17chme9(qm(x,qm(qa(p.r,qn(p.d)),Q(49,5))),[[qm(x,qm(p.r,Q(49,5))),'the downcomer’s gas is left out'],[qm(x,qm(qa(p.r,p.d),Q(49,5))),'the shares are added'],[qm(x,qm(qa(Q(1),qn(p.r)),Q(49,5))),'the riser’s liquid is weighed, not the difference'],[qm(x,qa(p.r,qn(p.d))),'the 9.8 kPa a metre is left out']]));
//@src
S('17·chme9.s_bed','17·chme9','cubic metres','catalyst in a bed',()=>{ const n=pk([20,40,50,100,60]), w=pk(WHO); return {v:Q(n),story:w+' loads fresh pellets into a diesel cleaner at '+AT()+': '+n+' cubic metres of catalyst.'}; });
S('17·chme9.s_col','17·chme9','metres','a tall column',()=>{ const n=pk([10,20,15,25,30,5]), w=pk(WHO); return {v:Q(n),story:w+' sounds the depth of liquid in a tall column at '+AT()+': '+n+' metres.'}; });
S('17·chme9.s_loop','17·chme9','cubic metres','a loop reactor',()=>{ const n=pk([50,100,80,120,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the volume of a loop reactor off its drawing at '+AT()+': '+n+' cubic metres.'}; });
