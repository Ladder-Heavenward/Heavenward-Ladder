/* 21·math10 Why Does a Coin Rolled Round Another Turn Twice? (geometry, rung 21). Techniques: carried-turn, joined-circles,
   linear-length, wrapped-lead, inner-circle, arc-root. Numbers only from the page: a circle rolled once round a still circle R/r
   times its size turns R/r + 1 times outside, R/r − 1 inside (equal coins: 2; twice the size: 3); a reel of rim R and hub r: the hub
   slides 2π(R − r) of the 2πR the centre moves; a lead L on a round tank of radius R sweeps L³/(6R) on each wrapped side (L ≤ πR);
   a swimmer a k-th as fast circles inside r/k, then dashes (1 − 1/k)r (k = 4: 0.75 r). Other sizes are made-up cases.
   No link: the linear-length technique's lift is the extra length over 2π, and the wrapped lead's half disc is ½πL², both carrying π;
   the arc-root technique walks down a tangent line to an arc that is not a rational number. */
//@nl
const W3_r21math10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21math10=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* carried-turn: a circle rolled once round a still one R/r times its radius turns R/r + 1 times outside, R/r − 1 inside */
nl('21·math10.turns',{cite:'the carried-turn technique',mk:()=>({out:pick([true,true,false])}),
  say:(p,x,nm)=>'a circle rolls without slipping once round the '+(p.out?'outside':'inside')+' of a still circle whose radius is '+nm+' times its own; give how many times it turns',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||(!p.out&&x.p<=2*x.q)) return null; const r=qa(x,Q(p.out?1:-1)); return ok_r21math10(r)?r:null; },
  w:(x,p)=>W3_r21math10(qa(x,Q(p.out?1:-1)),[['the turn of the line between the centres is left out',x],[p.out?'the line’s turn is taken off, as for a circle rolled inside':'the line’s turn is added, as for a circle rolled outside',qa(x,Q(p.out?-1:1))],['the ratio is turned over',qa(qi(x),Q(p.out?1:-1))],['the line’s turn is counted twice',qa(x,Q(p.out?2:-2))]]),
  ln:(x,p,r)=>'R/r '+(p.out?'+':'−')+' 1 = '+qs(x)+(p.out?' + 1':' − 1')+' = '+r});
/* joined-circles: the hub of a rolling reel slides 2π(R − r) in each turn, a share (R − r)/R of the 2πR the centre moves */
nl('21·math10.slide',{cite:'the joined-circles technique',mk:()=>({R:pick([2,3,4,5,6,8,10,12])}),
  say:(p,x,nm)=>'two circles fixed on one centre roll along a track on the larger, of radius '+p.R+' cm, and the smaller has radius '+nm+' cm; give the share of the distance the centre moves that the smaller circle’s lowest points slide',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p>=p.R*x.q) return null; const r=qd(qa(Q(p.R),qm(x,Q(-1))),Q(p.R)); return ok_r21math10(r)?r:null; },
  w:(x,p)=>W3_r21math10(qd(qa(Q(p.R),qm(x,Q(-1))),Q(p.R)),[['the smaller radius over the larger is given, as if that were the slide',qd(x,Q(p.R))],['the difference is set over the hub, not the rim',qd(qa(Q(p.R),qm(x,Q(-1))),x)],['the smaller circle is taken to roll, with no slide',null]]),
  ln:(x,p,r)=>'2π(R − r) ÷ 2πR = ('+p.R+' − '+qs(x)+') ÷ '+p.R+' = '+r});
/* inner-circle: a swimmer a k-th as fast as the runner circles just inside r/k, then dashes straight out (1 − 1/k)r */
nl('21·math10.dash',{cite:'the inner-circle technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a swimmer in the middle of a round pond of radius '+nm+' m swims a '+(p.k===2?'half':p.k===3?'third':p.k===4?'quarter':p.k===5?'fifth':'sixth')+' as fast as a runner goes round the bank; it circles just inside the radius at which it out-turns the runner, then dashes straight out: give the length of the dash in metres',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,Q(p.k-1,p.k)); return ok_r21math10(r)?r:null; },
  w:(x,p)=>W3_r21math10(qm(x,Q(p.k-1,p.k)),[['the dash is taken from the middle, the whole radius',x],['the radius of the circle is given, not the dash',qd(x,Q(p.k))],['the circle’s radius is taken as the pond’s over k − 1',qm(x,Q(p.k-2,p.k-1))]]),
  ln:(x,p,r)=>'(1 − 1/'+p.k+') · '+qs(x)+' = '+r});
sd('21·math10.counts','21·math10','ratios of radii, hubs and ponds',()=>pick([pick([1,2,3,4,5]),pick([Q(1,2),Q(3,2),Q(5,2)]),pick([6,8,10,12,20])]));
//@st
const F_r21math10=a=>a.p/a.q;
/* wrapped-lead: a lead L tied to a round tank of radius R wraps on it; each wrapped side sweeps its fan, L³/(6R), both sides L³/(3R) */
T('21·math10.wrap','21·math10','metres','square metres','the wrapped-lead technique',
  (q,c)=>{ const R=pk([1,2,3,4,5,6,7,8,9,10,12].filter(R=>{ const v=qd(qm(qm(q.v,q.v),q.v),Q(3*R)); return F_r21math10(q.v)>=1&&F_r21math10(q.v)<=3*R&&v.q<=12&&F_r21math10(v)<=5000; })); return R?{R}:null; },
  p=>'that is the length of a rope tied to the rim of a round post of radius '+p.R+' m, no longer than half its rim; going round either way the rope wraps on the post, and each wrapped side sweeps the area of its fan, the rope’s length cubed over 6 times the radius: find the area the two wrapped sides reach together, in square metres',
  (p,x)=>qd(qm(qm(x,x),x),Q(3*p.R)),
  (p,x)=>{ const r=qd(qm(qm(x,x),x),Q(3*p.R)), o=[]; [[qd(qm(qm(x,x),x),Q(6*p.R)),'one wrapped side only is counted'],[qd(qm(qm(x,x),x),Q(3*p.R,2)),'the half in the fan’s ½∫ is lost'],[qd(qm(qm(x,x),x),Q(p.R)),'the 3 from the integral is lost'],[qd(qm(x,x),Q(3*p.R)),'the rope is squared, not cubed']].forEach(([v,why])=>{ if(v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
//@src
S('21·math10.s_lead','21·math10','metres','a rope round a post',()=>{ const n=pk([2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' ties a rope to the rim of a round concrete post at '+AT()+': the rope is '+n+' m long.'}; });
