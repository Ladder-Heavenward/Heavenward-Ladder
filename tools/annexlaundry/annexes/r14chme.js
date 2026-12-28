/* 14·chme How Is a Process Pipe Sized, Kept Warm and Watched? (chemical engineering, rung 14). Techniques: best-width, best-speed,
   heat-loss, steam-tracer, self-limiting, balance, pressure-wave, pig. Numbers only from the page: pipe five times pumping at the best width
   (5/n for a power n); double the flow, width times √2 (four times the flow, twice the width); 0.3 W a metre a degree, a tenth more for wind
   and wet, 200 m; circuits of about 50 m; cable 30 − 0.2T against 0.3(T − air); in − out − packing; 100 km, about 1000 m/s;
   sound in steel 5900 m/s, the echo crossing the wall twice; thinning 0.075 mm a year. Other line lengths, losses and rates are cases.
   No link from the steam's own amounts: 2120 kJ a kilogram never gives an exact steam rate from the page's heats, so the steam-tracer
   technique is linked by its circuits. */
//@nl
const W_r14chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||q.q<1||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* best-width: at the best width the pipe's yearly charge is 5/n times the pumping */
nl('14·chme.five',{cite:'the best-width technique',mk:()=>({n:pick([Q(1),Q(1),Q(2),Q(5,4)])}),
  say:(p,x,nm)=>'a line is sized at its best width, where its yearly pumping costs '+nm+' thousand; laid pipe costs grow as the width'+(p.n.p===1&&p.n.q===1?'':' to the power '+qs(p.n))+', and the pumping part falls as one over the width to the fifth: give the pipe’s yearly charge, in thousands',
  f:(x,p)=>qpos(x)&&x.p<=150&&x.q<=4?qm(x,qd(Q(5),p.n)):null,
  w:(x,p)=>W_r14chme(qm(x,qd(Q(5),p.n)),[['the pipe and the pumping are taken to cost the same',x],['the five is put the wrong way round',qd(x,qd(Q(5),p.n))],['the sum is given, not the pipe’s part',qa(x,qm(x,qd(Q(5),p.n)))],['the power of the pipe cost is left out',qm(x,Q(5))]]),
  ln:(x,p,r)=>qs(x)+' · 5/'+qs(p.n)+' = '+r});
