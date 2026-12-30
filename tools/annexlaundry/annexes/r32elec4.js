/* 32·elec4 How Big Must an Aerial Be? (electrical, rung 32). Techniques: aim, gain, far-distance, three-pair, patch, flare-and-leak,
   small-aerial. Numbers only from the page: a short rod's aim 1.5, a pattern in a share of the ball aims about one over that share;
   gain = aim × R_rad/(R_rad + R_loss) (2 Ω and 2 Ω give 0.75); far distance 2D²/λ (1.2 m at 25 mm, 115 m); three pairs give
   G_a = (25 + 22 − 21)/2 = 13 dBi; a patch is λ₀/(2√ε) less about half the board's thickness at each end; a ceramic block shrinks
   by √ε (six times for 36); a horn's flare a²/(2λ) (150 mm at 30 mm: 375 mm); Q ≥ 1/(ka)³ + 1/(ka), band at most f/Q; light at
   300,000,000 m/s. Other widths, frequencies, boards and balls are cases (ε of 4, 9, 16, 25 so the roots are whole).
   No link: the meter's factor 9.73/(λ√G) and the spreading 20 log₁₀(4πd/λ) need roots and pi; dBi to dBd (2.15 dB) gives twentieths;
   the leaking guide's sin θ = c/v needs a root; the far wave's stored-field reach λ/(2π) needs pi. */
