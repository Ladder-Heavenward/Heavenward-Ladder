/* 21·phys9 Which Way Is a Microphone Listening? (physics, rung 21). Techniques: hearing-shape, room-share, flat-surface, dish,
   near-sound, wall-hugging, direction-signal. Numbers only from the page: shape a + b cos θ with b = 1 − a, silent where cos θ = −a/b,
   so the silent angle's cosine measured from straight behind is a/b; room share a² + b²/3, a microphone with room share q standing
   1/√q times as far; extra path 2h sin α, first cancelled pitch c ÷ (2 × path), c = 343 m/s; a dish gathers almost nothing below the
   pitch whose wavelength is its width, c ÷ D, and hears a width of about λ/D radian; near voice falls by d/(r + d) across the gap; a wall-hugging ray stays within R(1 − cos α)
   of the wall; ring decoding gain (W + 2X cos θₖ + 2Y sin θₖ)/N, 3/N for the speaker the sound faces. Angles with sines 1/2, 1 and
   3/5, cosines 4/5 and 24/25 and the other sizes are made-up exact cases.
   No link: a dish's gain (πD/λ)² and the near-sound favour λ/(2π(r + d)) carry π. */
//@nl
const W3_r21phys9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys9=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const isq_r21phys9=n=>{ const s=Math.round(Math.sqrt(n)); return n>0&&s*s===n?s:null; };
/* hearing-shape: share a of pressure capsule, b = 1 − a of ribbon: silent where the angle from straight behind has cosine a/b */
nl('21·phys9.null',{cite:'the hearing-shape technique',mk:()=>({}),
  say:(p,x,nm)=>'a microphone mixes a share '+nm+' of a pressure capsule with the rest of a pressure-difference capsule; it is silent where cos θ = −a/b: give the cosine of that silent angle measured from straight behind',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)||2*x.p>x.q) return null; const r=qd(x,qa(Q(1),qn(x))); return ok_r21phys9(r)?r:null; },
  w:x=>{ const b=qa(Q(1),qn(x)); return W3_r21phys9(qd(x,b),[['the share a is used alone',x],['b over a is taken',qd(b,x)],['a over a + b, the whole, is taken',qd(x,qa(Q(1),x))]]); },
  ln:(x,p,r)=>'a ÷ b = '+qs(x)+' ÷ (1 − '+qs(x)+') = '+r});
/* room-share: a² + b²/3, b = 1 − a */
nl('21·phys9.room',{cite:'the room-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a microphone’s hearing shape is a + b cos θ with a = '+nm+' and b = 1 − a; give its room share, the power it takes in from sound arriving equally from every direction over its power straight ahead',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)||x.p>x.q) return null; const b=qa(Q(1),qn(x)), r=qa(qm(x,x),qd(qm(b,b),Q(3))); return ok_r21phys9(r)?r:null; },
  w:x=>{ const b=qa(Q(1),qn(x)); return W3_r21phys9(qa(qm(x,x),qd(qm(b,b),Q(3))),[['the squares are not taken',qa(x,qd(b,Q(3)))],['the 1/3 is left off b²',qa(qm(x,x),qm(b,b))],['the odd part 2ab is kept, as if it did not cancel',qa(qa(qm(x,x),qd(qm(b,b),Q(3))),qm(Q(2),qm(x,b)))]]); },
  ln:(x,p,r)=>{ const b=qa(Q(1),qn(x)); return qs(x)+'² + '+qs(b)+'² ÷ 3 = '+r; }});
/* room-share: a microphone with room share 1/n can stand √n times as far for the same balance */
nl('21·phys9.far',{cite:'the room-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a microphone takes in one part in '+nm+' of the echo an all-round one does, its room share; give how many times as far from the choir it can stand for the same balance of straight sound and echo',
  f:x=>{ const n=wh(x); if(!(n>=4)) return null; const s=isq_r21phys9(n); return s?Q(s):null; },
  w:x=>{ const n=wh(x), s=isq_r21phys9(n)||1; return W3_r21phys9(Q(s),[['the square root is not taken',n],['the root is taken but not turned over',Q(1,s)],['the root is halved',Q(s,2)]]); },
  ln:(x,p,r)=>'1 ÷ √(1/'+qs(x)+') = '+r});
