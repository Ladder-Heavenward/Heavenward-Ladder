/* 5·eng14 What Is a Kilogram of Structure Worth? (engineering, rung 5). Techniques: payload-share, double-duty, tightest-cap,
   leave-behind. Numbers only from the page: a lorry capped at 40 t, own weight 15 t, payload 25 t, share 5/8 (14 t gives 26 and
   13/20); a trailer capped at 30 t, own weight 9 t with its 2 t frame, 7 t frameless, 21 to 23 t; axles capped at 10 t each, two
   axles and own weight 8 t give 12, three and 9 t give 21; a glider three times its wheels, 1/(3 + 1) = 1/4 of the flying weight
   wheels. Other caps, frames and own weights are stated cases. The dredger's sand shares are left out: they need room as well as weight. */
//@nl
const W_r05eng14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* payload-share: own weight under a capped total to the payload share, payload over the total */
nl('5·eng14.share',{cite:'the payload-share technique',mk:()=>({C:pick([20,30,40])}),
  say:(p,x,nm)=>'a vehicle the road allows '+p.C+' tonnes in all, loaded, weighs '+nm+' tonnes ready to go but empty; give its payload share, the payload over the total',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(p.C))?qd(qsub(Q(p.C),x),Q(p.C)):null,
  w:(x,p)=>W_r05eng14(qd(qsub(Q(p.C),x),Q(p.C)),[['the own weight’s share is given',qd(x,Q(p.C))],['the payload is put over the own weight, not the total',qd(qsub(Q(p.C),x),x)],['the share is turned upside down',qd(Q(p.C),qsub(Q(p.C),x))]]),
  ln:(x,p,r)=>'('+p.C+' − '+qs(x)+') ÷ '+p.C+' = '+r});
/* tightest-cap: a count of axles, each capped at 10 tonnes, to the payload they allow, the own weight taken off */
nl('5·eng14.axles',{cite:'the tightest-cap technique',mk:()=>({w:pick([8,9,10,12])}),
  say:(p,x,nm)=>'a lorry has '+nm+' axles, the road capping each at 10 tonnes, and weighs '+p.w+' tonnes ready to go but empty; give the payload, in tonnes, that the axle caps allow',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12&&10*n>p.w?Q(10*n-p.w):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05eng14(Q(10*n-p.w),[['the own weight is forgotten',10*n],['the own weight is added, not taken off',10*n+p.w],['one axle too many is counted',10*(n+1)-p.w],['one axle’s cap is taken for the whole',10-p.w]]); },
  ln:(x,p,r)=>qs(x)+' × 10 − '+p.w+' = '+r});
/* leave-behind: a glider k times as heavy as its take-off wheels, carried along, has 1/(k + 1) of its flying weight in wheels */
nl('5·eng14.wheels',{cite:'the leave-behind technique',mk:()=>({}),
  say:(p,x,nm)=>'a glider weighs '+nm+' times as much as the take-off wheels it could leave behind; if it carries them all flight, give the share of the flying weight that is wheels',
  f:x=>qpos(x)&&x.q<=4&&qlt(x,Q(61))?qi(qa(x,Q(1))):null,
  w:x=>W_r05eng14(qi(qa(x,Q(1))),[['the wheels are left out of the total',qi(x)],['the glider’s share is given',qd(x,qa(x,Q(1)))],['the share is turned upside down',qa(x,Q(1))]]),
  ln:(x,p,r)=>'1 ÷ ('+qs(x)+' + 1) = '+r});
sd('5·eng14.counts','5·eng14','own weights, axles and weight ratios',()=>pick([2,3,4,5,8,9,14,15,Q(5,2)]));
//@st
const V_r05eng14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05eng14=(a,b)=>qa(a,qn(b));
/* payload-share: a vehicle's own weight to its payload under a capped total */
T('5·eng14.payload','5·eng14','tonnes','tonnes','the payload-share technique',
  (q,c)=>{ const C=pk([20,30,40,44].filter(C=>qf(q.v)<C&&q.v.q<=4)); return C?{C}:null; },
  p=>'that is a vehicle’s own weight, ready to go but empty, and the road allows it '+p.C+' tonnes in all, loaded: find what is left for payload, in tonnes',
  (p,x)=>sub_r05eng14(Q(p.C),x),
  (p,x)=>V_r05eng14(sub_r05eng14(Q(p.C),x),[[qa(Q(p.C),x),'the own weight is added to the cap'],[Q(p.C),'the own weight is forgotten'],[x,'the own weight is given as the payload'],[qd(sub_r05eng14(Q(p.C),x),Q(p.C)),'the share is given, not the tonnes']]),{par:1});
/* double-duty: a trailer's payload to its payload once the body is made the frame, the frame's weight going to payload */
T('5·eng14.frame','5·eng14','tonnes','tonnes','the double-duty technique',
  (q,c)=>{ if(qf(q.v)>200||q.v.q>4) return null; return {F:pk([1,2,3])}; },
  p=>'that is the payload of a tipping trailer whose steel frame weighs '+p.F+' tonne'+(p.F===1?'':'s')+'; made frameless, its body is shaped as a beam and carries the loads itself, under the same cap: find the new payload, in tonnes',
  (p,x)=>qa(x,Q(p.F)),
  (p,x)=>V_r05eng14(qa(x,Q(p.F)),[[sub_r05eng14(x,Q(p.F)),'the frame’s weight is taken off the payload'],[x,'the payload is taken to stay the same'],[qa(x,Q(2*p.F)),'the frame’s weight is counted twice']]),{par:1});
//@src
S('5·eng14.s_own','5·eng14','tonnes','a lorry’s own weight',()=>{ const n=pk([8,9,12,14,15]), w=pk(WHO); return {v:Q(n),story:w+' weighs an empty lorry, ready to go, at '+AT()+': '+n+' tonnes.'}; });
S('5·eng14.s_load','5·eng14','tonnes','a weight on the road',()=>{ const n=pk([18,21,23,25]), w=pk(WHO); return {v:Q(n),story:w+' reads the payload a tipping trailer may carry at '+AT()+': '+n+' tonnes.'}; });