/* steam-tracer: a line is split into circuits of about 50 m, each with its own trap */
nl('14·chme.circuits',{cite:'the steam-tracer technique',mk:()=>({}),
  say:(p,x,nm)=>'a steam tracer runs along '+nm+' m of line, and each circuit is kept to about 50 m before its own trap; give the fewest circuits',
  f:x=>{ const n=wh(x); return n!==null&&n>=60&&n<=2000?Q(Math.ceil(n/50)):null; },
  w:x=>{ const n=wh(x), r=Math.ceil(n/50); return W_r14chme(Q(r),[['the last, part-length circuit is dropped',Math.floor(n/50)],['one trap is counted for every two circuits',Math.ceil(n/100)],['a circuit is counted for the trap as well',r+1],['the circuits are taken as 25 m, for steam out and water back',Math.ceil(n/25)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 50, rounded up = '+r});
/* self-limiting: 30 − 0.2T = 0.3(T − air), so T = 60 + 0.6 × air (air above 0 °C) */
nl('14·chme.settle',{cite:'the self-limiting technique',mk:()=>({}),
  say:(p,x,nm)=>'a self-limiting cable gives 30 W a metre at 0 °C, falling by 0.2 W for each degree, and the line loses 0.3 W a metre for each degree above the air, which is at '+nm+' °C; give the temperature, in °C, where the pipe settles',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=30?qa(Q(60),Q(3*n,5)):null; },
  w:x=>{ const n=wh(x); return W_r14chme(qa(Q(60),Q(3*n,5)),[['the air is left out',60],['the air’s degrees are taken with the wrong sign',qa(Q(60),Q(-3*n,5))],['the cable’s fall with warmth is left out',qa(Q(100),Q(n))],['the two rates are added on the wrong side',qa(Q(300),Q(-3*n))]]); },
  ln:(x,p,r)=>'30 − 0.2T = 0.3(T − '+qs(x)+'): 0.5T = 30 + 0.3 · '+qs(x)+', T = '+r});
/* balance: leak = in − out − the line pack's filling rate */
nl('14·chme.leak',{cite:'the balance technique',mk:()=>({k:pick([Q(2),Q(3),Q(4),Q(6),Q(5,2)])}),
  say:(p,x,nm)=>'over an hour a crude line takes in '+nm+' cubic metres more than it delivers, while its line pack, read from its pressures, fills by '+qs(p.k)+' cubic metres: give the leak, in cubic metres an hour',
  f:(x,p)=>qpos(x)&&qlt(p.k,x)&&x.p<=900?qsub(x,p.k):null,
  w:(x,p)=>W_r14chme(qsub(x,p.k),[['the line pack is left out',x],['the packing is added',qa(x,p.k)],['the packing is taken as the leak',p.k]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.k)+' = '+r});
sd('14·chme.counts','14·chme','line lengths, air temperatures and gaps',()=>pick([pick([120,200,240,300,450,1000]),pick([5,10,15,20,25]),pick([5,6,8,10,12]),pick([10,20,30])]));
//@st
const SI_r14chme=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14chme=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r14chme(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r14chme=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14chme(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r14chme=(a,b)=>qa(a,qm(b,Q(-1)));
/* best-speed: a line's best width to the best width for k² times the flow, k times as wide */
T('14·chme.grow','14·chme','millimetres','millimetres','the best-speed technique',
  (q,c)=>{ if(qf(q.v)<10||qf(q.v)>2000) return null; const k=pk([Q(2),Q(3),Q(1,2)].filter(k=>OK_r14chme(qm(q.v,k),[-3,-9,3])&&V_r14chme(qm(q.v,k),[[qm(q.v,qm(k,k)),''],[q.v,''],[qm(q.v,qm(k,qm(k,k))),'']],[-3,-9,3]).length>=2)); return k?{k}:null; },
  p=>'that is the best width of a water line; the plant’s flow becomes '+qs(qm(p.k,p.k))+' times as much, and since the pumping cost grows as the flow cubed the best width grows as the square root of the flow, keeping the best speed: find the new best width in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r14chme(qm(x,p.k),[[qm(x,qm(p.k,p.k)),'the width is taken to grow as the flow'],[x,'a fixed best speed is read as a fixed width'],[qm(x,qm(p.k,qm(p.k,p.k))),'the width is taken to grow as the pumping cost, the flow cubed'],[qd(x,p.k),'the width is shrunk instead of grown']],[-3,-9,3]));
/* heat-loss: the gap between the held temperature and the coldest air to the heat the tracing must give */
T('14·chme.loss','14·chme','degrees','watts','the heat-loss technique',
  (q,c)=>{ if(qf(q.v)<5||qf(q.v)>150) return null; const cs=[];
    for(const k of [Q(3,10),Q(1,5),Q(1,4),Q(2,5)]) for(const L of [50,100,200,300]){ const r=qm(qm(q.v,k),Q(11*L,10)); if(OK_r14chme(r,[0,-9,9])&&V_r14chme(r,[[qm(qm(q.v,k),Q(L)),''],[qm(qm(q.v,k),Q(11,10)),''],[qa(qm(qm(q.v,k),Q(L)),Q(L,10)),'']],[0,-9,9]).length>=2) cs.push({k,L}); }
    return cs.length?pk(cs):null; },
  p=>'that is the gap between the temperature a lagged line must hold and the coldest air; the lagging lets out '+qs(p.k)+' W for each metre of pipe and each degree of gap, with a tenth more for wind and wet, along '+p.L+' m of line: find the heat the tracing must put back, in watts',
  (p,x)=>qm(qm(x,p.k),Q(11*p.L,10)),
  (p,x)=>V_r14chme(qm(qm(x,p.k),Q(11*p.L,10)),[[qm(qm(x,p.k),Q(p.L)),'the tenth for wind and wet is left out'],[qm(qm(x,p.k),Q(11,10)),'the length is left out: one metre’s loss is given'],[qa(qm(qm(x,p.k),Q(p.L)),Q(p.L,10)),'the tenth is added as a tenth of a watt a metre'],[qm(qm(x,p.k),Q(9*p.L,10)),'the tenth is taken off instead of added']],[0,-9,9]));
/* pressure-wave: the difference of arrival times to the leak's distance from the end that heard it first, (L − a·Δt)/2, a = 1000 m/s */
T('14·chme.wave','14·chme','seconds','kilometres','the pressure-wave technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const L=pk([100,80,120,60,150].filter(L=>qf(q.v)<L&&OK_r14chme(qd(SUB_r14chme(Q(L),q.v),Q(2)),[3,-9,3])&&V_r14chme(qd(SUB_r14chme(Q(L),q.v),Q(2)),[[q.v,''],[qd(qa(Q(L),q.v),Q(2)),''],[SUB_r14chme(Q(L),q.v),'']],[3,-9,3]).length>=2)); return L?{L}:null; },
  p=>'that is the difference between the times a sudden pressure drop from a leak reaches the two ends of a crude line '+p.L+' km long, at about 1000 m/s, a kilometre a second; the leak lies at half of the line’s length less that speed times the difference: find its distance from the end that heard it first, in kilometres',
  (p,x)=>qd(SUB_r14chme(Q(p.L),x),Q(2)),
  (p,x)=>V_r14chme(qd(SUB_r14chme(Q(p.L),x),Q(2)),[[x,'the speed times the difference is taken as the distance'],[qd(qa(Q(p.L),x),Q(2)),'the distance is found from the end that heard it last'],[SUB_r14chme(Q(p.L),x),'the half is left out'],[qd(Q(p.L),Q(2)),'the difference is left out, the leak put at the middle']],[3,-9,3]));
/* pig: an echo's time across the wall and back to the wall's thickness, sound in steel at 5900 m/s, halved */
T('14·chme.echo','14·chme','microseconds','millimetres','the pig technique',
  (q,c)=>{ const r=qm(q.v,Q(59,20)); return qf(q.v)>=1/5&&qf(q.v)<=20&&OK_r14chme(r,[-3,-9,3])&&V_r14chme(r,[[qm(q.v,Q(59,10)),''],[qm(q.v,Q(59,40)),''],[qd(q.v,Q(59,10)),''],[qm(q.v,Q(59,200)),'']],[-3,-9,3]).length>=2?{}:null; },
  ()=>'that is the time between the echoes from the inner and outer faces of a steel pipe wall, read by a wall reader inside the line; sound runs at 5900 metres a second in steel, 5.9 millimetres a microsecond, and crosses the wall twice: find the wall’s thickness in millimetres',
  (p,x)=>qm(x,Q(59,20)),
  (p,x)=>V_r14chme(qm(x,Q(59,20)),[[qm(x,Q(59,10)),'the sound is taken to cross the wall once'],[qm(x,Q(59,40)),'the time is halved twice'],[qd(x,Q(59,10)),'the time is divided by the speed'],[qm(x,Q(59,200)),'the speed is taken in centimetres a microsecond']],[-3,-9,3]));
/* pig: the wall left above the least allowed to the years until it reaches it, at a measured thinning rate */
T('14·chme.life','14·chme','millimetres','years','the pig technique',
  (q,c)=>{ if(qf(q.v)<1/10||qf(q.v)>10) return null; const r=pk([Q(3,40),Q(1,10),Q(1,20),Q(1,8),Q(1,5)].filter(r=>OK_r14chme(qd(q.v,r))&&V_r14chme(qd(q.v,r),[[qm(q.v,r),''],[qd(qa(q.v,Q(6)),r),''],[qd(q.v,qm(r,Q(2))),'']]).length>=2)); return r?{r}:null; },
  p=>'that is how much a spot of pipe wall stands above the least wall its pressure allows; two wall-reader runs show it thinning '+qs(p.r)+' mm a year: find the years until it reaches the least wall',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r14chme(qd(x,p.r),[[qm(x,p.r),'the margin is multiplied by the rate instead of divided'],[qd(qa(x,Q(6)),p.r),'the whole wall is used, the least wall not taken off'],[qd(x,qm(p.r,Q(2))),'the rate is doubled, as if both faces thinned'],[qd(x,qm(p.r,Q(8))),'the thinning between two runs eight years apart is not shared over the years']]));
//@src
S('14·chme.s_echo','14·chme','microseconds','an echo in a pipe wall',()=>{ const n=pk([2,3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' reads a wall reader’s record at '+AT()+': the echoes from a pipe wall’s two faces are '+n+' microseconds apart.'}; });
S('14·chme.s_wave','14·chme','seconds','a pressure drop heard at both ends',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' watches a crude line’s pressure sensors at '+AT()+': a sudden drop reaches one end '+n+' seconds before the other.'}; });
S('14·chme.s_gap','14·chme','degrees','a cold night on a lagged line',()=>{ const n=pk([40,50,60,70]), w=pk(WHO); return {v:Q(n),story:w+' checks a heated oil line at '+AT()+' on a winter night: it must be held '+n+' degrees above the air.'}; });
