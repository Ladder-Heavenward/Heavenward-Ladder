/* 37·phys3 How Does a Scanner Read How Fast Water Settles and How Fast It Flows? (physics, rung 37). Techniques: null, map,
   small-flip, speed-turn.
   Numbers only from the page: after a full flip the pull is M₀(1 − 2e^(−t/T₁)), passing zero at T₁ ln 2, so the null wait goes as T₁;
   repeats of a tip α every R leave the fixed point M₀(1 − E) ÷ (1 − E cos α), E = e^(−R/T₁); a slope pair turns moving water by
   γG₀vτ², in proportion to the speed, the top speed π ÷ (γG₀τ²) turning half a turn (180 degrees), faster flow wrapping round.
   The shrink factors E, the tip of 60 degrees (cos 1/2), top speeds and waits are cases.
   No link: the best tip, cos α = E, gives an angle that is not exact; the fade times of the map technique carry no exact numbers. */
//@nl
const W_r37phys3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* map: after a full flip and a wait in which the missing part shrinks by a factor x, the pull is 1 − 2/x of M₀ */
nl('37·phys3.pull',{cite:'the map technique',mk:()=>({}),
  say:(p,x,nm)=>'nuclei are turned right over, so their pull starts at −M₀, and the wait before listening lets the missing part shrink by a factor of '+nm+'; give the pull then, as a share of M₀',
  f:x=>{ if(!x||!qlt(Q(2),x)) return null; const r=qa(Q(1),qn(qd(Q(2),x))); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r37phys3(qa(Q(1),qn(qd(Q(2),x))),[['the pull is taken to start at zero, not at −M₀',qa(Q(1),qn(qi(x)))],['the missing part is given, not the pull',qd(Q(2),x)],['the start is taken as −M₀ but the missing part as M₀ only',qi(x)]]),
  ln:(x,p,r)=>'M = M₀(1 − 2 ÷ '+qs(x)+') = '+r+' M₀'});
/* null: the wait that darkens a liquid goes as its settling time, T₁ ln 2 */
nl('37·phys3.null',{cite:'the null technique',mk:()=>({k:pick([Q(2),Q(3),Q(4),Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'a liquid goes dark when the listening comes '+nm+' ms after a full flip; give the wait, in ms, that darkens a liquid whose settling time is '+qs(p.k)+' times as long',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,p.k); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r37phys3(qm(x,p.k),[['the wait is divided by the ratio, not multiplied',qd(x,p.k)],['the wait is taken to be the same for every liquid',x],['the ratio is squared',qm(x,qm(p.k,p.k))]]),
  ln:(x,p,r)=>'T₁ ln 2 grows as T₁: '+qs(x)+' · '+qs(p.k)+' = '+r+' ms'});
/* small-flip: tips of 60 degrees, E = 1/x, fixed point (1 − E) ÷ (1 − E/2) of M₀ */
nl('37·phys3.steady',{cite:'the small-flip technique',mk:()=>({}),
  say:(p,x,nm)=>'tips of 60 degrees, whose cosine is 1/2, are repeated so fast that each wait shrinks the missing pull by a factor of '+nm+'; give the pull along the field it settles to, as a share of M₀',
  f:x=>{ const n=wh(x); if(!n||n<2) return null; const E=Q(1,n), r=qd(qa(Q(1),qn(E)),qa(Q(1),qn(qm(E,Q(1,2))))); return r.q<=12&&r.p<=999?r:null; },
  w:x=>{ const E=Q(1,wh(x)); return W_r37phys3(qd(qa(Q(1),qn(E)),qa(Q(1),qn(qm(E,Q(1,2))))),[['the tip is ignored, as if the pull grew back from zero each time',qa(Q(1),qn(E))],['the sign below is turned: 1 + E cos α',qd(qa(Q(1),qn(E)),qa(Q(1),qm(E,Q(1,2))))],['the cosine is left out below, as for a tip of zero',Q(1)]]); },
  ln:(x,p,r)=>'E = 1/'+qs(x)+': M* = (1 − E) ÷ (1 − E · 1/2) = '+r+' M₀'});
/* speed-turn: the top speed goes as 1 ÷ (G₀τ²) */
nl('37·phys3.top',{cite:'the speed-turn technique',mk:()=>pick([{t:'each slope held twice as long',k:Q(1,4),a:Q(1,2)},{t:'each slope held half as long',k:Q(4),a:Q(2)},{t:'the slopes twice as steep',k:Q(1,2),a:Q(1,4)},{t:'the slopes half as steep',k:Q(2),a:Q(4)}]),
  say:(p,x,nm)=>'a flow scan has a top speed of '+nm+' cm a second; give the top speed with '+p.t+', all else the same',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,p.k); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r37phys3(qm(x,p.k),[['the change is taken the wrong way round',qd(x,p.k)],[p.a.p===1&&p.a.q===2||p.a.p===2?'the time is taken to count once, not squared':'the slope is taken to count squared, like the time',qm(x,p.a)],['the top speed is taken to stay the same',x]]),
  ln:(x,p,r)=>'top speed goes as 1 ÷ (G₀τ²): '+qs(x)+' · '+qs(p.k)+' = '+r});
/* speed-turn: flow at r times the top speed V (V < flow < 2V) wraps round and reads backward at 2V − v */
nl('37·phys3.wrap',{cite:'the speed-turn technique',mk:()=>({r:pick([Q(5,4),Q(5,3),Q(7,4),Q(6,5)])}),
  say:(p,x,nm)=>'water flows at '+nm+' cm a second, which is '+qs(p.r)+' times the top speed of the flow scan, the speed that turns half a turn; give the speed, in cm a second, at which it seems to flow backward',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,qd(qa(Q(2),qn(p.r)),p.r)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const V=qd(x,p.r); return W_r37phys3(qm(x,qd(qa(Q(2),qn(p.r)),p.r)),[['the top speed is taken off the flow',qa(x,qn(V))],['the flow is taken to read as it is',x],['the top speed is taken as the reading',V]]); },
  ln:(x,p,r)=>{ const V=qd(x,p.r); return 'top speed '+qs(x)+' ÷ '+qs(p.r)+' = '+qs(V)+'; a whole turn is 2 · '+qs(V)+': 2 · '+qs(V)+' − '+qs(x)+' = '+r+' backward'; }});
sd('37·phys3.counts','37·phys3','shrink factors, waits and speeds',()=>pick([pick([3,4,5,6,8]),pick([2,3,4,5,6]),pick([60,70,90,100,150,170])]));
//@st
const D_r37phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q, n=0; if(!isFinite(f)) return false; while(f>=1000&&n<8){ f/=1000; n++; } while(f<1&&n<8){ f*=1000; n++; } return f>=1&&f<1000&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r37phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r37phys3(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* speed-turn: a flow speed to the turn a slope pair gives it, 180 degrees at the top speed */
const TW_r37phys3=(x,V)=>V_r37phys3(qm(x,Q(180,V)),[[qm(x,Q(360,V)),'the top speed is taken to turn a whole turn, not half'],[qm(x,Q(90,V)),'the top speed is taken to turn a quarter turn'],[qa(Q(180),qn(qm(x,Q(180,V)))),'the turn is counted from the top speed down']]);
T('37·phys3.turn','37·phys3','centimetres a second','degrees','the speed-turn technique',
  q=>{ const V=pk([50,60,80,90,100,120,150,200].filter(V=>qf(q.v)<V&&nice(qm(q.v,Q(180,V)))&&D_r37phys3(qm(q.v,Q(180,V)))&&TW_r37phys3(q.v,V).length===3)); return V?{V}:null; },
  p=>'that is the speed of water along a pipe in a flow scan whose slope pair is set for a top speed of '+p.V+' cm a second, the speed that turns half a turn, 180 degrees; the turn is in proportion to the speed: find the turn, in degrees',
  (p,x)=>qm(x,Q(180,p.V)),
  (p,x)=>TW_r37phys3(x,p.V));
//@src
S('37·phys3.s_pipe','37·phys3','centimetres a second','water pumped through a pipe',()=>{ const n=pk([20,30,40,45,50,60,75]), w=pk(WHO); return {v:Q(n),story:w+' pumps water through a plastic pipe in a lab scanner at '+AT()+': it runs at '+n+' centimetres a second.'}; });
