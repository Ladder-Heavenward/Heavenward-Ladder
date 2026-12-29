/* 21·meas2 How Do You Find a Flaw Without Cutting? (measuring instruments, rung 21). Techniques: echo-place, tip, shadow, surface,
   stirred-current, rebound, four-probe, leak-flow, two-coil. Numbers only from the page: depth 40 × 8.1/13.5 = 24 mm; slow wave 3.24 and
   fast 5.92 mm a microsecond, path speed × time over two, depth path × cos θ and along path × sin θ, 60° in steel; probes 80 mm apart,
   tip depth √((ct/2)² − S²), 50 and 40 give 30 as a 3-4-5 case; shadow shift m = Sh/(D − h), h = mD/(S + m), D 600 mm, S 100 mm; depth
   0.85 mm at 10 000 a second, as one over √f; maker’s line 30 to 22 and 45 to 46 MPa; leak V Δp / Δt, 2 L and 50 Pa in 60 s; plain-ground
   ratio 60/50, reduced ratio read over plain; sin θ + s sin(θ − π/2) of height √(1 + s²). Other thicknesses, echo times, slants, gaps,
   shifts, rates, medians, volumes, distances and shares are cases.
   No link: surface (it says which crack shows, a share at a fixed angle with nothing coming in) and four-probe (2πa V/I always holds π). */
