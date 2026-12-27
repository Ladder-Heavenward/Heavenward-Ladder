/* 8·eng4 How Do We Make Something Slip on Purpose? (engineering, rung 8). Techniques: slip-limit, slip-limiter, give-way, price.
   Numbers only from the page: S = g × P × n, g = 0.4, P = 100 N, two pads, S = 80 N; a tiller's plates read at their radius by push
   times arm, work 150 N and harm 600 N, g = 0.3 and two pairs; soaked = drag × slide, 400 N × 0.15 m = 60 J; the grip drifting from
   0.25 to 0.4. Other press forces, radii, slides and counts of pairs are made-up cases. All techniques linked. */
//@nl
const W_r08eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* slip-limit: the slip limit for n rubbing pairs, g × P × n */
nl('8·eng4.pairs',{cite:'the slip-limit technique',mk:()=>pick([{g:Q(2,5),P:100},{g:Q(3,10),P:100},{g:Q(1,4),P:200},{g:Q(2,5),P:50},{g:Q(3,10),P:200}]),
  say:(p,x,nm)=>'a friction joint has '+nm+' rubbing pairs, each pressed with '+p.P+' newtons, and a grip ratio of '+qs(p.g)+'; give its slip limit, in newtons',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>20) return null; const r=qm(qm(p.g,Q(p.P)),Q(n)); return r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r08eng4(qm(qm(p.g,Q(p.P)),Q(n)),[['one pair is counted, not all',qm(p.g,Q(p.P))],['the grip ratio is left out',Q(p.P*n)],['the press force is divided by the grip ratio',qd(Q(p.P*n),p.g)],['one pair too many is counted',qm(qm(p.g,Q(p.P)),Q(n+1))]]); },
  ln:(x,p,r)=>'S = g × P × n = '+qs(p.g)+' × '+p.P+' × '+qs(x)+' = '+r});
/* price: the grip ratio drifts from low to high, so the limit drifts by the difference times the press force times the pairs */
nl('8·eng4.drift',{cite:'the price technique',mk:()=>pick([{lo:Q(1,4),hi:Q(2,5)},{lo:Q(3,10),hi:Q(2,5)},{lo:Q(1,4),hi:Q(1,2)},{lo:Q(1,5),hi:Q(1,3)}]),
  say:(p,x,nm)=>'a slipping joint’s press force times its rubbing pairs is '+nm+' newtons, and its grip ratio drifts from '+qs(p.lo)+' when damp and worn to '+qs(p.hi)+' when dry and new; give how far its slip limit drifts, in newtons',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,qsub(p.hi,p.lo)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r08eng4(qm(x,qsub(p.hi,p.lo)),[['the highest limit is given, not the drift',qm(x,p.hi)],['the lowest limit is given',qm(x,p.lo)],['the two grip ratios are added',qm(x,qa(p.hi,p.lo))],['the difference of the ratios alone is given',qsub(p.hi,p.lo)]]),
  ln:(x,p,r)=>'drift = ('+qs(p.hi)+' − '+qs(p.lo)+') × '+qs(x)+' = '+r});
sd('8·eng4.counts','8·eng4','rubbing pairs and press forces',()=>pick([pick([1,2,3,4,6]),pick([100,200,300,500,600])]));
//@st
const V_r08eng4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r08eng4=[Q(2,5),Q(3,10),Q(1,4)], PR_r08eng4=n=>n===1?'1 rubbing pair':n+' rubbing pairs';
/* slip-limit: newtons of press force to newtons of slip limit, g × P × n */
T('8·eng4.limit','8·eng4','newtons','newtons','the slip-limit technique',
  q=>{ const c=pk([].concat(...G_r08eng4.map(g=>[1,2,3,4].map(n=>[g,n]))).filter(([g,n])=>{ const v=qm(qm(q.v,g),Q(n)); return nice(v)&&qf(v)<=60000; })); return c?{g:c[0],n:c[1]}:null; },
  p=>'that is the force a spring presses into a friction joint of '+PR_r08eng4(p.n)+' with a grip ratio of '+qs(p.g)+'; the joint holds while the push across it is at most the grip ratio times the press force times the pairs: find that slip limit in newtons',
  (p,x)=>qm(qm(x,p.g),Q(p.n)),
  (p,x)=>V_r08eng4(qm(qm(x,p.g),Q(p.n)),[[qm(x,p.g),'the rubbing pairs are left out'],[qm(x,Q(p.n)),'the grip ratio is left out'],[qd(qm(x,Q(p.n)),p.g),'the press force is divided by the grip ratio'],[qm(qm(x,p.g),Q(p.n+1)),'one pair too many is counted']]));
