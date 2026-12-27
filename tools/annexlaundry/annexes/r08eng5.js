/* 8·eng5 How Are Things Sorted Into Bands? (engineering, rung 8). Techniques: band, gate-order, reject, edge.
   Numbers only from the page: eggs small 43 to 53 g, medium 53 to 63, large 63 to 73, the lower limit in and the upper out; gates of
   20, 23 and 26 mm, smallest first; a stack 60 mm tall of pieces 2 mm thick holds 30; packs of 500 g passing within 5 g,
   495 < w < 505; a scale within 2 g, the accept limit moved in from 495 to 497. Other marks, allowances, errors, thicknesses and
   counts are made-up cases. All techniques linked. */
//@nl
const W_r08eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* band: k bands of width d end to end from a lowest limit; the top band's upper limit, left out, is where the reject begins */
nl('8·eng5.top',{cite:'the band technique',mk:()=>({k:pick([2,3,4,5]),d:pick([5,10,20])}),
  say:(p,x,nm)=>p.k+' bands, each '+p.d+' grams wide, run end to end from a lowest limit of '+nm+' grams, each band’s upper limit the next one’s lower; give the upper limit of the top band, where the heavy rejects begin',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(x,Q(p.k*p.d)); return r.p<=999?r:null; },
  w:(x,p)=>W_r08eng5(qa(x,Q(p.k*p.d)),[['the top band is forgotten',qa(x,Q((p.k-1)*p.d))],['the lowest limit is left out',Q(p.k*p.d)],['one band too many is counted',qa(x,Q((p.k+1)*p.d))],['the bands are counted, not their widths',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>'top = '+qs(x)+' + '+p.k+' × '+p.d+' = '+r});
/* gate-order: n gates, smallest first; each item falls through the first gate it fits, and items too large for all ride over */
nl('8·eng5.paths',{cite:'the gate-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a sorter passes coins over '+nm+' gates in order of size, smallest first, each coin falling through the first gate it fits; give how many ways out there are, one under each gate and one for coins that ride over them all',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=60?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r08eng5(Q(n+1),[['the coins that ride over every gate are forgotten',Q(n)],['only the gaps between gates are counted',Q(n-1)],['each gate is taken to make two ways out',Q(2*n)]]); },
  ln:(x,p,r)=>qs(x)+' gates + 1 for the riders = '+r});
sd('8·eng5.counts','8·eng5','limits and counts of gates',()=>pick([pick([3,4,5,6,8]),pick([43,53,63,73])]));
//@st
const V_r08eng5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r08eng5=(a,b)=>qa(a,qm(b,Q(-1)));
/* gate-order: millimetres of a stack of one kind to the count of coins in it, height over one thickness */
T('8·eng5.stack','8·eng5','millimetres','coins','the gate-order technique',
  (q,c)=>{ const t=pk([Q(3,2),Q(2),Q(5,2),Q(3)].filter(t=>{ const v=qd(q.v,t); return v.q===1&&v.p>=2&&v.p<=20000; })); return t?{t}:null; },
  p=>'that is the height of a sorted stack of one kind of coin, each coin in this case '+qs(p.t)+' mm thick, and a stack of identical items is their count times one thickness: find the coins in the stack',
  (p,x)=>qd(x,p.t),
  (p,x)=>V_r08eng5(qd(x,p.t),[[qm(x,p.t),'the height is multiplied by the thickness'],[qa(qd(x,p.t),Q(1)),'one coin too many is counted for the bottom of the stack'],[D_r08eng5(qd(x,p.t),Q(1)),'one coin too few is counted'],[qd(x,qm(p.t,Q(2))),'each coin is taken to be twice as thick']]));
/* reject: grams of a pack's mark to the band's lower end, |w − mark| < a */
T('8·eng5.lower','8·eng5','grams','grams','the reject technique',
  (q,c)=>{ const a=pk([2,5,10,20].filter(a=>qf(q.v)>4*a&&qf(q.v)<=60000)); return a?{a}:null; },
  p=>'that is the mark a filling line aims each pack at, and packs within '+p.a+' grams of it pass, the band |w − mark| < '+p.a+': find the band’s lower end, in grams',
  (p,x)=>D_r08eng5(x,Q(p.a)),
  (p,x)=>V_r08eng5(D_r08eng5(x,Q(p.a)),[[qa(x,Q(p.a)),'the upper end is given'],[D_r08eng5(x,Q(2*p.a)),'the whole width of the band is taken off'],[Q(2*p.a),'the width of the band is given']]),{par:1});
/* edge: grams of a lower limit to the accept limit, moved inward by the scale's error e */
T('8·eng5.accept','8·eng5','grams','grams','the edge technique',
  (q,c)=>{ const e=pk([1,2,3,5]); return qf(q.v)>4*e&&qf(q.v)<=60000&&nice(q.v)?{e}:null; },
  p=>'that is the least weight a pack must truly have, and the scale reads within '+p.e+' gram'+(p.e===1?'':'s')+' of the true weight; to let no light pack pass, the accept limit is moved inward by the error: find the accept limit, in grams',
  (p,x)=>qa(x,Q(p.e)),
  (p,x)=>V_r08eng5(qa(x,Q(p.e)),[[D_r08eng5(x,Q(p.e)),'the limit is moved outward, letting light packs through'],[qa(x,Q(2*p.e)),'the limit is moved by twice the error'],[x,'the limit is left where it was, so readings near it can pass on the wrong side']]),{par:1});
//@src
S('8·eng5.s_pack','8·eng5','grams','a pack’s filling mark',()=>{ const n=pk([250,400,500,750,1000]), w=pk(WHO); return {v:Q(n),story:w+' sets a filling line at '+AT()+' to fill each pack to '+n.toLocaleString('en-US')+' grams.'}; });
S('8·eng5.s_stack','8·eng5','millimetres','a stack of sorted coins',()=>{ const n=pk([30,48,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' stands the sorted coins of one kind in a tube at '+AT()+': the stack is '+n+' mm tall.'}; });
