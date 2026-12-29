/* 26·phys5 Why Does Glass Slow Light More for Blue? (physics, rung 26). Techniques: spring-electron, colour-fit, share-sum,
   loss-to-bend, neighbour-field, mixing, lagging-turn, creep-back, ion-band, clinging-wave.
   Numbers from the page: ε = 1 + ω_p²/(ω₀² − ω² + 2ibω), the brake dropped away from ω₀; n ≈ A + B/λ², B = 0.0042 square micrometres;
   sodium's lines 0.32 and 0.64 of its one electron, hydrogen's 0.42 and the rest 0.58; (ε − 1)/(ε + 2) = Nα/(3ε₀), ε = (1 + 2y)/(1 − y);
   ice of 3.15 taking 0.3 of snow; ε″ = Δε u/(1 + u²), Δε about 73, the top at u = 1; currents falling on a line of slope −1 on log
   paper; ω_L²/ω_T² = ε_s/ε∞, salt 5.9 and 2.34, a band from about 61 down to 38 micrometres; k along the face √(ε_mε_d/(ε_m + ε_d)).
   Made-up crystals and glasses are said as cases.
   No link: loss-to-bend gives the bend number as an integral over a whole measured loss curve, with no amount to carry. */
//@nl
const W_r26phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const LT_r26phys5=v=>v&&v.p>0&&v.p<v.q;
/* spring-electron: the ringing pace x times the light's, the brake dropped: ε = 1 + P/(1 − 1/x²), P = ω_p²/ω₀² */
nl('26·phys5.spring',{cite:'the spring-electron technique',mk:()=>({P:pick([Q(1),Q(2),Q(3),Q(1),Q(2)])}),
  say:(p,x,nm)=>'the electrons of a glass ring at a pace ω₀ that is '+nm+' times the pace of the light pushing them, far enough off that the brake can be dropped, and ω_p²/ω₀² = '+qs(p.P)+': give the gap factor 1 + ω_p²/(ω₀² − ω²)',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)?qa(Q(1),qd(qm(p.P,qm(x,x)),qsub(qm(x,x),Q(1)))):null,
  w:(x,p)=>W_r26phys5(qa(Q(1),qd(qm(p.P,qm(x,x)),qsub(qm(x,x),Q(1)))),[['the paces are not squared',qa(Q(1),qd(qm(p.P,x),qsub(x,Q(1))))],['the 1 for empty space is left out',qd(qm(p.P,qm(x,x)),qsub(qm(x,x),Q(1)))],['the squares are added, not taken away',qa(Q(1),qd(qm(p.P,qm(x,x)),qa(qm(x,x),Q(1))))]]),
  ln:(x,p,r)=>'ω/ω₀ = 1/'+qs(x)+': ε = 1 + '+qs(p.P)+' ÷ (1 − 1/'+qs(x)+'²) = '+r});
/* colour-fit: the two-constant rule's B/λ², in thousandths */
nl('26·phys5.fit',{cite:'the colour-fit technique',mk:()=>({B:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a glass follows n ≈ A + B/λ², far from every ringing pace, with B = '+p.B+' thousandths of a square micrometre; at a wavelength of '+nm+' micrometres, give how much it adds to A, in thousandths',
  f:(x,p)=>qpos(x)&&qlt(x,Q(3))&&!qlt(x,Q(1,4))?qd(Q(p.B),qm(x,x)):null,
  w:(x,p)=>W_r26phys5(qd(Q(p.B),qm(x,x)),[['the wavelength is not squared',qd(Q(p.B),x)],['B is multiplied by λ², not divided',qm(Q(p.B),qm(x,x))],['B alone is given, as if the wavelength did not matter',Q(p.B)]]),
  ln:(x,p,r)=>p.B+' ÷ '+qs(x)+'² = '+r+' thousandths'});
/* share-sum: the shares of every line and the freeing light add to Z */
nl('26·phys5.sum',{cite:'the share-sum technique',mk:()=>pick([{Z:1,a:'one outer electron'},{Z:2,a:'two electrons'},{Z:3,a:'three electrons'}]),
  say:(p,x,nm)=>'one line of an atom with '+p.a+' carries a share '+nm+' of the absorbing; give the share that all its other lines and the light that frees an electron carry together',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.Z))?qsub(Q(p.Z),x):null,
  w:(x,p)=>W_r26phys5(qsub(Q(p.Z),x),[['the shares are taken to add to 1 whatever the electrons',qlt(x,Q(1))?qsub(Q(1),x):null],['the line’s own share is given',x],['the line’s share is added to the electrons',qa(Q(p.Z),x)],['the shares are taken to add to twice the electrons',qsub(Q(2*p.Z),x)]]),
  ln:(x,p,r)=>'Σf = '+p.Z+': '+p.Z+' − '+qs(x)+' = '+r});