/* slip-limiter: newton metres of turning push to newtons at the plates, push over arm */
T('8·eng4.radius','8·eng4','newton metres of turning push','newtons','the slip-limiter technique',
  (q,c)=>{ const r=pk([Q(1,10),Q(1,5),Q(1,4),Q(1,2)].filter(r=>nice(qd(q.v,r))&&qf(q.v)/qf(r)<=60000)); return r?{r}:null; },
  p=>'that is the turning push a drive passes through a pair of spring-pressed friction plates, and the plates rub at a radius of '+qs(p.r)+' m; read at the plates, the push is the turning push over the arm: find that push in newtons',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r08eng4(qd(x,p.r),[[qm(x,p.r),'the turning push is multiplied by the arm'],[x,'the turning push is taken as the push'],[qd(x,qm(p.r,Q(2))),'the plates’ width is taken as the arm'],[qd(x,qd(p.r,Q(2))),'half the radius is taken as the arm']]));
/* give-way: newtons of drag to joules soaked as heat, drag × slide */
T('8·eng4.soak','8·eng4','newtons','joules','the give-way technique',
  q=>{ const s=pk([Q(1,10),Q(3,20),Q(1,5),Q(1,4),Q(1,2)].filter(s=>nice(qm(q.v,s))&&qf(q.v)<=99999)); return s?{s}:null; },
  p=>'that is the drag of a rub damper as it slides, and each blow slides it '+qs(p.s)+' m; the energy it soaks as heat is the drag times the slide: find that energy in joules',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r08eng4(qm(x,p.s),[[qd(x,p.s),'the drag is divided by the slide'],[qm(x,qm(p.s,Q(100))),'the slide is taken in centimetres'],[x,'the drag is taken as the energy'],[qm(x,qd(p.s,Q(2))),'the energy is halved, as a spring’s store is']]));
/* price: newtons of working push to the least press force, the lowest limit just reaching it */
T('8·eng4.press','8·eng4','newtons','newtons','the price technique',
  (q,c)=>{ const k=pk([[Q(1,4),Q(2,5),2],[Q(3,10),Q(2,5),2],[Q(1,4),Q(2,5),1],[Q(1,5),Q(1,3),2]].filter(([lo,hi,n])=>{ const v=qd(q.v,qm(lo,Q(n))); return nice(v)&&qf(v)<=60000; })); return k?{lo:k[0],hi:k[1],n:k[2]}:null; },
  p=>'that is the largest working push at a slip limiter’s plates; its grip ratio drifts from '+qs(p.lo)+' when damp and worn to '+qs(p.hi)+' when dry and new, it has '+PR_r08eng4(p.n)+', and its lowest slip limit must stay above the working push: find the press force at which the lowest limit just equals it, in newtons',
  (p,x)=>qd(x,qm(p.lo,Q(p.n))),
  (p,x)=>V_r08eng4(qd(x,qm(p.lo,Q(p.n))),[[qd(x,qm(p.hi,Q(p.n))),'the highest grip ratio is used'],[qm(x,qm(p.lo,Q(p.n))),'the push is multiplied by the grip, not divided'],[qd(x,p.lo),'the rubbing pairs are left out'],[qd(x,Q(p.n)),'the grip ratio is left out']]));
//@src
S('8·eng4.s_spring','8·eng4','newtons','a clutch spring',()=>{ const n=pk([100,200,250,400,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' measures the spring that presses a slip clutch’s plates at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('8·eng4.s_drive','8·eng4','newton metres of turning push','a tiller’s drive',()=>{ const n=pk([10,20,30,45,60,90]), w=pk(WHO); return {v:Q(n),story:w+' reads the turning push of a garden tiller’s blade drive at '+AT()+': '+n+' newton metres.'}; });
