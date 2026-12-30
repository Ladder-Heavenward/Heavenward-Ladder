/* 38·chem4 Where Does Colour Come From When There Is No Dye? (chemistry, rung 38). Techniques: hole-centre, laid-layer,
   helix-colour, twist-cell, clearing.
   Numbers only from the page: box levels (n₁² + n₂² + n₃²) units, lowest 3, next 6; the wavelength taken grows as the square of the
   cell edge; planes of silver λ ÷ (2n) apart, n = 1.5 (600 nm → 200 nm; 5 µm holds 25 layers); the helix colour λ = n̄p, n̄ = 1.5
   (360 nm → 540 nm), twist rates adding by weight, 1/p = w/pA + (1 − w)/pB with pA = 250 and pB = 1000 nm; the twist cell’s
   thickness from dΔn (476 nm with Δn = 0.1 → 4.8 µm); the face share ((n₁ − n₂) ÷ (n₁ + n₂))².
   Other wavelengths, path differences, shares and ratios are cases.
   No link: the twist cell’s (√3/2)λ and its leak, and the clearing share compounded over a hundred faces, are not exact. */
//@nl
const W_r38chem4=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* hole-centre: the jump from the lowest level (1, 1, 1) to (n, 1, 1), n² − 1 units */
nl('38·chem4.gap',{cite:'the hole-centre technique',mk:()=>({}),
  say:(p,x,nm)=>'an electron held in a cube-shaped hole has levels of n₁² + n₂² + n₃² units; give the gap, in those units, from the lowest level (1, 1, 1) to the level ('+nm+', 1, 1)',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(n*n-1):null; },
  w:x=>{ const n=wh(x); return W_r38chem4(Q(n*n-1),[['the upper level is given, not the gap',n*n+2],['the number is not squared',n-1],['the difference of the numbers is squared',(n-1)*(n-1)]]); },
  ln:(x,p,r)=>'('+qs(x)+'² + 1 + 1) − 3 = '+r});
