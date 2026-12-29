/* 28·chem3 What Makes a Plastic Swell, Heal or Fail? (chemistry, rung 28). Techniques: gel-swelling, clinging-ion, mixing,
   filled-stiffness, swapping-network, broken-part.
   Numbers from the page: ions of charge z cling until the uncovered
   spacing is zℓ, covering 1 − b/(zℓ) = 1 − 1/(zξ) of the charge (ξ = 2.84 covers about 0.65); glass 72 and nylon 3 GPa, side by side
   φE_f + (1 − φ)E_m and in a row the reciprocal of the shares' average of reciprocals; the index A₁₇₁₅ over a reference absorbance
   (0.45 at the skin, 0.02 in the core). Carbon fibre's 230 GPa is a textbook value; the fibre shares, the in-a-row pairs and the
   reference absorbances are made-up cases.
   No link: the gel's swelling (c_f₀/ν)^(3/2) is exact only when the ratio is a square, which a chain almost never hands in, and the
   salty gel's Q to the power 5/3, the swap barrier with ln 10 and the mixing limit 2/N (thousandths for real chains) do not
   come out exact in twelfths. */
//@nl
const W_r28chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28chem3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* clinging-ion: with ξ = ℓ/b above 1/z, ions of charge z cover 1 − 1/(zξ) of the chain's charge */
nl('28·chem3.cling',{cite:'the clinging-ion technique',mk:()=>pick([{z:1,t:'one'},{z:2,t:'two'}]),
  say:(p,x,nm)=>'a charged chain has the warmth distance ℓ equal to '+nm+' times its charge spacing b, and its counter-ions carry charge '+p.t+'; they cling until the uncovered spacing is zℓ: give the share of the chain’s charge they cover',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(Q(1),qi(qm(Q(p.z),x))); return r.p>0?G_r28chem3(r):null; },
  w:(x,p)=>W_r28chem3(qsub(Q(1),qi(qm(Q(p.z),x))),[['the uncovered share is given',qi(qm(Q(p.z),x))],[p.z===2?'the ions’ charge of two is left out':'the ions’ charge is taken as two',qsub(Q(1),qi(qm(Q(3-p.z),x)))],['every charge is taken to act, none covered',null],['the ratio is turned the wrong way, b/ℓ over z',qsub(Q(1),qd(x,Q(p.z)))]]),
  ln:(x,p,r)=>'1 − 1 ÷ ('+p.z+' × '+qs(x)+') = '+r});
