/* 32·eng4 How Is a Wave Aimed? (engineering, rung 32). Techniques: beam, mirror, steering, price.
   Numbers only from the page: the first dark direction at sin θ = λ/D; the parabola y = x²/(4p), focus p above its floor, a rim point
   as far from the focus as from the line y = −p (rim 5, p = 2: depth 25/8, focus to rim 5.125 = 3.125 + 2); sin θ₀ = δλ/(2πd), two masts
   a quarter wave apart fed a quarter turn apart; gain in decibels 10 log₁₀ G; side beam 0.22 of the main wave, its square in power.
   Widths, spacings, depths and gains are cases. The gain itself, 0.6 × 4πA/λ² with A = πr², is never exact, so the price link works
   in decibels and in the side beam’s power. */
//@nl
const W_r32eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32eng4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* beam: a source D wide in wavelengths has its first dark direction at sin θ = λ/D */
nl('32·eng4.dark',{cite:'the beam technique',mk:()=>({}),
  say:(p,x,nm)=>'a source is '+nm+' wavelengths wide; give the sine of its first dark direction, where its two halves pair off half a wave apart and cancel',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qd(Q(1),x); return OK_r32eng4(r)?r:null; },
  w:x=>W_r32eng4(qd(Q(1),x),[['the width is not turned over',x],['the halves are taken to cancel at half a wave of edge-to-edge gap',qd(Q(1,2),x)],['the sine is doubled, the dark taken on both sides together',qd(Q(2),x)]]),
  ln:(x,p,r)=>'sin θ = 1 ÷ '+qs(x)+' = '+r});
