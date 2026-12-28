/* 17·stat2 Why Measure on a Log Scale? (statistics, rung 17). Techniques: spread-factor, decile, alignment, reciprocal-scale, share.
   Numbers only from the page: the log middle is e to the mean of the logs (for two readings, the root of their product); about 68% of
   readings lie between the middle divided by the spread factor and the middle times it (14.5 mm times or divided by 2.3); the decile
   ratio's log is the gap between the deciles of the logs (6.4 over 0.2 is 32, ln 32 = 5 ln 2); on an alignment chart a straightedge's height halfway is the mean of its end heights and a value c sits at
   height ½ log c, so it reads a product (20 m by 30 m gives 600 m²); 1/T = 1/a + 1/b for two hoses (6 h and 3 h make 2 h);
   a ratio of two parts does not change with the total (2 hours of chores to 6 free). Readings, factors and hours are cases.
   Logs only where exact: ratios that are whole powers of 2, 3 or 10. No new units. */
//@nl
const W3_r17stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its value is positive and showable and three distinct slips survive */
const NL_r17stat2=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const qf_r17stat2=v=>v.p/v.q;
/* spread-factor: the log middle of two readings, one k² times the other, is k times the smaller */
NL_r17stat2('17·stat2.mid',{cite:'the spread-factor technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'two readings that vary by factors are '+nm+' and '+(p.k*p.k)+' times as much; the log middle is e to the mean of their logs: give it',
  f:(x,p)=>qlt(x,Q(300))?qm(x,Q(p.k)):null,
  w:(x,p)=>W3_r17stat2(qm(x,Q(p.k)),[['the ordinary mean is taken',qm(x,Q(1+p.k*p.k,2))],['the mean of the logs is taken as half the larger log, so half the larger reading',qm(x,Q(p.k*p.k,2))],['the factor between them is halved, not rooted',qm(x,Q(p.k*p.k+1,2))],['the larger reading is given',qm(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>'e^((ln '+qs(x)+' + ln '+qs(qm(x,Q(p.k*p.k)))+')/2) = √('+qs(x)+' × '+qs(qm(x,Q(p.k*p.k)))+') = '+r});
/* decile: a decile ratio that is a power of b, as the gap between the deciles of the logs, in lots of ln b */
const LB_r17stat2=(x,b)=>{ let n=wh(x), k=0; if(!(n>1)) return null; while(n%b===0){ n/=b; k++; } return n===1&&k>0?k:null; };
NL_r17stat2('17·stat2.gap',{cite:'the decile technique',mk:()=>({b:pick([2,2,3,10])}),
  say:(p,x,nm)=>'a stream’s high decile flow is '+nm+' times its low decile; the gap between the deciles of the logs is the log of that ratio: give the gap in lots of ln '+p.b,
  f:(x,p)=>{ const k=LB_r17stat2(x,p.b); return k&&k<=10?Q(k):null; },
  w:(x,p)=>{ const k=LB_r17stat2(x,p.b), n=wh(x); return W3_r17stat2(Q(k),[['the ratio itself is given',n],['the ratio less one is given, as for a gap between the flows',n-1],['the ratio is divided by '+p.b+', not its log taken',n/p.b],['one lot too many is counted',k+1]]); },
  ln:(x,p,r)=>'ln '+qs(x)+' = ln '+p.b+'^'+LB_r17stat2(x,p.b)+' = '+r+' ln '+p.b});
/* alignment: halfway along a straightedge its height is the mean of its end heights */
NL_r17stat2('17·stat2.half',{cite:'the alignment technique',mk:()=>pick([{h:Q(1)},{h:Q(2)},{h:Q(3)},{h:Q(1,2)},{h:Q(3,2)}]),
  say:(p,x,nm)=>'on an alignment chart a straightedge runs from height '+nm+' on the left scale to height '+qs(p.h)+' on the right, the scales equally spaced: give the height at which it crosses the middle scale',
  f:(x,p)=>qlt(x,Q(13))?qm(qa(x,p.h),Q(1,2)):null,
  w:(x,p)=>W3_r17stat2(qm(qa(x,p.h),Q(1,2)),[['the two heights are added, not averaged',qa(x,p.h)],['half the gap between the heights is given',qf_r17stat2(x)>qf_r17stat2(p.h)?qm(qsub(x,p.h),Q(1,2)):qm(qsub(p.h,x),Q(1,2))],['the heights are multiplied, as the lengths are',qm(x,p.h)],['only the left height is halved',qa(qm(x,Q(1,2)),p.h)]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(p.h)+') ÷ 2 = '+r});
/* share: a ratio of two parts does not depend on the total */
NL_r17stat2('17·stat2.ratio',{cite:'the share technique',mk:()=>({f:pick([2,3,4,5,6,8]),s:pick([6,7,8,9])}),
  say:(p,x,nm)=>'a day of 24 hours holds '+nm+' hours of chores, '+p.f+' hours of free time and '+p.s+' hours of sleep; the ratio of two parts does not change with the whole they are shared over: give chores over free time',
  f:(x,p)=>{ const n=wh(x); return n&&n+p.f+p.s<=24?Q(n,p.f):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17stat2(Q(n,p.f),[['the chores’ share of the day is given',Q(n,24)],['the chores’ share of the waking hours is given',Q(n,24-p.s)],['the ratio is turned over',Q(p.f,n)],['the chores’ share of chores and free time together is given',Q(n,n+p.f)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.f+' = '+r});
sd('17·stat2.counts','17·stat2','readings, ratios, heights and hours',()=>pick([pick([2,3,4,5,6]),pick([4,8,16,32,64,9,27,100]),pick([1,2,3,4,5,6])]));
//@st
const B_r17stat2=BigInt, PR_r17stat2=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17stat2={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17stat2=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17stat2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17stat2(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17stat2){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17stat2[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17stat2(v.p)); const [lo,hi]=BS_r17stat2[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17stat2(Math.round(v.p)), d=B_r17stat2(v.q); if(k>=0) n*=B_r17stat2(10)**B_r17stat2(k); else d*=B_r17stat2(10)**B_r17stat2(-k); if(n%d!==B_r17stat2(0)) continue; const t=n/d; if(t>=B_r17stat2(10)&&t<B_r17stat2(10000)) return true; } return false; };
const V_r17stat2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17stat2(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17stat2=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17stat2(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17stat2=(a,b)=>qa(a,qn(b));
/* spread-factor: the log middle to the low end of the band holding about 68% of readings, middle over factor */
const F_r17stat2_band=(p,x)=>qd(x,p.f),
  W_r17stat2_band=(p,x)=>V_r17stat2(F_r17stat2_band(p,x),[[qm(x,p.f),'the top of the band is given'],[sub_r17stat2(x,p.f),'the factor is taken off, as for a spread'],[qd(x,qm(p.f,p.f)),'the middle is divided by the factor twice'],[qd(x,Q(2)),'the factor is taken as 2']],'millimetres');
T('17·stat2.band','17·stat2','millimetres','millimetres','the spread-factor technique',
  (q,c)=>qf(q.v)<=1000?PK_r17stat2([[Q(2),'2'],[Q(3,2),'1.5'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(5,4),'1.25']].map(([f,s])=>({f,s})),F_r17stat2_band,W_r17stat2_band,'millimetres',q):null,
  p=>'that is the log middle of the widths of crushed pieces, whose logs follow the bell, and their spread factor is '+p.s+'; about 68% lie between the middle divided by the factor and the middle times it: find the low end of that band, in millimetres',
  F_r17stat2_band,W_r17stat2_band);
/* alignment: a field's length to its area, read off as a product on the chart */
const F_r17stat2_area=(p,x)=>qm(x,Q(p.w)),
  W_r17stat2_area=(p,x)=>V_r17stat2(F_r17stat2_area(p,x),[[qa(x,Q(p.w)),'the logs are taken as the lengths, so the lengths are added'],[qm(x,Q(p.w,2)),'the middle is read in whole units, halving the product'],[qm(qa(x,Q(p.w)),Q(2)),'the perimeter is found'],[qm(x,x),'the length is squared, as if the field were square']],'square metres');
T('17·stat2.area','17·stat2','metres','square metres','the alignment technique',
  (q,c)=>qf(q.v)<=500?PK_r17stat2([20,30,40,50,25].map(w=>({w})),F_r17stat2_area,W_r17stat2_area,'square metres',q):null,
  p=>'that is the length of a rectangular field, set on the left scale of an alignment chart, with a width of '+p.w+' m set on the right; the straightedge crosses the middle scale at the mean of the two logs, which is half the log of the product: find the area it reads, in square metres',
  F_r17stat2_area,W_r17stat2_area);
/* reciprocal-scale: one hose's time to the time two hoses take together, 1/T = 1/a + 1/b */
const F_r17stat2_hose=(p,x)=>qd(qm(x,Q(p.b)),qa(x,Q(p.b))),
  W_r17stat2_hose=(p,x)=>V_r17stat2(F_r17stat2_hose(p,x),[[qd(qa(x,Q(p.b)),Q(2)),'the two times are averaged'],[qa(x,Q(p.b)),'the times are added'],[qm(Q(2),F_r17stat2_hose(p,x)),'the middle scale is read as 1/T, not 1/(2T), doubling the time'],[qf(x)>p.b?sub_r17stat2(x,Q(p.b)):sub_r17stat2(Q(p.b),x),'the times are taken from each other'],[qd(F_r17stat2_hose(p,x),Q(2)),'the half is put on the time, not the height']],'hours');
T('17·stat2.hose','17·stat2','hours','hours','the reciprocal-scale technique',
  (q,c)=>qf(q.v)<=48?PK_r17stat2([1,2,3,4,6,8,12,24].map(b=>({b})),F_r17stat2_hose,W_r17stat2_hose,'hours',q):null,
  p=>'that is the time one hose takes to fill a tank alone, and a second hose fills it alone in '+(p.b===1?'1 hour':p.b+' hours')+'; together 1/T = 1/a + 1/b, read off a chart of reciprocal scales: find the time they take together, in hours',
  F_r17stat2_hose,W_r17stat2_hose);
//@src
S('17·stat2.s_crush','17·stat2','millimetres','crushed pieces sieved',()=>{ const n=pk([9,12,15,18,20,24,30,36]), w=pk(WHO); return {v:Q(n),story:w+' sieves the pieces from a rock crusher at '+AT()+' and finds the log middle of their widths: '+n+' millimetres.'}; });
S('17·stat2.s_hose','17·stat2','hours','a hose filling a tank',()=>{ const n=pk([2,3,4,6,8,12]), w=pk(WHO); return {v:Q(n),story:w+' times one hose filling a water tank alone at '+AT()+': it takes '+n+' hours.'}; });