//@nl
const W_r32elec4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* gain: aim times the radiating share R_rad/(R_rad + R_loss) */
nl('32·elec4.gain',{cite:'the gain technique',mk:()=>pick([{r:2,l:2},{r:2,l:6},{r:1,l:3},{r:3,l:1},{r:4,l:2},{r:1,l:1}]),
  say:(p,x,nm)=>'an aerial has aim '+nm+', a resistance to radiating of '+p.r+' Ω, and a tuning coil and wire that add '+p.l+' Ω that only make heat; give its gain, the aim times the radiating share',
  f:(x,p)=>x.p>0?qm(x,Q(p.r,p.r+p.l)):null,
  w:(x,p)=>W_r32elec4(qm(x,Q(p.r,p.r+p.l)),[['the gain is taken as the aim',x],['the share lost to heat is used',qm(x,Q(p.l,p.r+p.l))],['the radiating resistance is put over the loss alone',qm(x,Q(p.r,p.l))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.r+'/('+p.r+' + '+p.l+') = '+r});
/* aim: a pattern sent evenly into a share s of the ball has aim 1/s */
nl('32·elec4.aim',{cite:'the aim technique',mk:()=>({}),
  say:(p,x,nm)=>'an aerial sends evenly into a share of the ball round it equal to '+nm+', and nothing elsewhere; give its aim, its peak beam strength over the average over the whole ball',
  f:x=>x.p>0&&qlt(x,Q(1))?qi(x):null,
  w:x=>W_r32elec4(qi(x),[['the share itself is given',x],['half the ball is taken as the whole',qd(qi(x),Q(2))],['the share left dark is used',qi(qsub(Q(1),x))]]),
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+r});
sd('32·elec4.seed','32·elec4','aims and shares of the ball',()=>pick([pick([Q(3,2),1,2,3,4]),pick([Q(1,2),Q(1,4),Q(1,8),Q(1,10),Q(1,3),Q(1,6)])]));
//@st
const OK_r32elec4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={volts:[-9,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],seconds:[-9,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r32elec4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r32elec4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r32elec4=(a,b)=>qa(a,qm(b,Q(-1)));
/* patch: hertz to the free-space wavelength c/f, in metres */
const LW_r32elec4=x=>V_r32elec4(qd(Q(300000000),x),'metres',[[qd(Q(150000000),x),'half a wave is given'],[qd(Q(600000000),x),'twice the wave is given'],[qd(Q(30000000),x),'a nought is dropped from light’s speed']]);
T('32·elec4.wave','32·elec4','hertz','metres','the patch technique',
  (q,c)=>q.v.p>0&&OK_r32elec4(qd(Q(300000000),q.v),'metres')&&LW_r32elec4(q.v).length===3?{}:null,
  ()=>'that is the frequency an aerial is cut for; its wave in free space is λ₀ = c/f, with light at 300,000,000 m/s: find λ₀ in metres',
  (p,x)=>qd(Q(300000000),x),
  (p,x)=>LW_r32elec4(x));
/* far-distance: metres across an aerial to the metres beyond which its far pattern settles, 2D²/λ */
const FL_r32elec4=[[Q(1,40),'12 GHz, a wavelength of 25 mm'],[Q(3,100),'10 GHz, a wavelength of 30 mm'],[Q(1,8),'2.4 GHz, a wavelength of 125 mm'],[Q(2),'150 MHz, a wavelength of 2 m']];
const FW_r32elec4=(x,l)=>V_r32elec4(qd(qm(Q(2),qm(x,x)),l),'metres',[[qd(qm(x,x),l),'the 2 is left off'],[qd(qm(Q(2),x),l),'the width is not squared'],[qd(qm(Q(16),qm(x,x)),qm(l,Q(8))),'the extra path is held under a quarter wave, not a sixteenth'],[qd(qm(x,x),qm(l,Q(8))),'the extra path D²/(8λ) is given, not the distance']]);
T('32·elec4.far','32·elec4','metres','metres','the far-distance technique',
  (q,c)=>{ const o=FL_r32elec4.filter(([l])=>qf(q.v)<=5&&OK_r32elec4(qd(qm(Q(2),qm(q.v,q.v)),l),'metres')&&FW_r32elec4(q.v,l).length===3); const k=o.length?pk(o):null; return k?{l:k[0],n:k[1]}:null; },
  p=>'that is the width of an aerial working at '+p.n+'; its far pattern settles where the extra path from its edge is under a sixteenth of a wave, beyond 2D²/λ: find that distance in metres',
  (p,x)=>qd(qm(Q(2),qm(x,x)),p.l),
  (p,x)=>FW_r32elec4(x,p.l));
/* flare-and-leak: millimetres across a horn's mouth to the flare length a²/(2λ) */
const HL_r32elec4=[[30,'10 GHz, a wavelength of 30 mm'],[25,'12 GHz, a wavelength of 25 mm'],[50,'6 GHz, a wavelength of 50 mm'],[60,'5 GHz, a wavelength of 60 mm']];
const HW_r32elec4=(x,l)=>V_r32elec4(qd(qm(x,x),Q(2*l)),'millimetres',[[qd(qm(x,x),Q(l)),'the 2 is left off'],[qd(qm(Q(2),qm(x,x)),Q(l)),'the far-distance rule 2a²/λ is used'],[qd(qm(x,x),Q(8*l)),'the lag a²/(8L) is taken as the length'],[qd(x,Q(2)),'the mouth is not squared and the wave left out']]);
T('32·elec4.flare','32·elec4','millimetres','millimetres','the flare-and-leak technique',
  (q,c)=>{ const o=HL_r32elec4.filter(([l])=>qf(q.v)>=20&&qf(q.v)<=600&&OK_r32elec4(qd(qm(q.v,q.v),Q(2*l)),'millimetres')&&HW_r32elec4(q.v,l).length===3); const k=o.length?pk(o):null; return k?{l:k[0],n:k[1]}:null; },
  p=>'that is the width of a horn’s mouth at '+p.n+'; to keep its edge within a quarter wave of its middle, the flare from throat to mouth must be at least a²/(2λ) long: find that length in millimetres',
  (p,x)=>qd(qm(x,x),Q(2*p.l)),
  (p,x)=>HW_r32elec4(x,p.l));
/* patch: millimetres of free-space wave to the patch's length, λ₀/(2√ε) less the board's thickness (half at each end) */
const PE_r32elec4=[[4,1],[4,Q(3,2)],[9,1],[9,Q(1,2)],[4,2]];
const PL_r32elec4=(x,e,t)=>SUB_r32elec4(qd(x,Q(2*Math.sqrt(e))),t);
const PW_r32elec4=(x,e,t)=>V_r32elec4(PL_r32elec4(x,e,t),'millimetres',[[qd(x,Q(2*Math.sqrt(e))),'the bulge at the ends is left out'],[SUB_r32elec4(qd(x,Q(2)),t),'the board’s slowing is left out'],[SUB_r32elec4(qd(x,Q(2*e)),t),'ε is not rooted'],[SUB_r32elec4(qd(x,Q(2*Math.sqrt(e))),qd(t,Q(2))),'the bulge is taken off one end only']]);
T('32·elec4.patch','32·elec4','millimetres','millimetres','the patch technique',
  (q,c)=>{ const o=PE_r32elec4.filter(([e,t])=>{ t=typeof t==='number'?Q(t):t; const r=PL_r32elec4(q.v,e,t); return r.p>0&&qf(q.v)>=20&&qf(q.v)<=3000&&qf(r)>=5&&OK_r32elec4(r,'millimetres')&&PW_r32elec4(q.v,e,t).length===3; }); const k=o.length?pk(o):null; return k?{e:k[0],t:typeof k[1]==='number'?Q(k[1]):k[1]}:null; },
  p=>'that is an aerial’s wave in free space; it is cut as a copper patch on a board '+qs(p.t)+' mm thick with a working ε of '+p.e+', half a wave long in the board, λ₀/(2√ε), less the bulge of the field, about half the board’s thickness, at each end: find the patch’s length in millimetres',
  (p,x)=>PL_r32elec4(x,p.e,p.t),
  (p,x)=>PW_r32elec4(x,p.e,p.t));
/* patch: millimetres of a ringer in air to the size of a ceramic block that rings the same, shrunk by √ε */
const BW_r32elec4=(x,e)=>V_r32elec4(qd(x,Q(Math.sqrt(e))),'millimetres',[[qd(x,Q(e)),'the size is divided by ε, not its root'],[qm(x,Q(Math.sqrt(e))),'the size is multiplied by the root, not divided'],[qd(x,Q(2*Math.sqrt(e))),'it is halved as well, as if it were a patch cut from a wave']]);
T('32·elec4.block','32·elec4','millimetres','millimetres','the patch technique',
  q=>{ if(!(qf(q.v)>=5&&qf(q.v)<=1000)) return null; const e=pk([16,25,36].filter(e=>OK_r32elec4(qd(q.v,Q(Math.sqrt(e))),'millimetres')&&BW_r32elec4(q.v,e).length===3)); return e?{e}:null; },
  p=>'that is the size of a part that rings in air; a block of ceramic with ε of '+p.e+' slows the wave by √ε and rings the same way at a size shrunk by that much: find the block’s size in millimetres',
  (p,x)=>qd(x,Q(Math.sqrt(p.e))),
  (p,x)=>BW_r32elec4(x,p.e));
/* small-aerial: hertz of the centre to the widest band an aerial in a ball can serve, f/Q with Q at least 1/(ka)³ + 1/(ka) */
const KA_r32elec4=[[2,10],[3,30],[5,130]];
const SW_r32elec4=(x,n,Qm)=>V_r32elec4(qd(x,Q(Qm)),'hertz',[[qd(x,Q(n*n*n)),'the 1/(ka) term is left out'],[qd(x,Q(n)),'only the 1/(ka) term is kept'],[qd(x,Q(Qm*2)),'the band is halved again, as if f/Q gave each side']]);
T('32·elec4.band','32·elec4','hertz','hertz','the small-aerial technique',
  q=>{ if(!(qf(q.v)>=10000)) return null; const o=KA_r32elec4.filter(([n,Qm])=>OK_r32elec4(qd(q.v,Q(Qm)),'hertz')&&SW_r32elec4(q.v,n,Qm).length===3); const k=o.length?pk(o):null; return k?{n:k[0],Qm:k[1]}:null; },
  p=>'that is the frequency of a small aerial that fits in a ball with ka = 1/'+p.n+'; its Q is at least 1/(ka)³ + 1/(ka) = '+p.Qm+' and its band about f/Q: find the widest band it can serve at full strength, in hertz',
  (p,x)=>qd(x,Q(p.Qm)),
  (p,x)=>SW_r32elec4(x,p.n,p.Qm));
/* three-pair: decibels of one pair's sum of gains to one gain, half its two sums less the third */
const TP_r32elec4=[[22,21],[20,18],[24,20],[18,14],[16,12],[30,26]];
const TW_r32elec4=(x,s,t)=>V_r32elec4(qd(SUB_r32elec4(qa(x,Q(s)),Q(t)),Q(2)),'decibels',[[qd(x,Q(2)),'one pair’s sum is halved'],[SUB_r32elec4(qa(x,Q(s)),Q(t)),'the sums are not halved'],[qd(qa(qa(x,Q(s)),Q(t)),Q(2)),'the third sum is added, not taken away'],[qd(SUB_r32elec4(qa(x,Q(t)),Q(s)),Q(2)),'the wrong sum is taken away']]);
T('32·elec4.pairs','32·elec4','decibels','decibels','the three-pair technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const o=TP_r32elec4.filter(([s,t])=>{ const r=qd(SUB_r32elec4(qa(q.v,Q(s)),Q(t)),Q(2)); return r.p>0&&qf(q.v)<=60&&OK_r32elec4(r,'decibels')&&TW_r32elec4(q.v,s,t).length===3; }); const k=o.length?pk(o):null; return k?{s:k[0],t:k[1]}:null; },
  p=>'that is the sum of the gains of aerials A and B in dBi, found from their loss on a far range; the same range gives '+p.s+' dB for A with C and '+p.t+' dB for B with C: find the gain of A in dBi',
  (p,x)=>qd(SUB_r32elec4(qa(x,Q(p.s)),Q(p.t)),Q(2)),
  (p,x)=>TW_r32elec4(x,p.s,p.t));
//@src
S('32·elec4.s_dish','32·elec4','metres','a dish to measure',()=>{ const n=pk([Q(3,5),Q(6,5),Q(3,2),Q(2),Q(3)]), w=pk(WHO); return {v:n,story:w+' must measure the pattern of a dish at '+AT()+': it is '+(qf(n)<1?Math.round(qf(n)*100)+' cm':qf(n)+' m')+' across.'}; });
S('32·elec4.s_freq','32·elec4','hertz','a band to serve',()=>{ const n=pk([150,300,400,600,750,1500,2400,3000,5000,6000]), w=pk(WHO); return {v:Q(n*1000000),story:w+' designs an aerial at '+AT()+' for '+n.toLocaleString('en-US')+' MHz.'}; });
S('32·elec4.s_pair','32·elec4','decibels','one pair on a range',()=>{ const n=pk([20,22,24,25,26,28,30]), w=pk(WHO); return {v:Q(n),story:w+' sets two horns facing each other on a test range at '+AT()+' and, after adding back the spreading, finds their gains sum to '+n+' dBi.'}; });