/* near-sound: a near voice falls by d/(r + d) of its pressure across a gap of d */
nl('21·phys9.near',{cite:'the near-sound technique',mk:()=>({d:pick([1,2,Q(1,2)])}),
  say:(p,x,nm)=>'a headset’s pressure-difference capsule has its near face '+nm+' cm from the lips and its two faces '+qs(Q(p.d))+' cm apart; pressure from a near source falls as one over the distance: give the share by which the voice differs across the gap',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(Q(p.d),qa(x,Q(p.d))); return ok_r21phys9(r)?r:null; },
  w:(x,p)=>W3_r21phys9(qd(Q(p.d),qa(x,Q(p.d))),[['the gap is set over the near distance alone',qd(Q(p.d),x)],['the near distance is set over the far',qd(x,qa(x,Q(p.d)))],['the pressure is taken to fall as one over the distance squared',qa(Q(1),qn(qd(qm(x,x),qm(qa(x,Q(p.d)),qa(x,Q(p.d))))))]]),
  ln:(x,p,r)=>qs(Q(p.d))+' ÷ ('+qs(x)+' + '+qs(Q(p.d))+') = '+r});
/* direction-signal: N speakers evenly round a ring, the one the sound faces gets (1 + 2)/N of it */
nl('21·phys9.gain',{cite:'the direction-signal technique',mk:()=>({}),
  say:(p,x,nm)=>'four direction signals are played on a ring of '+nm+' speakers evenly spaced, for a sound coming straight from the first speaker’s bearing; the gain is (W + 2X cos θₖ + 2Y sin θₖ)/N: give the first speaker’s gain as a share of the sound',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(3,n):null; },
  w:x=>{ const n=wh(x); return W3_r21phys9(Q(3,n),[['the 2 on X is left out',Q(2,n)],['every speaker is given an equal share',Q(1,n)],['the share is not divided by N',3]]); },
  ln:(x,p,r)=>'(1 + 2 × 1 + 0) ÷ '+qs(x)+' = '+r});
