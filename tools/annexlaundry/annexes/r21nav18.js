/* 21·nav18 How Do You Get There by Coasting? (navigation, rung 21). Techniques: hop, window, leftover-speed, swing-back, three-push,
   go-between, visitor. Numbers only from the page: a hop climbs v²/2g higher and floats 2v/g (1.1 km/s: 62 km, 224 s), g = 9.8; the pad
   needs D ≥ 2v, once round v + D ≥ 7.6 km/s, orbit 7.8; v_p = √(v∞² + 2GM/r_p) (2.9 and 11.0 km/s); the near end of a transfer is the
   circle speed times √(2r₂/(r₁ + r₂)); the window period is 1/(1 − 1/P) (Mars 1.881: 2.135 years), a = T to the power 2/3, far end
   2a − 1. Burnout speeds, escape speeds, width ratios and periods are cases chosen so the roots come out exact.
   No link: the three-push total carries √2 − 1, never exact; the visitor technique's 1/a and leftover speed √(−GM/a) need GM = 29.8²,
   exact at no speed the page uses. */
//@nl
const W3_r21nav18=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* window: each way home is a test on the speed so far and the change of speed left */
nl('21·nav18.escape',{cite:'the window technique',mk:()=>pick([{k:'pad'},{k:'orbit',t:Q(39,5),ts:'7.8'},{k:'round',t:Q(38,5),ts:'7.6'}]),
  say:(p,x,nm)=>'a winged craft climbing to orbit has reached '+nm+' km/s when an engine stops; '+(p.k==='pad'?'to go back to the pad it must turn its speed round':p.k==='orbit'?'to stay up it needs '+p.ts+' km/s':'to go once round and glide home it needs '+p.ts+' km/s')+'; give the least change of speed, in km/s, the tanks must still give',
  f:(x,p)=>x&&x.p>0&&x.q>=1?(p.k==='pad'?qm(x,Q(2)):((x.p/x.q)<(p.t.p/p.t.q)?qa(p.t,qn(x)):null)):null,
  w:(x,p)=>p.k==='pad'?W3_r21nav18(qm(x,Q(2)),[['only stopping is counted, not coming back',x],['the speed is doubled twice',qm(x,Q(4))],['half the speed is taken',qm(x,Q(1,2))]])
    :W3_r21nav18(qa(p.t,qn(x)),[['the speed so far is added',qa(p.t,x)],['the speed so far is forgotten',p.t],['the speed so far is given',x]]),
  ln:(x,p,r)=>p.k==='pad'?'D ≥ 2v = 2 × '+qs(x)+' = '+r:'D ≥ '+p.ts+' − '+qs(x)+' = '+r});
/* go-between: the two planets come back into the same places every 1/(1 − 1/P) years */
nl('21·nav18.lap',{cite:'the go-between technique',mk:()=>({}),
  say:(p,x,nm)=>'an outer planet goes round the sun once in '+nm+' years, the earth once in 1; give the years before the two come back into the same places relative to each other',
  f:x=>x&&x.p>x.q&&x.q>=1?qd(x,qa(x,Q(-1))):null,
  w:x=>W3_r21nav18(qd(x,qa(x,Q(-1))),[['the periods are taken away',qa(x,Q(-1))],['the periods are added in the bottom',qd(x,qa(x,Q(1)))],['the planet’s own period is given',x],['one over the difference is taken',qd(Q(1),qa(x,Q(-1)))]]),
  ln:(x,p,r)=>'1 ÷ (1 − 1/'+qs(x)+') = '+r});
/* go-between: an orbit of period T years about the sun, near end at 1, reaches out to 2a − 1 with a = T to the power 2/3 */
const CR_r21nav18=n=>{ const r=Math.round(Math.cbrt(n)); return r*r*r===n?r:null; };
nl('21·nav18.far',{cite:'the go-between technique',mk:()=>({}),
  say:(p,x,nm)=>'a ship’s orbit about the sun takes '+nm+' years and comes nearest at the earth’s distance, 1; by the third law half its long axis is the period to the power 2/3: give the far end, in earth distances',
  f:x=>{ if(!(x&&x.p>x.q&&x.q>=1)) return null; const a=CR_r21nav18(x.p), b=CR_r21nav18(x.q); return a&&b?qa(qm(Q(2),Q(a*a,b*b)),Q(-1)):null; },
  w:x=>{ const a=CR_r21nav18(x.p), b=CR_r21nav18(x.q), h=Q(a*a,b*b); return W3_r21nav18(qa(qm(Q(2),h),Q(-1)),[['the near end is not taken off',qm(Q(2),h)],['half the long axis is given',h],['the period is used as half the long axis',qa(qm(Q(2),x),Q(-1))]]); },
  ln:(x,p,r)=>{ const a=CR_r21nav18(x.p), b=CR_r21nav18(x.q); return 'a = '+qs(x)+' to the 2/3 = '+qs(Q(a*a,b*b))+', far end 2a − 1 = '+r; }});