/* neighbour-field: (ε − 1)/(ε + 2) = y gives ε = (1 + 2y)/(1 − y) */
nl('26·phys5.near',{cite:'the neighbour-field technique',mk:()=>({}),
  say:(p,x,nm)=>'a dense material has Nα/(3ε₀) = '+nm+', its molecules pushed also by their leaning neighbours, so (ε − 1)/(ε + 2) = Nα/(3ε₀): give its gap factor ε',
  f:x=>LT_r26phys5(x)?qd(qa(Q(1),qm(Q(2),x)),qsub(Q(1),x)):null,
  w:x=>W_r26phys5(qd(qa(Q(1),qm(Q(2),x)),qsub(Q(1),x)),[['the neighbours are left out, so ε − 1 = Nα/ε₀',qa(Q(1),qm(Q(3),x))],['ε − 1 is taken as Nα/(3ε₀) itself',qa(Q(1),x)],['the 2 is dropped from the top',qd(qa(Q(1),x),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'ε = (1 + 2 · '+qs(x)+') ÷ (1 − '+qs(x)+') = '+r});
/* mixing: balls of ε_i taking a share φ of air: (ε_e − 1)/(ε_e + 2) = φ(ε_i − 1)/(ε_i + 2) */
nl('26·phys5.mix',{cite:'the mixing technique',mk:()=>pick([{e:4,g:Q(1,2)},{e:7,g:Q(2,3)},{e:10,g:Q(3,4)},{e:13,g:Q(4,5)},{e:16,g:Q(5,6)}]),
  say:(p,x,nm)=>'grains of gap factor '+p.e+', far smaller than the wave, take a share '+nm+' of a sea of air, so (ε_e − 1)/(ε_e + 2) = φ('+p.e+' − 1)/('+p.e+' + 2): give the mixture’s one gap factor ε_e',
  f:(x,p)=>{ if(!LT_r26phys5(x)) return null; const y=qm(x,p.g); return qd(qa(Q(1),qm(Q(2),y)),qsub(Q(1),y)); },
  w:(x,p)=>{ const y=qm(x,p.g); return W_r26phys5(qd(qa(Q(1),qm(Q(2),y)),qsub(Q(1),y)),[['the gap factors are mixed in proportion to their shares',qa(Q(1),qm(x,Q(p.e-1)))],['the ratio is given, not the gap factor',y],['the neighbours are left out, so ε_e − 1 = 3 times the ratio',qa(Q(1),qm(Q(3),y))]]); },
  ln:(x,p,r)=>{ const y=qm(x,p.g); return 'y = '+qs(x)+' · '+qs(p.g)+' = '+qs(y)+': ε_e = (1 + 2y) ÷ (1 − y) = '+r; }});
/* lagging-turn: ε″ = Δε u/(1 + u²), u = ωτ */
nl('26·phys5.lag',{cite:'the lagging-turn technique',mk:()=>({D:pick([30,40,60,72])}),
  say:(p,x,nm)=>'molecules that turn late add Δε = '+p.D+' to a liquid’s gap factor, and a field pushes at ωτ = '+nm+': give the loss ε″ = Δε ωτ/(1 + (ωτ)²)',
  f:(x,p)=>qpos(x)?qd(qm(Q(p.D),x),qa(Q(1),qm(x,x))):null,
  w:(x,p)=>W_r26phys5(qd(qm(Q(p.D),x),qa(Q(1),qm(x,x))),[['the bottom is left out',qm(Q(p.D),x)],['the real part’s Δε/(1 + (ωτ)²) is given',qd(Q(p.D),qa(Q(1),qm(x,x)))],['ωτ is not squared in the bottom',qd(qm(Q(p.D),x),qa(Q(1),x))]]),
  ln:(x,p,r)=>p.D+' · '+qs(x)+' ÷ (1 + '+qs(x)+'²) = '+r});
/* clinging-wave: (k_face/k_air)² = ε_mε_d/(ε_m + ε_d) with ε_m = −m, so m·d/(m − d) */
nl('26·phys5.cling',{cite:'the clinging-wave technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'a metal whose gap factor is minus '+nm+' meets a clear stuff of gap factor '+p.d+', and a wave clings to the face with k along it √(ε_mε_d/(ε_m + ε_d)) times that of light in air: give the square of that ratio',
  f:(x,p)=>qpos(x)&&qlt(Q(p.d),x)?qd(qm(x,Q(p.d)),qsub(x,Q(p.d))):null,
  w:(x,p)=>W_r26phys5(qd(qm(x,Q(p.d)),qsub(x,Q(p.d))),[['the metal’s minus sign is dropped',qd(qm(x,Q(p.d)),qa(x,Q(p.d)))],['the bottom is left out',qm(x,Q(p.d))],['the clear stuff’s gap factor alone is given',Q(p.d)]]),
  ln:(x,p,r)=>'(−'+qs(x)+')('+p.d+') ÷ (−'+qs(x)+' + '+p.d+') = '+r});
sd('26·phys5.shares','26·phys5','shares, ratios and gap factors',()=>pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(1,5),Q(2,5),Q(1,8),Q(1,6),2,3,4,6,8,12]));
//@st
const SI_r26phys5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26phys5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26phys5(v);
const V_r26phys5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26phys5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* creep-back: a current at t₁ to the current at t₂ on a line of slope −1, i₂ = i₁ t₁/t₂ */
const TC_r26phys5=[[1,10],[2,10],[10,60],[5,20],[3,12],[10,100],[2,8]];
const WC_r26phys5=(x,t)=>V_r26phys5(qd(qm(x,Q(t[0])),Q(t[1])),[[qd(qm(x,Q(t[1])),Q(t[0])),'the current is taken to grow with time'],[qd(qm(x,Q(t[0]*t[0])),Q(t[1]*t[1])),'the line is given slope −2'],[qd(qm(x,Q(t[0])),Q(t[1]-t[0])),'the time is counted from the first reading, not from the step']]);
T('26·phys5.creep','26·phys5','microamps','microamps','the creep-back technique',
  q=>{ const v=qf(q.v); if(v<0.1||v>9999) return null; const t=pk(TC_r26phys5.filter(t=>OK_r26phys5(qd(qm(q.v,Q(t[0])),Q(t[1])))&&WC_r26phys5(q.v,t).length===3)); return t?{t}:null; },
  p=>'that is the current let out by a capacitor’s slow molecules '+p.t[0]+' second'+(p.t[0]===1?'':'s')+' after a step in voltage; on paper ruled in logs it falls on a line of slope −1, as branches with times spread evenly give: find the current '+p.t[1]+' seconds after the step, in microamps',
  (p,x)=>qd(qm(x,Q(p.t[0])),Q(p.t[1])),
  (p,x)=>WC_r26phys5(x,p.t));
/* ion-band: the wavelength at ω_T to the wavelength at ω_L, λ_T √(ε∞/ε_s) */
const IB_r26phys5=[[8,2,2],[9,1,3],[9,4,Q(3,2)],[4,1,2],[25,9,Q(5,3)],[16,9,Q(4,3)]];
const WI_r26phys5=(x,c)=>{ const r=typeof c[2]==='number'?Q(c[2]):c[2]; return V_r26phys5(qd(x,r),[[qd(x,qm(r,r)),'the root is forgotten'],[qm(x,r),'the wavelength is taken to rise with the pace'],[qm(x,qm(r,r)),'the ratio is turned over and the root forgotten']]); };
T('26·phys5.band','26·phys5','micrometres','micrometres','the ion-band technique',
  q=>{ const v=qf(q.v); if(v<1||v>999) return null; const c=pk(IB_r26phys5.filter(c=>{ const r=typeof c[2]==='number'?Q(c[2]):c[2]; return OK_r26phys5(qd(q.v,r))&&WI_r26phys5(q.v,c).length===3; })); return c?{c}:null; },
  p=>'that is the wavelength of far infrared light at the own pace ω_T of the ions in a crystal of plus and minus ions; its slow gap factor is '+p.c[0]+' and its fast one '+p.c[1]+', and ω_L²/ω_T² = ε_s/ε∞, the band it sends back running up in pace from ω_T to ω_L: find the wavelength at ω_L in micrometres',
  (p,x)=>{ const r=typeof p.c[2]==='number'?Q(p.c[2]):p.c[2]; return qd(x,r); },
  (p,x)=>WI_r26phys5(x,p.c));
//@src
S('26·phys5.s_cap','26·phys5','microamps','a shorted capacitor',()=>{ const n=pk([12,20,30,60,100,120,240]), w=pk(WHO); return {v:Q(n),story:w+' shorts a large capacitor at '+AT()+', takes the wire away and reads the slow current a moment later: '+n+' microamps.'}; });
S('26·phys5.s_ion','26·phys5','micrometres','a crystal’s ions',()=>{ const n=pk([30,40,48,60,72,90,120]), w=pk(WHO); return {v:Q(n),story:w+' finds at '+AT()+' that the ions of a crystal swing on their own at the pace of far infrared light of '+n+' micrometres.'}; });