/* mirror: a rim point is as far from the focus as from the line y = −p, so focus to rim = depth + p */
nl('32·eng4.focus',{cite:'the mirror technique',mk:()=>({p:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a parabola mirror is '+nm+' cm deep at its rim, with its lamp at the focus '+p.p+' cm above the mirror’s floor; give the distance from the focus to the rim in cm, as far as from the rim to the line '+p.p+' cm below the floor',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,Q(p.p)); return OK_r32eng4(r)?r:null; },
  w:(x,p)=>W_r32eng4(qa(x,Q(p.p)),[['the depth alone is taken',x],['the focus’s height is taken off the depth, not added',qsub(x,Q(p.p))],['the focus’s height is counted twice',qa(x,Q(2*p.p))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.p+' = '+r});
/* steering: d wavelengths apart, each fed t of a turn behind its neighbour: sin θ₀ = t ÷ (d/λ) */
nl('32·eng4.steer',{cite:'the steering technique',mk:()=>({t:pick([Q(1,4),Q(1,8),Q(1,6),Q(1,12)])}),
  say:(p,x,nm)=>'sources in a row stand '+nm+' wavelengths apart, each fed '+qs(p.t)+' of a turn behind its neighbour; give the sine of the angle the beam points to, where the path turn d sin θ/λ makes up the feed turn',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(p.t,x); return qlt(r,Q(1))&&OK_r32eng4(r)?r:null; },
  w:(x,p)=>W_r32eng4(qd(p.t,x),[['the spacing is divided by the turn',qd(x,p.t)],['the turn is multiplied by the spacing',qm(x,p.t)],['the spacing is left out',p.t],['the turn is taken as a half turn of each kind, doubled',qd(qm(p.t,Q(2)),x)]]),
  ln:(x,p,r)=>'sin θ₀ = '+qs(p.t)+' ÷ '+qs(x)+' = '+r});
/* price: a gain of 10ᵏ is 10k decibels, and back from decibels to times, 10^(dB/10) */
nl('32·eng4.db',{cite:'the price technique',mk:()=>({d:pick([0,0,1])}),
  say:(p,x,nm)=>p.d===0?'a dish sends 10 to the power '+nm+' times as strongly in its best direction as the same power spread all round; give its gain in decibels, 10 log₁₀ of that':'a dish’s gain is '+nm+' decibels; give how many times as strongly it sends in its best direction as the same power spread all round, 10 to the power of the decibels over 10',
  f:(x,p)=>{ const n=wh(x); if(p.d===0) return n&&n>=1&&n<=9?Q(10*n):null; return n&&n%10===0&&n>=10&&n<=20?Q(Math.pow(10,n/10)):null; },
  w:(x,p)=>{ const n=wh(x); if(p.d===0) return W_r32eng4(Q(10*n),[['the wave’s rule, 20 log₁₀, is used for a power',Q(20*n)],['the 10 in front is left off',Q(n)],['the power of ten is counted one too high',Q(10*(n+1))]]);
    return W_r32eng4(Q(Math.pow(10,n/10)),[['the decibels are divided by 10 and left there',Q(n/10)],['the wave’s rule, 20 log₁₀, is undone',Q(Math.pow(10,n/20))],['the decibels are taken as the times',Q(n)]]); },
  ln:(x,p,r)=>p.d===0?'10 log₁₀ 10^'+qs(x)+' = 10 × '+qs(x)+' = '+r:'10^('+qs(x)+' ÷ 10) = '+r});
/* price: gain grows with the mouth’s area in square wavelengths, so a mouth k times as wide has k² times the gain */
nl('32·eng4.wider',{cite:'the price technique',mk:()=>({}),
  say:(p,x,nm)=>'a dish’s mouth is made '+nm+' times as wide, at the same wavelength and with the same share of its area working; give how many times its gain grows, the gain going as the area in square wavelengths',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qm(x,x); return OK_r32eng4(r)?r:null; },
  w:x=>W_r32eng4(qm(x,x),[['the gain is taken to grow as the width',x],['the gain is taken to grow as the cube, as a weight',qm(x,qm(x,x))],['the width is doubled, not squared',qm(x,Q(2))]]),
  ln:(x,p,r)=>'('+qs(x)+')² = '+r});
/* price: the main beam’s wave over the first side beam’s, squared, is the power ratio between them */
nl('32·eng4.side',{cite:'the price technique',mk:()=>({}),
  say:(p,x,nm)=>'an evenly fed strip’s main beam has '+nm+' times the wave strength of its first side beam; give how many times the side beam’s power the main beam carries',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qm(x,x); return OK_r32eng4(r)?r:null; },
  w:x=>W_r32eng4(qm(x,x),[['the wave ratio is taken as the power ratio',x],['the ratio is doubled, not squared',qm(x,Q(2))],['the ratio is cubed',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>'('+qs(x)+')² = '+r});
sd('32·eng4.seed','32·eng4','widths in wavelengths, depths and gains',()=>pick([pick([2,3,4,6,9,Q(3,2),Q(5,2)]),pick([Q(1,2),Q(1,3),Q(1,4)]),pick([10,20,3,4,5]),pick([Q(25,8),3,4,6])]));
//@st
const DV_r32eng4=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false; const R={hertz:[0,9],metres:[-9,3],seconds:[-9,0],ohms:[-3,9],watts:[-9,9]}[u];
  if(!R) return v.q<=12&&v.p<=60000; for(let E=R[1];E>=R[0];E-=3){ const k=1-E; let n=BigInt(Math.round(v.p)), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r32eng4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32eng4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* mirror: centimetres from the axis to the rim to the depth of the dish, x²/(4p) */
const DW_r32eng4=(x,p)=>V_r32eng4(qd(qm(x,x),Q(4*p)),'centimetres',[[qd(qm(x,x),Q(p)),'the 4 below is left out'],[qd(x,Q(4*p)),'the half-width is not squared'],[qd(qm(x,x),Q(2*p)),'the parabola is taken as y = x²/(2p)']]);
T('32·eng4.depth','32·eng4','centimetres','centimetres','the mirror technique',
  (q,c)=>{ const p=pk([1,2,3,4,5,10].filter(p=>qf(q.v)<=100&&DV_r32eng4(qd(qm(q.v,q.v),Q(4*p)),'centimetres')&&DW_r32eng4(q.v,p).length===3)); return p?{p}:null; },
  p=>'that is the distance from the axis to the rim of a mirror whose cross-section is the parabola y = x²/(4p), with its lamp at the focus p = '+p.p+' cm above its floor, so every ray leaves parallel: find the mirror’s depth at the rim in centimetres',
  (p,x)=>qd(qm(x,x),Q(4*p.p)),
  (p,x)=>DW_r32eng4(x,p.p));
/* steering: metres of wavelength to metres between two masts a quarter wave apart */
const MW_r32eng4=x=>V_r32eng4(qm(x,Q(1,4)),'metres',[[qm(x,Q(1,2)),'the masts are stood half a wave apart'],[x,'the masts are stood a whole wave apart'],[qm(x,Q(1,8)),'the quarter turn of feed is halved again']]);
T('32·eng4.masts','32·eng4','metres','metres','the steering technique',
  q=>DV_r32eng4(qm(q.v,Q(1,4)),'metres')&&MW_r32eng4(q.v).length===3?{}:null,
  ()=>'that is the wavelength of a station that must send east and not west; two masts fed a quarter turn apart send one way and nothing the other when they stand a quarter wave apart: find the distance between the masts in metres',
  (p,x)=>qm(x,Q(1,4)),
  (p,x)=>MW_r32eng4(x));
//@src
S('32·eng4.s_dish','32·eng4','centimetres','a torch mirror',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' measures a torch mirror at '+AT()+': its rim is '+n+' cm from its axis.'}; });
S('32·eng4.s_wave','32·eng4','metres','a station’s wavelength',()=>{ const n=pk([200,300,400,600,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the wavelength of a broadcast station at '+AT()+': '+n.toLocaleString('en-US')+' metres.'}; });