sd('21·nav18.counts','21·nav18','speeds, planet periods and orbit periods',()=>pick([pick([Q(4,5),Q(8,5),Q(13,5),5]),pick([2,3,4,Q(3,2)]),pick([8,27,Q(27,8),64])]));
//@st
const OK_r21nav18=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav18=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav18(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav18=a=>a.p/a.q, D_r21nav18=(a,b)=>qa(a,qn(b));
const SQ_r21nav18=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* hop: metres a second at burnout to metres more climb, v²/2g */
T('21·nav18.hop','21·nav18','metres a second','metres','the hop technique',
  (q,c)=>{ const v=F_r21nav18(q.v); if(v<10||v>3000) return null; const h=qd(qm(q.v,q.v),Q(98,5)); return OK_r21nav18(h,'metres')?{}:null; },
  ()=>'that is the speed of a research rocket climbing straight up when its motor burns out; it then coasts like a stone thrown upward, with the pull 9.8 m/s² as on the ground, and climbs the speed squared over twice the pull higher: find how much higher, in metres',
  (p,x)=>qd(qm(x,x),Q(98,5)),
  (p,x)=>V_r21nav18(qd(qm(x,x),Q(98,5)),'metres',[[qd(qm(x,x),Q(49,5)),'the 2 is forgotten'],[qd(x,Q(98,5)),'the speed is not squared'],[qd(qm(x,x),Q(2)),'the pull is left out'],[qd(qm(x,x),Q(20)),'the pull is taken as 10 m/s²'],[qd(qm(x,x),Q(49,10)),'the speed times the whole floating time is taken']]));
/* hop: metres a second at burnout to seconds of floating, 2v/g */
T('21·nav18.float','21·nav18','metres a second','seconds','the hop technique',
  q=>{ const v=F_r21nav18(q.v); return v>=10&&v<=3000&&OK_r21nav18(qd(qm(q.v,Q(2)),Q(49,5)),'seconds')?{}:null; },
  ()=>'that is the speed of a research rocket climbing straight up when its motor burns out; everything aboard then floats while it rises and falls back to the same height, for twice the speed over the pull of 9.8 m/s²: find the floating time in seconds',
  (p,x)=>qd(qm(x,Q(2)),Q(49,5)),
  (p,x)=>V_r21nav18(qd(qm(x,Q(2)),Q(49,5)),'seconds',[[qd(x,Q(49,5)),'only the rise is timed'],[qm(x,Q(49,5)),'the speed is multiplied by the pull'],[qd(qm(x,Q(4)),Q(49,5)),'the time is doubled twice'],[qd(x,Q(5)),'the pull is taken as 10 m/s²']]));
/* leftover-speed: metres a second of leftover speed to metres a second at the burn, √(v∞² + v_esc²) */
T('21·nav18.leave','21·nav18','metres a second','metres a second','the leftover-speed technique',
  (q,c)=>{ if(q.v.q!==1) return null; const v=q.v.p; if(v<100||v>20000) return null; const e=pk(Array.from({length:191},(_,i)=>1000+100*i).filter(e=>{ const r=SQ_r21nav18(v*v+e*e); return r&&OK_r21nav18(Q(r),'metres a second'); })); return e?{e,r:SQ_r21nav18(v*v+e*e)}:null; },
  p=>'that is the leftover speed a probe must keep once it is clear of a planet; it leaves from a low orbit where the escape speed is '+p.e.toLocaleString('en-US')+' m/s, and energy kept on the coast makes the speed at the burn the root of the sum of the two speeds squared: find the speed at the burn in metres a second',
  (p,x)=>Q(p.r),
  (p,x)=>V_r21nav18(Q(p.r),'metres a second',[[qa(x,Q(p.e)),'the two speeds are added straight'],[Q(p.e),'the leftover speed is forgotten'],[D_r21nav18(Q(p.e),x),'the leftover speed is taken off'],[D_r21nav18(x,Q(p.e)),'the escape speed is taken off']]));
/* swing-back: metres a second round the low circle to the near end of a transfer ellipse, × √(2k/(1 + k)) */
T('21·nav18.swing','21·nav18','metres a second','metres a second','the swing-back technique',
  q=>{ const v=F_r21nav18(q.v); if(v<100||v>20000) return null; const C=pk([['8 times',Q(4,3),Q(16,9)],['18/7 times',Q(6,5),Q(36,25)],['25/7 times',Q(5,4),Q(25,16)],['49 times',Q(7,5),Q(49,25)]].filter(c=>OK_r21nav18(qm(q.v,c[1]),'metres a second'))); return C?{k:C[0],f:C[1],f2:C[2]}:null; },
  p=>'that is the speed round a low circle about a planet; one push forward puts the craft on an ellipse whose far end is '+p.k+' as far from the centre, and the near end then needs the circle speed times the square root of twice that ratio over one plus it: find the speed after the push, in metres a second',
  (p,x)=>qm(x,p.f),
  (p,x)=>V_r21nav18(qm(x,p.f),'metres a second',[[qm(x,p.f2),'the square root is forgotten'],[x,'the circle speed is kept'],[qd(x,p.f),'the circle speed is divided by the root'],[qm(x,qa(p.f,Q(-1))),'the push itself is given, not the speed after it']]));
//@src
S('21·nav18.s_burn','21·nav18','metres a second','a rocket at burnout',()=>{ const n=pk([490,700,980,1400,1960]), w=pk(WHO); return {v:Q(n),story:w+' reads a research rocket’s speed at burnout off the tracking at '+AT()+': '+n.toLocaleString('en-US')+' metres a second.'}; });
S('21·nav18.s_left','21·nav18','metres a second','a probe’s leftover speed',()=>{ const n=pk([3000,4000,5000,6000,7000,8000,9000]), w=pk(WHO); return {v:Q(n),story:w+' works out the leftover speed a probe must keep beyond a planet’s reach at '+AT()+': '+n.toLocaleString('en-US')+' metres a second.'}; });