//@nl
const W3_r21meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r21meas2=v=>v&&sm(v)&&v.p>0?v:null;
const ISQ_r21meas2=n=>{ if(n<0||!Number.isInteger(n)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const SQ_r21meas2=v=>{ if(!v||v.p<=0) return null; const a=ISQ_r21meas2(v.p), b=ISQ_r21meas2(v.q); return a!==null&&b!==null?Q(a,b):null; };
/* rebound: the median rebound number read along the maker's line, 22 MPa at 30 rising 1.6 for each step */
nl('21·meas2.rebound',{cite:'the rebound technique',mk:()=>({}),
  say:(p,x,nm)=>'the median of a dozen rebound-hammer readings on a patch of concrete is '+nm+', and the maker’s line for the hammer held level runs from 22 MPa at 30 to 46 MPa at 45; give the strength, in MPa',
  f:x=>qpos(x)&&qlt(Q(20),x)&&qlt(x,Q(61))?R_r21meas2(qa(Q(22),qm(Q(8,5),qsub(x,Q(30))))):null,
  w:x=>W3_r21meas2(qa(Q(22),qm(Q(8,5),qsub(x,Q(30)))),[['the line is read from nothing, not from 30',qm(Q(8,5),x)],['the 30 is not taken off before the slope',qa(Q(22),qm(Q(8,5),x))],['the line is taken to rise one MPa for each step',qa(Q(22),qsub(x,Q(30)))]]),
  ln:(x,p,r)=>'22 + 1.6 × ('+qs(x)+' − 30) = '+r});
/* leak-flow: a sealed volume's pressure drop over the time, times the volume */
nl('21·meas2.leak',{cite:'the leak-flow technique',mk:()=>pick([[2,60],[1,60],[2,30],[5,60],[1,10],[3,60],[4,100]]),
  say:(p,x,nm)=>'a sealed '+p[0]+' L housing, held at steady warmth, loses '+nm+' pascals of pressure in '+p[1]+' seconds; give its leak flow, the volume times the drop each second, in pascal litres a second',
  f:(x,p)=>qpos(x)?R_r21meas2(qd(qm(x,Q(p[0])),Q(p[1]))):null,
  w:(x,p)=>W3_r21meas2(qd(qm(x,Q(p[0])),Q(p[1])),[['the volume is left out',qd(x,Q(p[1]))],['the time is left out',qm(x,Q(p[0]))],['the time is multiplied in',qm(qm(x,Q(p[0])),Q(p[1]))],['the volume is divided by',qd(x,Q(p[0]*p[1]))]]),
  ln:(x,p,r)=>p[0]+' × '+qs(x)+' ÷ '+p[1]+' = '+r});
/* two-coil: the read ratio over the plain-ground ratio, (d + 10)/d for coils d and d + 10 m from the wire */
nl('21·meas2.reduce',{cite:'the two-coil technique',mk:()=>({d:pick([50,40,20,10,30])}),
  say:(p,x,nm)=>'two pick-up coils 10 m apart, the nearer '+p.d+' m from a long wire, read a ratio of swings of '+nm+'; over plain ground the field falls as one over the distance: give the reduced ratio',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))?R_r21meas2(qd(qm(x,Q(p.d)),Q(p.d+10))):null,
  w:(x,p)=>W3_r21meas2(qd(qm(x,Q(p.d)),Q(p.d+10)),[['the ratio is read as it is, not divided by plain ground’s',x],['the plain-ground ratio is multiplied in',qd(qm(x,Q(p.d+10)),Q(p.d))],['the plain-ground ratio is taken off',qsub(x,Q(p.d+10,p.d))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+(p.d+10)+'/'+p.d+') = '+r});
/* two-coil: the wire's wave and the ore's, a share s a quarter turn behind, make one wave of height √(1 + s²) */
nl('21·meas2.sum',{cite:'the two-coil technique',mk:()=>({s:pick([Q(3,4),Q(4,3),Q(5,12),Q(12,5)])}),
  say:(p,x,nm)=>'near buried ore a coil feels the wire’s swinging field, of height '+nm+', and the ore’s, '+qs(p.s)+' of that and a quarter turn behind; by the sum formulas they make one wave: give its height',
  f:(x,p)=>qpos(x)?R_r21meas2(qm(x,SQ_r21meas2(qa(Q(1),qm(p.s,p.s))))):null,
  w:(x,p)=>W3_r21meas2(qm(x,SQ_r21meas2(qa(Q(1),qm(p.s,p.s)))),[['the heights are added as if in step',qm(x,qa(Q(1),p.s))],['the root is not taken',qm(x,qa(Q(1),qm(p.s,p.s)))],['the ore’s share is taken off',qlt(p.s,Q(1))?qm(x,qsub(Q(1),p.s)):null],['the ore’s part is taken alone',qm(x,p.s)]]),
  ln:(x,p,r)=>qs(x)+' × √(1 + '+qs(p.s)+'²) = '+qs(x)+' × '+qs(SQ_r21meas2(qa(Q(1),qm(p.s,p.s))))+' = '+r});
sd('21·meas2.counts','21·meas2','medians, drops, ratios and shares',()=>pick([pick([36,38,40,45,50]),pick([30,50,60,120]),pick([Q(33,25),Q(6,5),Q(3,2),2]),pick([Q(3,4),Q(4,3),Q(5,12),Q(12,5)])]));
//@st
const OK_r21meas2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; if(v.q<=12&&v.p<=60000) return true; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21meas2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21meas2=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ const r=F(p,q.v); return r&&OK_r21meas2(r,u)&&W(p,q.v).length>=3; }); return ok.length?pk(ok):null; };
const QF_r21meas2=v=>v.p/v.q, SUB_r21meas2=(a,b)=>qa(a,qn(b));
const ISQ_r21meas2s=n=>{ if(n<0||!Number.isSafeInteger(n)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const SQ_r21meas2s=v=>{ if(!v||v.p<=0) return null; const a=ISQ_r21meas2s(v.p), b=ISQ_r21meas2s(v.q); return a!==null&&b!==null?Q(a,b):null; };
/* echo-place: a plate's thickness to a flaw's depth, by the share of the far face's echo time */
const F_r21meas2_ratio=(p,x)=>qm(x,qd(p.a,p.b)),
  W_r21meas2_ratio=(p,x)=>V_r21meas2(F_r21meas2_ratio(p,x),'millimetres',[[qm(x,qd(p.b,p.a)),'the times are put the wrong way up'],[qm(x,qd(p.a,qm(Q(2),p.b))),'the share is halved as if for there and back, though both echoes go there and back'],[qm(x,qd(SUB_r21meas2(p.b,p.a),p.b)),'the depth is measured up from the far face']]);
T('21·meas2.ratio','21·meas2','millimetres','millimetres','the echo-place technique',
  q=>q&&q.v&&QF_r21meas2(q.v)>=2&&QF_r21meas2(q.v)<=2000?P_r21meas2(q,[[Q(81,10),Q(27,2)],[Q(5),Q(10)],[Q(6),Q(8)],[Q(4),Q(12)],[Q(9),Q(12)],[Q(2),Q(8)],[Q(3),Q(5)]].map(([a,b])=>({a,b})),F_r21meas2_ratio,W_r21meas2_ratio,'millimetres'):null,
  p=>'that is the thickness of a steel plate tested with a probe pointing straight down; the far face’s echo returns after '+qs(p.b)+' microseconds and a flaw’s after '+qs(p.a)+': find the flaw’s depth in millimetres',
  F_r21meas2_ratio,W_r21meas2_ratio);
/* echo-place: an echo time to the sound's one-way path, the speed times half the time */
const F_r21meas2_path=(p,x)=>qm(x,qd(p.c,Q(2))),
  W_r21meas2_path=(p,x)=>V_r21meas2(F_r21meas2_path(p,x),'millimetres',[[qm(x,p.c),'the time is not halved, though the sound goes there and back'],[qm(x,qd(p.c,Q(4))),'the time is halved twice'],[qm(x,qd(qe(p.c,Q(81,25))?Q(148,25):Q(81,25),Q(2))),'the other kind of wave’s speed is used']]);
T('21·meas2.path','21·meas2','microseconds','millimetres','the echo-place technique',
  q=>q&&q.v&&QF_r21meas2(q.v)>=1&&QF_r21meas2(q.v)<=500?P_r21meas2(q,[[Q(81,25),'the slower kind of wave an angled probe sends'],[Q(148,25),'the faster kind of wave a straight probe sends']].map(([c,k])=>({c,k})),F_r21meas2_path,W_r21meas2_path,'millimetres'):null,
  p=>'that is the time for an echo to come back from a flaw in steel, carried by '+p.k+', at '+qs(p.c)+' mm a microsecond: find the sound’s path from probe to flaw in millimetres',
  F_r21meas2_path,W_r21meas2_path);
/* echo-place: the one-way path at a slant to the flaw's depth (path × cos θ) or its distance along the surface (path × sin θ) */
const F_r21meas2_slant=(p,x)=>qm(x,p.k),
  W_r21meas2_slant=(p,x)=>V_r21meas2(F_r21meas2_slant(p,x),'millimetres',[[p.o?qm(x,p.o):null,'the sine and cosine are swapped'],[x,'the path itself is taken as the answer'],[qd(x,p.k),'the path is divided by the share, not multiplied'],[qm(x,qd(p.k,Q(2))),'the path is halved again']]);
T('21·meas2.slant','21·meas2','millimetres','millimetres','the echo-place technique',
  q=>q&&q.v&&QF_r21meas2(q.v)>=2&&QF_r21meas2(q.v)<=2000?P_r21meas2(q,[[Q(1,2),null,'60° from straight down','its depth below the surface'],[Q(3,5),Q(4,5),'a slant from straight down whose cosine is 3/5','its depth below the surface'],[Q(4,5),Q(3,5),'a slant from straight down whose cosine is 3/5','its distance along the surface from the probe'],[Q(4,5),Q(3,5),'a slant from straight down whose cosine is 4/5','its depth below the surface'],[Q(3,5),Q(4,5),'a slant from straight down whose cosine is 4/5','its distance along the surface from the probe']].map(([k,o,a,w])=>({k,o,a,w})),F_r21meas2_slant,W_r21meas2_slant,'millimetres'):null,
  p=>'that is the sound’s one-way path from an angled probe to a flaw in a weld, sent in at '+p.a+': find '+p.w+' in millimetres',
  F_r21meas2_slant,W_r21meas2_slant);
/* tip: the half path to a crack's tip to the tip's depth, √(half path² − S²) with probes 2S apart */
const F_r21meas2_tip=(p,x)=>SQ_r21meas2s(SUB_r21meas2(qm(x,x),Q(p.S*p.S))),
  W_r21meas2_tip=(p,x)=>V_r21meas2(F_r21meas2_tip(p,x),'millimetres',[[SUB_r21meas2(x,Q(p.S)),'the half gap is taken off the half path, not squares from squares'],[x,'the half path is taken as the depth'],[SQ_r21meas2s(SUB_r21meas2(qm(x,x),Q(4*p.S*p.S))),'the whole gap is used, not half'],[qa(x,Q(p.S)),'the half gap is added to the half path']]);
T('21·meas2.tip','21·meas2','millimetres','millimetres','the tip technique',
  (q,c)=>q&&q.v&&QF_r21meas2(q.v)>=5&&QF_r21meas2(q.v)<=1000?P_r21meas2(q,[40,30,24,20,25,50,36,48,60,12,15,16].filter(S=>S<QF_r21meas2(q.v)).map(S=>({S})),F_r21meas2_tip,W_r21meas2_tip,'millimetres'):null,
  p=>'that is the half path, probe to tip, of sound scattered from a crack’s tip midway between a sending and a listening probe '+(2*p.S)+' mm apart: find the tip’s depth in millimetres',
  F_r21meas2_tip,W_r21meas2_tip);
/* shadow: a shadow's shift to the flaw's height above the film, h = mD/(S + m) */
const F_r21meas2_shift=(p,x)=>qd(qm(x,Q(p.D)),qa(Q(p.S),x)),
  W_r21meas2_shift=(p,x)=>V_r21meas2(F_r21meas2_shift(p,x),'millimetres',[[qd(qm(x,Q(p.D)),Q(p.S)),'the shift is left out of the bottom'],[qd(qm(Q(p.S),x),SUB_r21meas2(Q(p.D),x)),'the forward rule for the shift is used, not run backwards'],[qd(qm(x,Q(p.S)),qa(Q(p.D),x)),'the source’s move and its distance are swapped'],[qlt(x,Q(p.S))?qd(qm(x,Q(p.D)),SUB_r21meas2(Q(p.S),x)):null,'the shift is taken off the source’s move, not added'],[qd(Q(p.D),qa(Q(p.S),x)),'the shift is left off the top']]);
T('21·meas2.shift','21·meas2','millimetres','millimetres','the shadow technique',
  (q,c)=>q&&q.v&&QF_r21meas2(q.v)<=200?P_r21meas2(q,[300,400,500,600,800,900,1000,1200].flatMap(D=>[20,25,30,40,50,60,75,80,90,100,120,150,200].map(S=>({D,S}))).filter(p=>p.S*3<=p.D&&QF_r21meas2(q.v)*3<p.D).filter((p,i,a)=>{ const w=a.filter(z=>F_r21meas2_shift(z,q.v).q===1); return !w.length||F_r21meas2_shift(p,q.v).q===1; }),F_r21meas2_shift,W_r21meas2_shift,'millimetres'):null,
  p=>'that is how far a flaw’s shadow moves on the film when the X-ray source, '+p.D+' mm from the film, is moved '+p.S+' mm sideways for a second shot: find the flaw’s height above the film in millimetres',
  F_r21meas2_shift,W_r21meas2_shift);
/* stirred-current: a coil's swing rate to the depth the stirred loops reach, as one over √f: 0.85 mm at 10 000 a second in aluminium,
   or a depth measured at another rate in some metal, said as a case */
const F_r21meas2_depth=(p,x)=>{ const r=SQ_r21meas2s(qd(p.f0,x)); return r?qm(p.d0,r):null; },
  W_r21meas2_depth=(p,x)=>V_r21meas2(F_r21meas2_depth(p,x),'millimetres',[[qm(p.d0,qd(p.f0,x)),'the root is not taken'],[SQ_r21meas2s(qd(x,p.f0))?qm(p.d0,SQ_r21meas2s(qd(x,p.f0))):null,'a faster swing is taken to search deeper'],[p.d0,'the depth is taken not to change with the rate']]);
T('21·meas2.depth','21·meas2','hertz','millimetres','the stirred-current technique',
  (q,c)=>{ if(!q||!q.v||QF_r21meas2(q.v)<100||QF_r21meas2(q.v)>1e7) return null; const cs=[{f0:Q(10000),d0:Q(17,20),m:'aluminium'}]; for(const k of [Q(4),Q(9),Q(16),Q(1,4),Q(1,9)]) for(const d0 of [Q(1),Q(2),Q(1,2)]){ const f0=qm(q.v,k); if(f0.q===1&&f0.p>=1000&&f0.p%100===0&&f0.p<=1e7) cs.push({f0,d0,m:'a metal where the loops were measured to reach '+qs(d0)+' mm at '+f0.p.toLocaleString('en-US')+' a second'}); }
    return P_r21meas2(q,cs,F_r21meas2_depth,W_r21meas2_depth,'millimetres'); },
  p=>'that is how many times a second the current in a search coil swings over '+(p.m==='aluminium'?'aluminium, where the loops it stirs reach 0.85 mm at 10,000 a second':p.m)+', and the depth goes as one over the square root of the rate: find the depth reached in millimetres',
  F_r21meas2_depth,W_r21meas2_depth);
//@src
S('21·meas2.s_echo','21·meas2','microseconds','an echo in a weld',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' slides a probe across a weld at '+AT()+': an echo comes back after '+n+' microseconds.'}; });
S('21·meas2.s_plate','21·meas2','millimetres','a steel plate',()=>{ const n=pk([20,24,30,40,48,60]), w=pk(WHO); return {v:Q(n),story:w+' tests a steel plate at '+AT()+': it is '+n+' mm thick.'}; });
S('21·meas2.s_coil','21·meas2','hertz','a probe coil',()=>{ const n=pk([2500,10000,40000]), w=pk(WHO); return {v:Q(n),story:w+' sets a probe coil to swing '+n.toLocaleString('en-US')+' times a second at '+AT()+'.'}; });