/* filled-stiffness: the side-by-side bound, the shares' average of the two stiffnesses */
nl('28·chem3.side',{cite:'the filled-stiffness technique',mk:()=>pick([{f:72,m:3,n:'glass',mn:'nylon'},{f:230,m:3,n:'carbon',mn:'nylon'},{f:72,m:4,n:'glass',mn:'a stiffer resin'}]),
  say:(p,x,nm)=>'a plastic of '+p.m+' GPa ('+p.mn+') is filled with '+p.n+' fibres of '+p.f+' GPa making up '+nm+' of its volume; give the side-by-side bound on its stiffness, φE_f + (1 − φ)E_m, in GPa',
  f:(x,p)=>x.p>0&&x.p<x.q?G_r28chem3(qa(qm(x,Q(p.f)),qm(qsub(Q(1),x),Q(p.m)))):null,
  w:(x,p)=>W_r28chem3(qa(qm(x,Q(p.f)),qm(qsub(Q(1),x),Q(p.m))),[['the plastic’s part is left out',qm(x,Q(p.f))],['the plastic is counted whole, not by its share',qa(qm(x,Q(p.f)),Q(p.m))],['the shares are swapped',qa(qm(qsub(Q(1),x),Q(p.f)),qm(x,Q(p.m)))],['the in-a-row bound is given',qi(qa(qd(x,Q(p.f)),qd(qsub(Q(1),x),Q(p.m))))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.f+' + (1 − '+qs(x)+') × '+p.m+' = '+r});
/* filled-stiffness: the in-a-row bound, the reciprocal of the shares' average of reciprocals */
nl('28·chem3.row',{cite:'the filled-stiffness technique',mk:()=>pick([{f:6,m:3},{f:12,m:3},{f:6,m:2},{f:12,m:4},{f:8,m:2}]),
  say:(p,x,nm)=>'grains of '+p.f+' GPa make up '+nm+' of the volume of a plastic of '+p.m+' GPa, stacked in a row across the pull so they share one pull and add their stretches; give the in-a-row bound on the stiffness in GPa',
  f:(x,p)=>x.p>0&&x.p<x.q?G_r28chem3(qi(qa(qd(x,Q(p.f)),qd(qsub(Q(1),x),Q(p.m))))):null,
  w:(x,p)=>W_r28chem3(qi(qa(qd(x,Q(p.f)),qd(qsub(Q(1),x),Q(p.m)))),[['the side-by-side bound is given',qa(qm(x,Q(p.f)),qm(qsub(Q(1),x),Q(p.m)))],['the sum of reciprocals is not turned back over, and is read as GPa',qa(qd(x,Q(p.f)),qd(qsub(Q(1),x),Q(p.m)))],['the shares are swapped',qi(qa(qd(qsub(Q(1),x),Q(p.f)),qd(x,Q(p.m))))],['the plain average of the two stiffnesses is taken',qd(Q(p.f+p.m),Q(2))]]),
  ln:(x,p,r)=>'1 ÷ ('+qs(x)+' ÷ '+p.f+' + (1 − '+qs(x)+') ÷ '+p.m+') = '+r});
/* broken-part: the cut-chain index, the C=O absorbance over a reference band's */
nl('28·chem3.index',{cite:'the broken-part technique',mk:()=>pick([{r:Q(1,2),t:'0.5'},{r:Q(2,5),t:'0.4'},{r:Q(4,5),t:'0.8'},{r:Q(1,4),t:'0.25'}]),
  say:(p,x,nm)=>'a thin layer shaved from a weathered plastic part absorbs '+nm+' at 1715 per cm, the C=O band of cut chains, and '+p.t+' at a reference band of the plastic itself; give the index that cancels the layer’s thickness',
  f:(x,p)=>x.p>0?G_r28chem3(qd(x,p.r)):null,
  w:(x,p)=>W_r28chem3(qd(x,p.r),[['the ratio is put the other way up',qd(p.r,x)],['the absorbances are multiplied',qm(x,p.r)],['the C=O absorbance is taken as the index, the thickness left in',x],['the reference is taken away, not divided',qsub(x,p.r)]]),
  ln:(x,p,r)=>'index = '+qs(x)+' ÷ '+p.t+' = '+r});
sd('28·chem3.inputs','28·chem3','shares, ratios and absorbances',()=>pick([Q(1,2),Q(1,3),Q(1,4),Q(1,5),Q(2,5),Q(3,10),2,3,Q(3,2)]));
//@st
const S4_r28chem3=v=>{ const f=qf(v); return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const T1_r28chem3=v=>{ const f=qf(v), t=Math.round(f*10); return Math.abs(t/10-f)<1e-9&&f>=1&&f<1000; };
const V_r28chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!T1_r28chem3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* filled-stiffness: the fibres' stiffness to the side-by-side bound of a filled nylon, φE_f + (1 − φ)·3 (affine, not walked back) */
T('28·chem3.mix','28·chem3','gigapascals','gigapascals','the filled-stiffness technique',
  (q,c0)=>{ if(!(qf(q.v)>3&&qf(q.v)<=500)) return null; const c=pk([[Q(1,5),'a fifth'],[Q(3,10),'three tenths'],[Q(2,5),'two fifths'],[Q(1,10),'a tenth'],[Q(3,20),'15%'],[Q(1,2),'half']].filter(c=>{ const v=qa(qm(c[0],q.v),qm(qa(Q(1),qn(c[0])),Q(3))); return nice(v)&&T1_r28chem3(v); })); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the stiffness of the fibres filling a nylon of 3 GPa, '+p.t+' of its volume, laid side by side along the pull so the two share one stretch and add their pulls: find the side-by-side bound on its stiffness in gigapascals',
  (p,x)=>qa(qm(p.s,x),qm(qa(Q(1),qn(p.s)),Q(3))),
  (p,x)=>V_r28chem3(qa(qm(p.s,x),qm(qa(Q(1),qn(p.s)),Q(3))),[[qm(p.s,x),'the nylon’s part is left out'],[qa(qm(p.s,x),Q(3)),'the nylon is counted whole, not by its share'],[qa(qm(qa(Q(1),qn(p.s)),x),qm(p.s,Q(3))),'the shares are swapped'],[qi(qa(qd(p.s,x),qd(qa(Q(1),qn(p.s)),Q(3)))),'the in-a-row bound is given']]));
//@src
S('28·chem3.s_fibre','28·chem3','gigapascals','a fibre’s stiffness off a sheet',()=>{ const c=pk([['glass',72],['glass',72],['carbon',230]]), w=pk(WHO); return {v:Q(c[1]),story:w+' reads from a maker’s sheet at '+AT()+' that the '+c[0]+' fibre for a filled plastic is '+c[1]+' gigapascals stiff.'}; });