sd('21·phys9.counts','21·phys9','microphone settings: shares, distances and speaker counts',()=>pick([pick([Q(1,4),Q(1,2),Q(1,3),Q(3,4),1]),pick([4,9,16,25,36]),pick([4,9,16,25,100]),pick([1,2,3,4,5]),pick([4,5,6,8])]));
//@st
const OK_r21phys9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21phys9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys9=a=>a.p/a.q;
/* flat-surface: a capsule h cm above a table, a far voice at α above it: first cancelled pitch c ÷ (2 × 2h sin α) */
T('21·phys9.cancel','21·phys9','centimetres','hertz','the flat-surface technique',
  (q,c)=>{ const s=pk([[Q(1,2),'at 30° above the table, sine 1/2'],[Q(1),'from straight above, sine 1'],[Q(3,5),'at an angle above the table whose sine is 3/5']].filter(([s])=>F_r21phys9(q.v)>=0.2&&F_r21phys9(q.v)<=100&&OK_r21phys9(qd(Q(343*100),qm(Q(4),qm(q.v,s))),'hertz'))); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is the height of a microphone above a hard table, and a far voice reaches it '+p.ss+'; its bounce goes 2h sin α farther, and the copies cancel at the pitch whose half wave is that, with sound at 343 m/s: find the lowest cancelled pitch in hertz',
  (p,x)=>qd(Q(34300),qm(Q(4),qm(x,p.s))),
  (p,x)=>V_r21phys9(qd(Q(34300),qm(Q(4),qm(x,p.s))),'hertz',[[qd(Q(34300),qm(Q(2),qm(x,p.s))),'the whole wave is taken, not the half'],[qd(Q(34300),qm(Q(4),x)),'the sine is left out'],[qd(Q(34300),qm(Q(2),x)),'the 2 and the sine are both left out'],[qd(qm(Q(34300),Q(3)),qm(Q(4),qm(x,p.s))),'the second cancelled pitch, three times the first, is given']]));
/* dish: a dish D m across gathers almost nothing below the pitch whose wavelength is its width, c ÷ D; its hearing width λ/D is 1/k radian at k c ÷ D */
T('21·phys9.dish','21·phys9','metres','hertz','the dish technique',
  (q,c)=>{ const k=pk([1,2,4,5,10].filter(k=>F_r21phys9(q.v)>=0.05&&F_r21phys9(q.v)<=20&&OK_r21phys9(qd(Q(343*k),q.v),'hertz'))); return k?{k}:null; },
  p=>'that is the width of a parabolic dish with a microphone at its focus, and sound runs 343 m/s; '+(p.k===1?'below the pitch whose wavelength is the dish’s width it gathers almost nothing: find that pitch in hertz':'its hearing width is about the wavelength over the width, in radians: find the pitch at which it hears a width of 1/'+p.k+' radian, in hertz'),
  (p,x)=>qd(Q(343*p.k),x),
  (p,x)=>V_r21phys9(qd(Q(343*p.k),x),'hertz',[[qd(Q(343*p.k),qm(Q(2),x)),'the width is taken as half a wavelength'],[qm(Q(343),qd(x,Q(p.k))),'the speed is multiplied by the width'],[qd(Q(686*p.k),x),'the width is taken as a whole wavelength there and back'],[qd(Q(343),qm(x,Q(p.k))),'the width in radians is multiplied in, not divided'],[qd(Q(343),x),'the lowest pitch is given']].filter((a,i)=>p.k>1||i<3)));
/* wall-hugging: a ray leaving along a round wall at α stays within R(1 − cos α) of it */
T('21·phys9.band','21·phys9','metres','metres','the wall-hugging technique',
  q=>{ const c=pk([[Q(4,5),'4/5'],[Q(24,25),'24/25'],[Q(12,13),'12/13'],[Q(3,5),'3/5']].filter(([co])=>F_r21phys9(q.v)>=2&&F_r21phys9(q.v)<=200&&OK_r21phys9(qm(q.v,qa(Q(1),qn(co))),'metres'))); return c?{co:c[0],s:c[1]}:null; },
  p=>'that is the radius of a round hall, and a whisper leaves along its wall at an angle α to it whose cosine is '+p.s+'; every chord passes R cos α from the centre: find the width of the band beside the wall that the sound stays in, in metres',
  (p,x)=>qm(x,qa(Q(1),qn(p.co))),
  (p,x)=>V_r21phys9(qm(x,qa(Q(1),qn(p.co))),'metres',[[qm(x,p.co),'the nearest distance to the centre is given, not the band'],[qm(x,qm(Q(2),qa(Q(1),qn(p.co)))),'the hall’s width is used for its radius'],[qd(x,qa(Q(1),qn(p.co))),'the radius is divided by 1 − cos α']]));
//@src
S('21·phys9.s_dish','21·phys9','metres','a recording dish',()=>{ const n=pk([[Q(7,20),'0.35'],[Q(1,2),'0.5'],[Q(7,10),'0.7'],[Q(7,5),'1.4'],[Q(1,4),'0.25']]), w=pk(WHO); return {v:n[0],story:w+' takes a microphone with a parabolic dish to record birdsong at '+AT()+': the dish is '+n[1]+' metres across.'}; });
S('21·phys9.s_mic','21·phys9','centimetres','a microphone on a table',()=>{ const n=pk([5,10,20,25,35,50]), w=pk(WHO); return {v:Q(n),story:w+' stands a microphone on a short stand on a meeting table at '+AT()+': the capsule is '+n+' cm above the tabletop.'}; });
