/* 26·elec2 How Do Many Wires Aim One Beam? (electrical engineering, rung 26). Techniques: mirror, borrowing-rod, mast-pair,
   crossed-pair, shrink-ratio, long-wire. Numbers only from the page: a half-wave rod resists radiating about 73 Ω and a quarter-wave
   mast on a conducting roof half that; a flat rod at height h beams up where sin ψ is an odd multiple of λ/(4h) (one lobe at λ/2, two
   at λ); a straight rod at ψ takes cos² ψ of a straight wave; rods shrinking by τ = 0.9 look alike at f and f/τ; a half wave is
   150/f metres at f MHz; a long wire L wavelengths long is first silent at 1 − cos θ = λ/L, and N half-wave pieces in step first at
   cos θ = 2/N. Other heights, ratios, lengths and powers are made-up cases.
   No link: borrowing-rod sums give 2 and 0 only at the page's one spacing, and mast-pair bearings are arctans, not exact amounts. */
//@nl
const W_r26elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r26elec2=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* mirror: a flat rod h wavelengths up beams wherever sin ψ is an odd multiple of λ/(4h), up to 1 */
nl('26·elec2.lobes',{cite:'the mirror technique',mk:()=>({}),
  say:(p,x,nm)=>'a flat rod stands over conducting ground at a height of '+nm+' in wavelengths; its mirror rod carries the opposite current, so it beams upward wherever sin ψ is an odd multiple of λ/(4h), up to 1; give how many lobes it sends upward',
  f:x=>{ if(!qpos(x)) return null; const t=qm(x,Q(4)); return t.q===1&&t.p>=1&&t.p<=40?Q(Math.floor((t.p+1)/2)):null; },
  w:x=>{ const t=qm(x,Q(4)).p, n=Math.floor((t+1)/2); return W_r26elec2(Q(n),[['every multiple of λ/(4h) is counted, not only the odd ones',t],['a lobe is counted straight overhead as well',n+1],['the last odd multiple is left out',n-1],['each lobe is counted twice, once each side of overhead',2*n]]); },
  ln:(x,p,r)=>'4h/λ = '+qs(qm(x,Q(4)))+': odd multiples 1, 3, … up to it, so '+r});
/* mirror: the lowest lobe of a flat rod h wavelengths up is at sin ψ = 1/(4h) */
nl('26·elec2.low',{cite:'the mirror technique',mk:()=>({}),
  say:(p,x,nm)=>'a flat rod stands over conducting ground at a height of '+nm+' in wavelengths, and its mirror rod’s wave has 2h sin ψ further to go and starts half a turn round; give sin ψ for its lowest lobe',
  f:x=>{ if(!qpos(x)||qlt(x,Q(1,4))) return null; const r=qd(Q(1),qm(x,Q(4))); return ok_r26elec2(r)?r:null; },
  w:x=>W_r26elec2(qd(Q(1),qm(x,Q(4))),[['the extra path is taken as h, not 2h',qd(Q(1),qm(x,Q(2)))],['the second lobe, three times as high in sin ψ, is given',qd(Q(3),qm(x,Q(4)))],['the 4 is left out, as if the lowest lobe stood at λ/h',qd(Q(1),x)],['the fraction is turned over',qm(x,Q(4))]]),
  ln:(x,p,r)=>'sin ψ = λ/(4h) = 1/(4 × '+qs(x)+') = '+r});
/* crossed-pair: a straight rod turned ψ from a straight wave's field takes cos² ψ of its power */
nl('26·elec2.cross',{cite:'the crossed-pair technique',mk:()=>pick([{a:30,c:Q(3,4),s:Q(1,4)},{a:60,c:Q(1,4),s:Q(3,4)},{a:45,c:Q(1,2),s:Q(1,2)}]),
  say:(p,x,nm)=>'a straight wave would give a rod lined up with its field '+nm+' microwatts; the rod is turned '+p.a+'° from the field, so it takes cos ψ of the field; give the power it takes, in microwatts',
  f:(x,p)=>qpos(x)?qm(x,p.c):null,
  w:(x,p)=>W_r26elec2(qm(x,p.c),[['the sine is squared, not the cosine',qm(x,p.s)],['the half that a turning wave gives is used',qm(x,Q(1,2))],['the turn is taken to cost nothing',x],['the share is applied twice',qm(qm(x,p.c),p.c)]]),
  ln:(x,p,r)=>qs(x)+' × cos² '+p.a+'° = '+qs(x)+' × '+qs(p.c)+' = '+r});
