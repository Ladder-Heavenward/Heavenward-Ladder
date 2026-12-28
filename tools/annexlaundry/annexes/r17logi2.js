/* 17·logi2 How Far Can Supplies Reach? (logistics, rung 17). Techniques: fixed-ration, store-ahead, daily-ratio, edge-cost,
   reach-score, walk-and-wait. Numbers only from the page: a 90 kg load eaten at 9 kg a day, span 10 days, reach 5 there and back,
   36 kg left at day 3 there and back; n loads reach 1 + 1/3 + … + 1/(2n − 1) spans (4/3 for two), each stretch walked 2n − 1 times,
   coming back as well 1/2 + 1/4 + … + 1/(2n); a load times 0.9 a day, halving every ln 2 over ln(1/ratio) days; 400 head and 4 riders,
   1,600 head and 8; a job's weight halves every ln 2 / 0.05, about 14 minutes; walking 80 m a minute, buses within 640 m, trains within
   960 m, wait half the gap plus 2 minutes (bus) or 0.75 (train), doorstep weight 30 over walk plus wait. Other rations, ratios, gaps
   and halving times are cases. Logs only where exact: days to a delivery in whole halvings; reach weights by whole halvings.
   All techniques linked; the reach score's e^(−βt) is taken by its halving time so the weights stay rational. */
//@nl
const W3_r17logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17logi2=x=>{ let n=wh(x); if(!(n>1)) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1?k:null; };
/* store-ahead: with n loads the first stretch is walked 2n − 1 times */
nl('17·logi2.walks',{cite:'the store-ahead technique',mk:()=>({}),
  say:(p,x,nm)=>'a carrier with '+nm+' full loads at the start moves them all forward in stages, one load at a time, and ends at the far end; give how many times it walks the first stretch',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W3_r17logi2(Q(2*n-1),[['the last walk back is counted, though the carrier stays at the far end',2*n],['each load is taken to cross the stretch once',n],['only the walks forward are counted',n],['one walk back in all is counted',n+1]]); },
  ln:(x,p,r)=>'forward and back for every load but the last: 2 × '+qs(x)+' − 1 = '+r});
/* daily-ratio: a load that halves every h days delivers one x-th of its start after h · log₂ x days */
nl('17·logi2.days',{cite:'the daily-ratio technique',mk:()=>({h:pick([2,3,4,5,7])}),
  say:(p,x,nm)=>'a load multiplied by the same ratio each day halves every '+p.h+' days; its start is '+nm+' times the delivery wanted at the far end: give the most days it can walk and still deliver that much',
  f:(x,p)=>{ const k=L2_r17logi2(x); return k?Q(p.h*k):null; },
  w:(x,p)=>{ const k=L2_r17logi2(x); return W3_r17logi2(Q(p.h*k),[['the halvings are counted, not the days',k],['the ratio is taken as falling like a fixed ration, half the start each halving time',qd(Q(2*p.h*(x.p-1)),x)],['one halving too many is counted',p.h*(k+1)],['the start’s ratio is not logged',p.h*x.p]]); },
  ln:(x,p,r)=>'halvings = log₂ '+qs(x)+' = '+L2_r17logi2(x)+'; '+L2_r17logi2(x)+' × '+p.h+' = '+r});
/* edge-cost: k times the herd needs √k times the riders */
nl('17·logi2.edge',{cite:'the edge-cost technique',mk:()=>pick([{k:4,r:2},{k:9,r:3},{k:16,r:4},{k:25,r:5}]),
  say:(p,x,nm)=>'a herd that bunches up needs '+nm+' rider'+(wh(x)===1?'':'s')+' to keep its edge; give the riders for a herd '+p.k+' times as large at the same crowding',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(n*p.r):null; },
  w:(x,p)=>W3_r17logi2(qm(x,Q(p.r)),[['the riders are taken to grow in step with the herd',qm(x,Q(p.k))],['the edge is taken not to grow',x],['the herd’s factor is halved instead of rooted',qm(x,Q(p.k,2))],['the square root is added, not multiplied',qa(x,Q(p.r))]]),
  ln:(x,p,r)=>'edge goes as √(area): '+qs(x)+' × √'+p.k+' = '+r});
