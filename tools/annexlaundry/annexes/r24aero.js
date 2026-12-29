/* 24·aero Why Does a Plane Wobble, Roll or Spiral? (aircraft, rung 24). Techniques: quick-nod, long-swoop, roll-rate yaw, spiral
   (with the roll settling), tail-wag. Numbers from the page: θ″ + bθ′ + cθ = 0 with b = 10, c = 16, roots −2 and −8; stiffness and damping
   as the speed squared; the swoop's period √2 πV₀/g, the speed alone; the slant p(s/4)/V a quarter span out, each half's lift W/2 tilted
   by it, a turn of 2 × that × s/4 (p = 0.5, s = 11 m, V = 30 m/s); p = pₛ + (p₀ − pₛ)e^(−5t); a bank doubling every ln 2/k; the wag's
   period as 1/V. Other weights, spans, rates, banks and speeds are made-up cases.
   No link: the periods themselves, 2π/√c and √2 πV₀/g, need π; the tail-wag's table of fin against tip rise is a judgement, not an
   amount. */
//@nl
const W_r24aero=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const IS_r24aero=n=>{ if(!(n>=0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* quick-nod: the slower fading rate of r² + br + c = 0 when its roots are real */
nl('24·aero.slow',{cite:'the quick-nod technique',mk:()=>({b:pick([6,8,10,12])}),
  say:(p,x,nm)=>'a plane’s quick nod obeys θ″ + '+p.b+'θ′ + '+nm+'θ = 0, per second squared and per second; its trial equation has two real negative roots: give the slower fading rate, the smaller of the two sizes, a second',
  f:(x,p)=>{ const c=wh(x); if(!c||4*c>=p.b*p.b) return null; const s=IS_r24aero(p.b*p.b-4*c); return s===null?null:Q((p.b-s)/2); },
  w:(x,p)=>{ const c=x.p, s=IS_r24aero(p.b*p.b-4*c); return s===null?[]:W_r24aero(Q((p.b-s)/2),[['the faster rate is given',(p.b+s)/2],['the damping is halved, as for a double root',Q(p.b,2)],['the steady swing’s rate, √c, is given',IS_r24aero(c)],['the product of the roots is given',c]]); },
  ln:(x,p,r)=>{ const s=IS_r24aero(p.b*p.b-4*x.p); return 'r = ('+p.b+' ± √('+p.b+'² − 4 × '+qs(x)+'))/2 = ('+p.b+' ± '+s+')/2: slower '+r; }});
/* quick-nod: stiffness grows as the speed squared */
nl('24·aero.stiff',{cite:'the quick-nod technique',mk:()=>({k:pick([Q(2),Q(3,2),Q(1,2),Q(3)])}),
  say:(p,x,nm)=>'a plane’s pitch stiffness c is '+nm+' per second squared, and it flies at '+qs(p.k)+' times the speed, everything else the same; the air’s push goes as the speed squared: give the new c',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?(r=>r.q<=12&&r.p<=999?r:null)(qm(x,qm(p.k,p.k))):null,
  w:(x,p)=>W_r24aero(qm(x,qm(p.k,p.k)),[['the stiffness is taken to grow as the speed',qm(x,p.k)],['the change is put the wrong way up',qd(x,qm(p.k,p.k))],['the stiffness is taken to be set by the balance point alone',x]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.k)+')² = '+r});
/* spiral: the roll rate settles to the strip's rate, the gap halving every ln 2/5 of a second */
nl('24·aero.settle',{cite:'the spiral technique',mk:()=>({s:pick([10,20,30,40]),n:pick([1,2,3])}),
  say:(p,x,nm)=>'a plane rolls at '+nm+' degrees a second when the stick is moved to ask for '+p.s+'; the rate obeys p′ = −5(p − pₛ), so the gap halves every ln 2 ÷ 5 of a second: give the rate after '+p.n+' such halving time'+(p.n===1?'':'s')+', in degrees a second',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))&&!qe(x,Q(p.s))?(r=>r.p>0&&r.q<=12&&r.p<=999?r:null)(qa(Q(p.s),qd(qa(x,Q(-p.s)),Q(Math.pow(2,p.n))))):null,
  w:(x,p)=>W_r24aero(qa(Q(p.s),qd(qa(x,Q(-p.s)),Q(Math.pow(2,p.n)))),[['the rate is taken to reach the strip’s rate at once',Q(p.s)],['the rate is taken to fade toward nought',qd(x,Q(Math.pow(2,p.n)))],['the gap is halved only once',qa(Q(p.s),qd(qa(x,Q(-p.s)),Q(2)))],['the gap is halved one time too many',qa(Q(p.s),qd(qa(x,Q(-p.s)),Q(Math.pow(2,p.n+1))))]]),
  ln:(x,p,r)=>p.s+' + ('+qs(x)+' − '+p.s+') ÷ 2'+(p.n===1?'':p.n===2?'²':'³')+' = '+r});
sd('24·aero.counts','24·aero','stiffnesses and rates',()=>pick([pick([5,7,9,11,15,16,20,21,24,27,32,35]),pick([4,9,16,25]),pick([5,15,25,50,60])]));
//@st
const SI_r24aero=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24aero=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24aero(v);
const V_r24aero=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24aero(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r24aero=v=>v.p/v.q;
const SP_r24aero=[[50,100],[50,75],[60,40],[40,60],[100,50],[60,90],[30,60]];
/* long-swoop: a swoop's period to its period at another trimmed speed, as the speed alone */
const WW_r24aero=(x,a,b)=>V_r24aero(qm(x,Q(b,a)),[[qm(x,Q(b*b,a*a)),'the lift’s speed squared is carried over to the period'],[qm(x,Q(a,b)),'the period is taken to shorten with speed, as the tail wag’s does'],[x,'the period is taken to be set by the wing and the weight, not the speed']]);
T('24·aero.swoop','24·aero','seconds','seconds','the long-swoop technique',
  q=>{ if(F_r24aero(q.v)>300) return null; const c=pk(SP_r24aero.filter(([a,b])=>OK_r24aero(qm(q.v,Q(b,a)))&&WW_r24aero(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the period of a plane’s long swoop when it is trimmed for '+p.a+' m/s; speed and height trade energy and the lift goes as the speed squared, so the period, √2 πV₀/g, holds the speed alone: find the period when it is trimmed for '+p.b+' m/s, in seconds',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>WW_r24aero(x,p.a,p.b));
/* tail-wag: the wag's period to its period at another speed, as one over the speed */
const WG_r24aero=(x,a,b)=>V_r24aero(qm(x,Q(a,b)),[[qm(x,Q(b,a)),'the period is taken to grow with speed, as the long swoop’s does'],[qm(x,Q(a*a,b*b)),'the period is taken to go as the stiffness, not its root'],[x,'the period is taken to be set by the fin alone']]);
T('24·aero.wag','24·aero','seconds','seconds','the tail-wag technique',
  q=>{ if(F_r24aero(q.v)>20) return null; const c=pk(SP_r24aero.filter(([a,b])=>OK_r24aero(qm(q.v,Q(a,b)))&&WG_r24aero(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the undamped period of a plane’s tail wag at '+p.a+' m/s; the fin’s stiffness c grows as the speed squared and the period is 2π/√c: find the period at '+p.b+' m/s, in seconds',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>WG_r24aero(x,p.a,p.b));
/* roll-rate yaw: a plane's weight to the wrong-way turn from its roll, W × slant × s/4, the slant p(s/4)/V */
const RY_r24aero=[[Q(1,2),12,30],[Q(1,2),10,25],[Q(1,4),12,30],[Q(1,2),12,24],[Q(1,2),8,20]];
const SL_r24aero=(p,s,V)=>qd(qm(p,Q(s,4)),Q(V));
const WY_r24aero=(x,p,s,V)=>{ const t=qm(qm(x,SL_r24aero(p,s,V)),Q(s,4)); return V_r24aero(t,[[qd(t,Q(2)),'only one half of the wing is counted'],[qm(t,Q(4)),'the slant and the arm are taken at the tip, not a quarter span out'],[qm(x,SL_r24aero(p,s,V)),'the arm is left out']]); };
T('24·aero.yaw','24·aero','newtons','newton metres of turning push','the roll-rate yaw technique',
  q=>{ if(F_r24aero(q.v)>40000||F_r24aero(q.v)<2000) return null; const c=pk(RY_r24aero.filter(([p,s,V])=>OK_r24aero(qm(qm(q.v,SL_r24aero(p,s,V)),Q(s,4)))&&WY_r24aero(q.v,p,s,V).length===3)); return c?{p:c[0],s:c[1],V:c[2]}:null; },
  p=>'that is the weight of a plane rolling at '+String(p.p.p/p.p.q)+' radian a second at '+p.V+' m/s, its wing '+p.s+' m across; each half carries half the weight a quarter span out, where the air meets it slanted by p(s/4)/V, so one half’s lift tilts forward and the other’s back: find the turn swinging the nose away from the roll, in newton metres',
  (p,x)=>qm(qm(x,SL_r24aero(p.p,p.s,p.V)),Q(p.s,4)),
  (p,x)=>WY_r24aero(x,p.p,p.s,p.V));
/* spiral: a bank left alone to the bank some doubling or halving times later, φ₀e^(kt) */
const BK_r24aero=[[20,40,1],[25,75,1],[30,60,1],[20,20,1],[15,30,-1],[10,30,-1],[20,40,-1]];
const WK_r24aero=(x,T,t,g)=>{ const n=t/T, k=g>0?Q(Math.pow(2,n)):Q(1,Math.pow(2,n)); return V_r24aero(qm(x,k),g>0?[[qm(x,Q(n+1)),'the bank is taken to grow by its first size each doubling time, in a line'],[qm(x,Q(Math.pow(2,n-1))),'one doubling too few is counted'],[qm(x,Q(2*n)),'the doublings are multiplied by 2, not 2 raised to them'],[qm(x,Q(Math.pow(2,n+1))),'one doubling too many is counted']]
    :[[qm(x,Q(Math.pow(2,n))),'the tip rise is taken to make the bank grow'],[qm(x,Q(1,2*n)),'the halvings are multiplied by 2, not 2 raised to them'],[qm(x,Q(1,Math.pow(2,n-1))),'one halving too few is counted'],[qm(x,Q(1,Math.pow(2,n+1))),'one halving too many is counted']]); };
T('24·aero.spiral','24·aero','degrees of angle','degrees of angle','the spiral technique',
  q=>{ if(F_r24aero(q.v)>30) return null; const c=pk(BK_r24aero.filter(([T,t,g])=>{ const n=t/T, k=g>0?Q(Math.pow(2,n)):Q(1,Math.pow(2,n)); return OK_r24aero(qm(q.v,k))&&F_r24aero(qm(q.v,k))<=80&&WK_r24aero(q.v,T,t,g).length===3; })); return c?{T:c[0],t:c[1],g:c[2]}:null; },
  p=>'that is a plane’s bank when the pilot lets go; it obeys φ′ = kφ, and here the '+(p.g>0?'fin’s turning into the slip wins, so the bank doubles':'tip rise’s righting wins, so the bank halves')+' every '+p.T+' seconds, ln 2 over |k|: find the bank '+p.t+' seconds later, in degrees',
  (p,x)=>qm(x,p.g>0?Q(Math.pow(2,p.t/p.T)):Q(1,Math.pow(2,p.t/p.T))),
  (p,x)=>WK_r24aero(x,p.T,p.t,p.g));
//@src
S('24·aero.s_weight','24·aero','newtons','a light plane’s weight',()=>{ const n=pk([8000,10000,12000,16000,20000]), w=pk(WHO); return {v:Q(n),story:w+' reads a four-seat plane’s weight off its load sheet at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('24·aero.s_bank','24·aero','degrees of angle','a bank left alone',()=>{ const n=pk([2,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' lets go of the stick in a gentle bank over '+AT()+': '+n+' degrees.'}; });
