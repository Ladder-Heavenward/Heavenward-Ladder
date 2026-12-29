/* 24·eng5 How Can Grip Grow With the Load? (engineering, rung 24). Techniques: load-press, self-feed, load-damping, ramp.
   Numbers only from the page: jaws 2 × 0.4 × 1500 = 1200 N; tongs that press with a multiple of the weight; B = P ÷ (1 − k) with
   k = 0.5, 0.6, 0.8, 0.96; a wedge damper's drag 0.3 L (20 kN gives 6, 80 kN gives 24); a ramp's fed-back share
   k = 0.3 × 2 = 0.6, gain 2.5. Other shares, multiples and loads are made-up cases. All techniques linked. */
//@nl
const W_r24eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* ramp: fed-back share k = grip share × ramp ratio, gain 1 ÷ (1 − k) while k < 1 */
nl('24·eng5.ramp',{cite:'the ramp technique',mk:()=>({u:pick([Q(1,10),Q(1,5),Q(3,10),Q(1,4)])}),
  say:(p,x,nm)=>'a clutch plate rides a ramp of ratio '+nm+' on its hub, and the faces’ grip share is '+qs(p.u)+', so the fed-back share k is the grip share times the ramp’s ratio; give the gain 1 ÷ (1 − k)',
  f:(x,p)=>{ if(!qpos(x)) return null; const k=qm(p.u,x); return qlt(k,Q(1))?qd(Q(1),qsub(Q(1),k)):null; },
  w:(x,p)=>{ const k=qm(p.u,x); return W_r24eng5(qd(Q(1),qsub(Q(1),k)),[['the drag is fed back only once',qa(Q(1),k)],['one over the share is taken',qd(Q(1),k)],['the ramp’s ratio is taken as the gain',x],['the share is taken off the ratio',qsub(Q(1),k)]]); },
  ln:(x,p,r)=>{ const k=qm(p.u,x); return 'k = '+qs(p.u)+' × '+qs(x)+' = '+qs(k)+'; 1 ÷ (1 − '+qs(k)+') = '+r; }});
sd('24·eng5.ratios','24·eng5','ramp ratios',()=>pick([Q(1),Q(3,2),Q(2),Q(5,2),Q(3)]));
//@st
const SI_r24eng5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24eng5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24eng5(v)&&qf(v)<=99999;
const V_r24eng5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24eng5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r24eng5=(a,b)=>Q(a.p*b.q-b.p*a.q,a.q*b.q);
/* load-press: newtons of a crate's weight to newtons of grip, tongs pressing each of two faces with m times the weight */
T('24·eng5.tongs','24·eng5','newtons','newtons','the load-press technique',
  q=>{ const c=pk([[Q(3,2),Q(2,5)],[Q(2),Q(3,10)],[Q(5,2),Q(3,10)],[Q(3,2),Q(1,2)]].filter(([m,u])=>OK_r24eng5(qm(q.v,qm(Q(2),qm(m,u)))))); return c?{m:c[0],u:c[1]}:null; },
  p=>'that is the weight of a crate hung from tongs whose levers press each of two jaw faces with '+qs(p.m)+' times the weight, and each face grips with a share '+qs(p.u)+' of its press: find the grip in newtons',
  (p,x)=>qm(x,qm(Q(2),qm(p.m,p.u))),
  (p,x)=>V_r24eng5(qm(x,qm(Q(2),qm(p.m,p.u))),[[qm(x,qm(p.m,p.u)),'only one face is counted'],[qm(x,qm(Q(2),p.m)),'the grip share is left out'],[qm(x,qm(Q(2),p.u)),'the levers’ multiple is left out, as if the jaws were screwed']]));
/* self-feed: newtons of push to newtons of brake force, B = P ÷ (1 − k) */
T('24·eng5.selffeed','24·eng5','newtons','newtons','the self-feed technique',
  q=>{ const k=pk([Q(1,2),Q(3,5),Q(4,5),Q(1,4),Q(1,3),Q(2,3),Q(1,5)].filter(k=>OK_r24eng5(qd(q.v,S_r24eng5(Q(1),k))))); return k?{k}:null; },
  p=>'that is the push on the lever of a brake shoe on a pivot, set so the wheel drags it in, feeding back a share '+qs(p.k)+' of the brake force to press it harder, round after round: find the brake force in newtons',
  (p,x)=>qd(x,S_r24eng5(Q(1),p.k)),
  (p,x)=>V_r24eng5(qd(x,S_r24eng5(Q(1),p.k)),[[qm(x,qa(Q(1),p.k)),'the drag is fed back only once, B = P + kP'],[qm(x,S_r24eng5(Q(1),p.k)),'the share is taken off the push'],[qm(x,qa(Q(1),qa(p.k,qm(p.k,p.k)))),'the sum is stopped after two rounds']]));
/* load-damping: kilonewtons of load to kilonewtons of drag, a fixed share of the load */
T('24·eng5.damp','24·eng5','kilonewtons','kilonewtons','the load-damping technique',
  q=>{ const s=pk([Q(3,10),Q(1,4),Q(1,5),Q(2,5)].filter(s=>OK_r24eng5(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is the load on a wagon’s springs, pressed through a wedge onto an upright wall, where the squeeze times the grip share makes a drag of '+qs(p.s)+' of the load: find the drag in kilonewtons',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r24eng5(qm(x,p.s),[[qm(x,S_r24eng5(Q(1),p.s)),'the load left over is given'],[qm(x,qm(Q(2),p.s)),'two rubbing faces are counted where one wedge face rubs'],[qm(x,qm(p.s,p.s)),'the share is taken twice']]));
//@src
S('24·eng5.s_lever','24·eng5','newtons','a push on a brake lever',()=>{ const n=pk([100,150,200,300,400,600]), w=pk(WHO); return {v:Q(n),story:w+' pushes on the brake lever of a handcart at '+AT()+' with '+n+' newtons.'}; });
S('24·eng5.s_wagon','24·eng5','kilonewtons','a loaded farm wagon',()=>{ const n=pk([20,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' loads a farm wagon at '+AT()+' until it bears '+n+' kilonewtons on its springs.'}; });