/* hole-centre: the wavelength taken grows as the square of the cell edge */
nl('38·chem4.hole',{cite:'the hole-centre technique',mk:()=>({k:pick([Q(2),Q(1,2),Q(3,2),Q(2,3)])}),
  say:(p,x,nm)=>'by the box, a hole centre in one crystal takes light of '+nm+' nm; give the wavelength the box gives for a crystal of the same kind with a cell edge '+qs(p.k)+' times as long, in nm',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,qm(p.k,p.k)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r38chem4(qm(x,qm(p.k,p.k)),[['the wavelength is taken to grow as the edge, not its square',qm(x,p.k)],['a bigger cell is taken to take a shorter wavelength',qd(x,qm(p.k,p.k))],['the energy is scaled instead, as the edge squared',qd(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' · ('+qs(p.k)+')² = '+r+' nm'});
/* laid-layer: how many planes a layer of t µm holds, at spacing d nm */
nl('38·chem4.layers',{cite:'the laid-layer technique',mk:()=>pick([{l:600,d:200},{l:450,d:150},{l:540,d:180}]),
  say:(p,x,nm)=>'light of '+p.l+' nm meeting its own reflection lays planes of silver '+p.d+' nm apart in a layer '+nm+' µm thick; give how many planes the layer holds',
  f:(x,p)=>{ const t=wh(x); return t&&t>=1&&(1000*t)%p.d===0&&1000*t/p.d<=999?Q(1000*t/p.d):null; },
  w:(x,p)=>{ const t=wh(x); return W_r38chem4(Q(1000*t/p.d),[['the wavelength is taken as the spacing',1000*t/p.l],['the micrometres are taken as hundreds of nanometres',100*t/p.d],['the planes are taken a whole spacing apart and counted twice',2000*t/p.d]]); },
  ln:(x,p,r)=>qs(x)+' µm = '+(1000*wh(x))+' nm; '+(1000*wh(x))+' ÷ '+p.d+' = '+r});
/* helix-colour: twist rates add by weight; w percent of the 250 nm kind and the rest of the 1000 nm kind */
nl('38·chem4.mix',{cite:'the helix-colour technique',mk:()=>({}),
  say:(p,x,nm)=>'a helix liquid holds a share '+nm+' by weight of a kind that alone has a pitch of 250 nm, the rest a kind with a pitch of 1000 nm; twist rates, one over the pitch, add by weight: give the mix’s pitch in nm',
  f:x=>{ if(!x||!(x.p>0)||qlt(Q(1),x)) return null; const r=qd(Q(1000),qa(Q(1),qm(Q(3),x))); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r38chem4(qd(Q(1000),qa(Q(1),qm(Q(3),x))),[['the pitches are averaged by weight, not the twist rates',qa(qm(Q(250),x),qm(Q(1000),qa(Q(1),qn(x))))],['the weights are swapped',qd(Q(1000),qa(Q(4),qn(qm(Q(3),x))))],['the pitches are averaged equally',Q(625)]]),
  ln:(x,p,r)=>'1/p = '+qs(x)+' ÷ 250 + (1 − '+qs(x)+') ÷ 1000 = (1 + 3 · '+qs(x)+') ÷ 1000, so p = '+r+' nm'});
/* clearing: a face between stuffs whose bending numbers are in the ratio x to 1 sends back ((x − 1)/(x + 1))² */
nl('38·chem4.face',{cite:'the clearing technique',mk:()=>({}),
  say:(p,x,nm)=>'a face lies between two stuffs whose bending numbers are in the ratio '+nm+' to 1; give the share of the light reaching it that it sends back',
  f:x=>{ if(!x||!(x.p>0)||qe(x,Q(1))) return null; if(qlt(x,Q(1))) x=qi(x); const g=qd(qa(x,Q(-1)),qa(x,Q(1))), r=qm(g,g); return r.q<=12&&r.p<=999?r:null; },
  w:x=>{ if(qlt(x,Q(1))) x=qi(x); const g=qd(qa(x,Q(-1)),qa(x,Q(1))); return W_r38chem4(qm(g,g),[['the share is not squared',g],['the difference is put over the larger number only',qm(qd(qa(x,Q(-1)),x),qd(qa(x,Q(-1)),x))],['the share passed is given, not the share sent back',qa(Q(1),qn(qm(g,g)))]]); },
  ln:(x,p,r)=>{ const y=qlt(x,Q(1))?qi(x):x; return '(('+qs(y)+' − 1) ÷ ('+qs(y)+' + 1))² = '+r; }});
sd('38·chem4.counts','38·chem4','wavelengths, layer thicknesses, weights and ratios',()=>pick([pick([2,3,5]),pick([178,350,435,479]),pick([3,5,6,9]),pick([Q(1,2),Q(1,3),Q(1,4),Q(1,5),Q(2,3)])]));
//@st
const D_r38chem4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q, n=0; if(!isFinite(f)) return false; while(f>=1000&&n<8){ f/=1000; n++; } while(f<1&&n<8){ f*=1000; n++; } return f>=1&&f<1000&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r38chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r38chem4(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* laid-layer: a wavelength to the spacing of the silver planes it lays, λ ÷ (2n), n = 1.5 */
const LW_r38chem4=x=>V_r38chem4(qd(x,Q(3)),[[qd(x,Q(2)),'the bending number is left out: half the wavelength in air'],[qd(qm(x,Q(2)),Q(3)),'the planes are taken a whole wave apart inside the layer'],[qm(x,Q(3)),'the wavelength is multiplied by 2n, not divided']]);
T('38·chem4.layer','38·chem4','nanometres','nanometres','the laid-layer technique',
  q=>qf(q.v)>=60&&qf(q.v)<=999&&nice(qd(q.v,Q(3)))&&D_r38chem4(qd(q.v,Q(3)))&&LW_r38chem4(q.v).length===3?{}:null,
  ()=>'that is the wavelength of light that meets its own reflection inside a fine light-sensitive layer of bending number 1.5, laying planes of silver λ ÷ (2n) apart: find the spacing of the planes, in nanometres',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>LW_r38chem4(x));
/* helix-colour: a helix’s pitch to the colour it sends back straight on, n̄p with n̄ = 1.5 */
const HW_r38chem4=x=>V_r38chem4(qm(x,Q(3,2)),[[qm(x,Q(3)),'the planes are taken a whole pitch apart: λ = 2n̄p'],[x,'the average bending number is left out'],[qd(x,Q(3,2)),'the pitch is divided by n̄']]);
T('38·chem4.helix','38·chem4','nanometres','nanometres','the helix-colour technique',
  q=>qf(q.v)>=20&&qf(q.v)<=600&&nice(qm(q.v,Q(3,2)))&&D_r38chem4(qm(q.v,Q(3,2)))&&HW_r38chem4(q.v).length===3?{}:null,
  ()=>'that is the pitch of a liquid whose rod-shaped molecules wind in a helix, its average bending number 1.5; straight on it sends back the wavelength n̄p: find that wavelength, in nanometres',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>HW_r38chem4(x));
/* twist-cell: the path difference dΔn wanted to the cell thickness, in micrometres */
const CW_r38chem4=(x,dn)=>{ const r=qd(x,qm(Q(1000),dn)); return V_r38chem4(r,[[qm(x,qd(dn,Q(1000))),'the path difference is multiplied by the difference of bending numbers'],[qd(x,qm(Q(100),dn)),'a micrometre is taken as a hundred nanometres'],[qd(x,Q(1000)),'the difference of bending numbers is left out']]); };
T('38·chem4.cell','38·chem4','nanometres','micrometres','the twist-cell technique',
  q=>{ const dn=pk([Q(1,10),Q(1,5),Q(1,4)].filter(dn=>{ const r=qd(q.v,qm(Q(1000),dn)); return nice(r)&&D_r38chem4(r)&&CW_r38chem4(q.v,dn).length===3; })); return dn?{dn}:null; },
  p=>'that is the path difference, the thickness times the difference of bending numbers, that a twisted cell needs to carry light round; its rods’ bending numbers along and across differ by '+qs(p.dn)+': find the cell’s thickness, in micrometres',
  (p,x)=>qd(x,qm(Q(1000),p.dn)),
  (p,x)=>CW_r38chem4(x,p.dn));
//@src
S('38·chem4.s_light','38·chem4','nanometres','a coloured light in a lab',()=>{ const n=pk([450,480,510,540,600,630]), w=pk(WHO); return {v:Q(n),story:w+' shines a coloured light at '+AT()+': its wavelength is '+n+' nanometres.'}; });