/* shrink-ratio: rods shrinking by τ look the same again at f/τ */
nl('26·elec2.shrink',{cite:'the shrink-ratio technique',mk:()=>pick([{t:Q(9,10)},{t:Q(4,5)},{t:Q(3,4)}]),
  say:(p,x,nm)=>'an aerial’s rods shrink by the ratio '+qs(p.t)+' in length and spacing, one to the next, and at '+nm+' MHz it works in a certain way; give the next higher pace in MHz at which it looks exactly the same',
  f:(x,p)=>qpos(x)?qd(x,p.t):null,
  w:(x,p)=>W_r26elec2(qd(x,p.t),[['the pace is multiplied by the ratio, which moves it down',qm(x,p.t)],['the pace is moved two rods along',qd(x,qm(p.t,p.t))],['the ratio is added to the pace',qa(x,p.t)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.t)+' = '+r});
/* long-wire: a wire L wavelengths long ended in its own resistance is first silent at 1 − cos θ = λ/L */
nl('26·elec2.null',{cite:'the long-wire technique',mk:()=>({}),
  say:(p,x,nm)=>'a long wire ended in its own resistance to a wave carries one wave only, and its length is '+nm+' in wavelengths; give 1 − cos θ at its first silence',
  f:x=>{ if(!qpos(x)||qlt(x,Q(1))) return null; const r=qd(Q(1),x); return ok_r26elec2(r)?r:null; },
  w:x=>W_r26elec2(qd(Q(1),x),[['the fraction is turned over',x],['the half wave is used, as for a rod',qd(Q(1),qm(x,Q(2)))],['the first silence is taken at twice the gap',qd(Q(2),x)]]),
  ln:(x,p,r)=>'1 − cos θ = λ/L = 1/'+qs(x)+' = '+r});
/* long-wire: N half-wave pieces in step end to end are first silent at cos θ = 2/N from broadside's line */
nl('26·elec2.broad',{cite:'the long-wire technique',mk:()=>({}),
  say:(p,x,nm)=>'half-wave pieces, '+nm+' of them, are set end to end and fed in step, so they beam broadside and add as a geometric sum; give cos θ, measured from the line of the pieces, at the first silence beside the broadside beam',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=24&&ok_r26elec2(Q(2,n))?Q(2,n):null; },
  w:x=>{ const n=wh(x); return W_r26elec2(Q(2,n),[['the 2 is left out',Q(1,n)],['the gaps between pieces are counted, not the pieces',Q(2,n-1)],['the fraction is turned over',Q(n,2)]]); },
  ln:(x,p,r)=>'cos θ = 2/N = 2/'+qs(x)+' = '+r});
sd('26·elec2.sizes','26·elec2','heights and lengths in wavelengths, pieces and paces',()=>pick([pick([Q(1,2),Q(3,4),Q(1),Q(3,2),Q(2),Q(3),Q(1,4)]),pick([2,3,4,6,8,10,12]),pick([90,100,180,240,270])]));
//@st
const SI_r26elec2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26elec2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec2(v);
const V_r26elec2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26elec2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* mirror: a half-wave rod's resistance to radiating to a quarter-wave mast's on a conducting roof, half of it */
T('26·elec2.mast','26·elec2','ohms','ohms','the mirror technique',
  q=>qf(q.v)>=2&&qf(q.v)<=2000&&OK_r26elec2(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the resistance to radiating of a half-wave rod fed in its middle; a mast half as tall stands on a conducting roof, whose mirror rod makes up the other half, and the same current now sends power only into the half space above: find the mast’s resistance to radiating in ohms',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r26elec2(qd(x,Q(2)),[[qm(x,Q(2)),'the half space is taken to need twice the resistance'],[x,'the mirror rod is counted as a second real rod'],[qd(x,Q(4)),'it is halved for the length and again for the space']]));
/* the half wave at f MHz is 150/f metres, λ = 300/f */
T('26·elec2.half','26·elec2','megahertz','metres','the shrink-ratio technique',
  (q,c)=>qf(q.v)>=1&&qf(q.v)<=3000&&OK_r26elec2(qd(Q(150),q.v))?{}:null,
  ()=>'that is the pace an aerial’s longest rod must serve, and the rod is a half wave long there; the wavelength in metres is 300 over the pace in megahertz: find the rod’s length in metres',
  (p,x)=>qd(Q(150),x),
  (p,x)=>V_r26elec2(qd(Q(150),x),[[qd(Q(300),x),'the whole wavelength is given'],[qd(Q(75),x),'a quarter wave is given'],[qd(x,Q(150)),'the pace is divided by 150']]));
//@src
S('26·elec2.s_channel','26·elec2','megahertz','a channel to receive',()=>{ const n=pk([50,60,75,100,150,300]), w=pk(WHO); return {v:Q(n),story:w+' wants an aerial at '+AT()+' for a channel at '+n+' MHz.'}; });