/* reach-score: a destination's part is what is there times a weight halving every h minutes */
nl('17·logi2.score',{cite:'the reach-score technique',mk:()=>{ const h=pick([10,14,15,20]); return {h,m:pick([1,2,3])}; },
  say:(p,x,nm)=>'a job centre holds '+nm+' thousand jobs, '+(p.h*p.m)+' minutes away, and a reach score weights it by a factor that halves every '+p.h+' minutes of travel: give its part of the score, in thousands of jobs',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.pow(2,p.m))):null,
  w:(x,p)=>W3_r17logi2(qd(x,Q(Math.pow(2,p.m))),[['every job is counted in full',x],['the halvings are multiplied, not the halves',qd(x,Q(2*p.m))],['the weight is taken as one over one more than the halvings',qd(x,Q(p.m+1))],['one halving too many is counted',qd(x,Q(Math.pow(2,p.m+1)))]]),
  ln:(x,p,r)=>(p.h*p.m)+' minutes is '+p.m+' halving'+(p.m===1?'':'s')+': '+qs(x)+' × (1/2)'+['','','²','³'][p.m]+' = '+r});
/* walk-and-wait: doorstep weight 30 over walk + half the gap + 2 minutes */
const DW_r17logi2=(x,p)=>{ const n=wh(x); if(!(n>=2)||n>60) return null; return qd(Q(30),qa(Q(p.k+2),Q(n,2))); };
nl('17·logi2.door',{cite:'the walk-and-wait technique',mk:()=>({k:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'a bus route runs every '+nm+' minutes, its stop a '+p.k+'-minute walk away; the wait is half the gap plus 2 minutes for lateness, and the route’s doorstep weight is 30 over the walk plus the wait, in minutes: give the weight',
  f:(x,p)=>DW_r17logi2(x,p),
  w:(x,p)=>{ const r=DW_r17logi2(x,p); if(!r) return []; const n=wh(x); return W3_r17logi2(r,[['the whole gap is taken as the wait',qd(Q(30),Q(p.k+n+2))],['the lateness margin is left out',qd(Q(30),qa(Q(p.k),Q(n,2)))],['the walk is left out',qd(Q(30),qa(Q(2),Q(n,2)))],['the weight is turned over',qd(qa(Q(p.k+2),Q(n,2)),Q(30))]]); },
  ln:(x,p,r)=>'30 ÷ ('+p.k+' + '+qs(x)+'/2 + 2) = '+r});
sd('17·logi2.counts','17·logi2','loads, riders, ratios and gaps',()=>pick([pick([2,3,4,5,6,10]),pick([2,4,8,16,32,64]),pick([4,6,8,10,12,20,30,40,50])]));
//@st
const B_r17logi2=BigInt, PR_r17logi2=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17logi2={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17logi2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17logi2){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17logi2[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17logi2[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17logi2(Math.round(v.p)), d=B_r17logi2(v.q); if(k>=0) n*=B_r17logi2(10)**B_r17logi2(k); else d*=B_r17logi2(10)**B_r17logi2(-k); if(n%d!==B_r17logi2(0)) continue; const t=n/d; if(t>=B_r17logi2(10)&&t<B_r17logi2(10000)) return true; } return false; };
const V_r17logi2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17logi2(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17logi2=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r17logi2(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17logi2=(a,b)=>qa(a,qn(b));
/* fixed-ration: a load to its span in days (one way), or half of it when the carrier must come home on the same load */
const F_r17logi2_span=(p,x)=>qd(x,Q(p.r*(p.b?2:1))),
  W_r17logi2_span=(p,x)=>V_r17logi2(F_r17logi2_span(p,x),[[qm(x,Q(p.r)),'the load is multiplied by the daily ration'],p.b?[qd(x,Q(p.r)),'the walk home is forgotten, so the reach is not halved']:[qd(x,Q(2*p.r)),'the reach is halved, as if the carrier had to come home'],[sub_r17logi2(x,Q(p.r)),'one day’s ration is taken off, not divided into the load'],[qd(x,Q(4*p.r)),'the walk home is allowed for twice']],'days');
T('17·logi2.span','17·logi2','kilograms','days','the fixed-ration technique',
  q=>q.v&&qf(q.v)<=1000?PK_r17logi2([{r:9,b:0},{r:9,b:1},{r:10,b:0},{r:10,b:1},{r:6,b:0},{r:5,b:1},{r:12,b:0},{r:8,b:1}],F_r17logi2_span,W_r17logi2_span,'days',q):null,
  p=>'that is a pack animal’s full load, its own fodder included, and it eats '+p.r+' kg a day from it where there is no grazing'+(p.b?'; it must come home on the same load, so every day out costs two days of fodder: find how many days out it can go':': find its span, the days one load feeds it'),
  F_r17logi2_span,W_r17logi2_span);
/* fixed-ration: the load left after d days, the load less the daily amount times the days */
const F_r17logi2_left=(p,x)=>sub_r17logi2(x,Q(p.r*p.d)),
  W_r17logi2_left=(p,x)=>V_r17logi2(F_r17logi2_left(p,x),[[Q(p.r*p.d),'the fodder eaten is given, not the load left'],[sub_r17logi2(x,Q(2*p.r*p.d)),'every day is counted twice, as if walking home too'],[sub_r17logi2(x,Q(p.r)),'one day’s fodder only is taken off'],[qm(x,Q(p.d,p.d+1)),'the load is taken to fall by a share, not a fixed amount']],'kilograms');
T('17·logi2.left','17·logi2','kilograms','kilograms','the fixed-ration technique',
  q=>{ const cs=[]; for(const r of [5,6,8,9,10,12]) for(const d of [2,3,4,5]) if(qf(q.v)>2*r*d+r&&qf(q.v)<=1000) cs.push({r,d}); return PK_r17logi2(cs,F_r17logi2_left,W_r17logi2_left,'kilograms',q); },
  p=>'that is a carrier’s load, its own fodder included; it eats '+p.r+' kg a day from it and walks '+p.d+' days with no grazing: find the load left, in kilograms',
  F_r17logi2_left,W_r17logi2_left,{par:1});
/* store-ahead: one load's span to the reach of n loads moved forward in stages */
const SA_r17logi2={'2o':[Q(4,3),'1 + 1/3'],'3o':[Q(23,15),'1 + 1/3 + 1/5'],'2b':[Q(3,4),'1/2 + 1/4'],'3b':[Q(11,12),'1/2 + 1/4 + 1/6']};
const F_r17logi2_stage=(p,x)=>qm(x,SA_r17logi2[p.n+p.m][0]),
  W_r17logi2_stage=(p,x)=>V_r17logi2(F_r17logi2_stage(p,x),p.m==='o'?[[qm(x,Q(p.n)),'n loads are taken to reach n spans'],[qm(x,p.n===2?Q(3,2):Q(11,6)),'the stretches are taken as walked 1, 2, 3 … times, not an odd number'],[x,'the stages are taken to gain nothing'],[qm(x,SA_r17logi2[p.n+'b'][0]),'the walk home is allowed for, though the trip is one way']]
    :[[qm(x,Q(p.n,2)),'n loads are taken to reach n spans, halved for the walk home'],[qm(x,SA_r17logi2[p.n+'o'][0]),'the walk home is forgotten'],[qd(x,Q(2)),'only the last load is counted, halved for the walk home'],[qm(x,Q(p.n)),'n loads are taken to reach n spans, the walk home forgotten']],'days');
T('17·logi2.stage','17·logi2','days','days','the store-ahead technique',
  q=>PK_r17logi2([{n:2,m:'o'},{n:3,m:'o'},{n:2,m:'b'},{n:3,m:'b'}],F_r17logi2_stage,W_r17logi2_stage,'days',q),
  p=>'that is the span of one full load, the days it feeds its carrier; with '+p.n+' loads at the start and one carrier moving them forward in stages, each stretch walked once more for every load still to move, the reach is '+SA_r17logi2[p.n+p.m][1]+' spans'+(p.m==='b'?', the carrier coming back as well':', one way')+': find the reach in days',
  F_r17logi2_stage,W_r17logi2_stage);
/* daily-ratio: a load multiplied by the same ratio each day, after d days */
const F_r17logi2_ratio=(p,x)=>{ let v=x; for(let i=0;i<p.d;i++) v=qm(v,p.s); return v; },
  W_r17logi2_ratio=(p,x)=>{ const e=sub_r17logi2(Q(1),p.s); let a=x; for(let i=0;i<p.d;i++) a=qm(a,e); return V_r17logi2(F_r17logi2_ratio(p,x),[[sub_r17logi2(x,qm(Q(p.d),qm(x,e))),'the first day’s loss is taken off every day, like a fixed ration'],[qm(x,p.s),'one day only is counted'],[qm(x,qm(p.s,Q(p.d))),'the ratio is multiplied by the days, not raised to them'],[a,'the share lost each day is kept, not the share left'],[qm(F_r17logi2_ratio({s:p.s,d:p.d},x),p.s),'one day too many is counted']],'kilograms'); };
T('17·logi2.ratio','17·logi2','kilograms','kilograms','the daily-ratio technique',
  q=>{ const cs=[]; for(const s of [Q(1,2),Q(4,5),Q(9,10),Q(3,4)]) for(const d of [2,3]) cs.push({s,d}); return PK_r17logi2(cs,F_r17logi2_ratio,W_r17logi2_ratio,'kilograms',q); },
  p=>'that is a load at the start of a route along which it is multiplied by '+qs(p.s)+' each day, a share of what is left eaten or sold off: find the load after '+p.d+' days, in kilograms',
  F_r17logi2_ratio,W_r17logi2_ratio);
/* walk-and-wait: the walk to a stop to the walk plus the wait, at 80 m a minute, half the gap and a lateness margin */
const F_r17logi2_access=(p,x)=>qa(qd(x,Q(80)),qa(Q(p.g,2),p.l)),
  W_r17logi2_access=(p,x)=>V_r17logi2(F_r17logi2_access(p,x),[[qa(qd(x,Q(80)),qa(Q(p.g),p.l)),'the whole gap is taken as the wait'],[qa(qd(x,Q(80)),Q(p.g,2)),'the lateness margin is left out'],[qd(x,Q(80)),'only the walk is counted'],[qa(qd(x,Q(60)),qa(Q(p.g,2),p.l)),'the walk is taken at a metre a second, 60 m a minute']],'minutes');
T('17·logi2.access','17·logi2','metres','minutes','the walk-and-wait technique',
  q=>{ const bus=[6,8,10,12,15,20].map(g=>({g,l:Q(2),b:1,mx:640})), tr=[10,15,20,30].map(g=>({g,l:Q(3,4),b:0,mx:960})); return PK_r17logi2(bus.concat(tr).filter(c=>qf(q.v)>=40&&qf(q.v)<=c.mx),F_r17logi2_access,W_r17logi2_access,'minutes',q); },
  p=>'that is the walk from a home to a '+(p.b?'bus stop':'station')+' served every '+p.g+' minutes; walking is taken at 80 m a minute, and the wait is half the gap plus '+(p.b?'2 minutes':'three quarters of a minute')+' for lateness: find the walk plus the wait, in minutes',
  F_r17logi2_access,W_r17logi2_access,{par:1});
//@src
S('17·logi2.s_span','17·logi2','days','a load’s span',()=>{ const n=pk([6,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' how long one full load feeds a pack mule crossing dry country: '+n+' days.'}; });
S('17·logi2.s_load','17·logi2','kilograms','a pack mule’s load',()=>{ const n=pk([60,72,80,90,100,120,150]), w=pk(WHO); return {v:Q(n),story:w+' loads a pack mule for dry country at '+AT()+': '+n+' kg, its fodder included.'}; });
S('17·logi2.s_walk','17·logi2','metres','the walk to a stop',()=>{ const n=pk([160,240,320,400,480,560,640]), w=pk(WHO); return {v:Q(n),story:w+' paces the walk from a flat to the nearest bus stop at '+AT()+': '+n+' m.'}; });
