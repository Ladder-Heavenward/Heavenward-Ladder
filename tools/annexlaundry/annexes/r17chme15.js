/* 17·chme15 How Do You Correct Raoult's Law for Mixtures That Misbehave? (chemical engineering, rung 17). Techniques: discount,
   two-constant, family, group, area. Numbers only from the page: pure pushes 100 and 60 kPa; ln γ₁ = A x₂², A = 1.0; γ₁ about 1.90 and
   γ₂ about 1.04 at x₁ = 0.2; the stall share x₁ = ½(1 + ln(P₁/P₂) ÷ A), a stall only when A > ln(P₁/P₂) (about 0.51); at a stall each
   discount is the whole pressure over that part's pure push; a mixture of many parts is built from its pairs, 1 or 2, 2, 3 constants a
   pair by family. Other constants, shares, pressures and part counts are made-up cases; logs of push ratios are given as cases, not found.
   No link: the two-constant formula needs logs of the two discounts (not exact); the group technique's tabled volumes and surfaces
   (0.901, 0.674 ...) give answers past what a number link may show; the area test needs a table, not a number in hand. */
//@nl
const W_r17chme15=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const N_r17chme15=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* discount: the log of a part's discount is A times the square of the other part's share */
nl('17·chme15.logd',{cite:'the discount technique',mk:()=>({s:pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(2,5),Q(3,5),Q(4,5)])}),
  say:(p,x,nm)=>'a liquid pair fits the one-constant discount curve with A = '+nm+', and part 1 makes up '+qs(qsub(Q(1),p.s))+' of the molecules; give the log of part 1’s discount, A times the square of the other part’s share',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||x.p>20*x.q) return null; const r=qm(x,qm(p.s,p.s)); return N_r17chme15(r)?r:null; },
  w:(x,p)=>W_r17chme15(qm(x,qm(p.s,p.s)),[['the share is not squared',qm(x,p.s)],['part 1’s own share is squared',qm(x,qm(qsub(Q(1),p.s),qsub(Q(1),p.s)))],['A is squared along with the share',qm(qm(x,x),qm(p.s,p.s))]]),
  ln:(x,p,r)=>'ln γ₁ = A x₂² = '+qs(x)+' · ('+qs(p.s)+')² = '+r});
/* discount: the stall share x₁ = ½(1 + ln(P₁/P₂) ÷ A), when A is larger than that log */
nl('17·chme15.stall',{cite:'the discount technique',mk:()=>({L:pick([Q(1,2),Q(1,4),Q(1,5),Q(2,5),Q(1,3)])}),
  say:(p,x,nm)=>'a liquid pair fits the one-constant discount curve with A = '+nm+', and the log of its pure pushes’ ratio, part 1’s over part 2’s, is '+qs(p.L)+'; give part 1’s share at the stall point, where the log of the ratio of the pushes per share is zero',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||!qlt(p.L,x)||x.p>20*x.q) return null; const r=qd(qa(Q(1),qd(p.L,x)),Q(2)); return N_r17chme15(r)?r:null; },
  w:(x,p)=>W_r17chme15(qd(qa(Q(1),qd(p.L,x)),Q(2)),[['the log is taken off, not added',qd(qsub(Q(1),qd(p.L,x)),Q(2))],['the half is forgotten',qa(Q(1),qd(p.L,x))],['A is set over the log, not under it',qlt(qd(x,p.L),Q(1))?qd(qa(Q(1),qd(x,p.L)),Q(2)):null],['the log over A alone is given',qd(p.L,x)]]),
  ln:(x,p,r)=>'x₁ = ½(1 + '+qs(p.L)+' ÷ '+qs(x)+') = '+r});
/* two-constant: at a stall point each discount is the whole pressure over that part's pure push */
nl('17·chme15.gamma',{cite:'the two-constant technique',mk:()=>({P:pick([100,120,90,80])}),
  say:(p,x,nm)=>'a mixture stalls at '+p.P+' kPa, vapour and liquid sharing alike, and one part’s pure push at that temperature is '+nm+' kPa; give that part’s discount there',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||!qlt(x,Q(p.P))) return null; const r=qd(Q(p.P),x); return N_r17chme15(r)?r:null; },
  w:(x,p)=>W_r17chme15(qd(Q(p.P),x),[['the pure push is set over the pressure',qd(x,Q(p.P))],['the excess over the pure push is given',qd(qsub(Q(p.P),x),x)],['the discount is taken as 1, as in the like-minded rule',Q(1)]]),
  ln:(x,p,r)=>'γ = '+p.P+' ÷ '+qs(x)+' = '+r});
/* family: a mixture of n parts built from its pairs, c constants a pair */
nl('17·chme15.pairs',{cite:'the family technique',mk:()=>({c:pick([2,2,3,3,1])}),
  say:(p,x,nm)=>'a design program builds a mixture of '+nm+' parts from its pairs, using a family of discount curves with '+p.c+' fitted constant'+(p.c===1?'':'s')+' a pair; give how many constants it must hold',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=20?Q(p.c*n*(n-1)/2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17chme15(Q(p.c*n*(n-1)/2),[['each pair is counted twice',Q(p.c*n*(n-1))],['one set is counted for each part, not each pair',Q(p.c*n)],['the constants a pair are forgotten',Q(n*(n-1)/2)],['each part is paired with itself too',Q(p.c*n*(n+1)/2)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return p.c+' · '+n+' · '+(n-1)+' ÷ 2 = '+r; }});
sd('17·chme15.consts','17·chme15','constants, pushes and counts of parts',()=>pick([1,2,3,4,5,6,Q(3,2),Q(5,4),50,60,75]));
//@st
const SI_r17chme15=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const KPA_r17chme15=v=>nice(v)&&SI_r17chme15(v,3,-3,9);
const V_r17chme15=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ok(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* discount: a part's pure push to its push in the mixture, share × discount × pure push */
T('17·chme15.push','17·chme15','kilopascals','kilopascals','the discount technique',
  (q,c)=>{ if(!(qf(q.v)<=1000)) return null; const m=pk([Q(1,5),Q(1,4),Q(1,2),Q(2,5),Q(4,5),Q(3,4)].flatMap(s=>[['1.9',Q(19,10)],['1.5',Q(3,2)],['1.25',Q(5,4)],['2',Q(2)],['1.04',Q(26,25)]].map(g=>[s,g[0],g[1]])).filter(([s,t,g])=>KPA_r17chme15(qm(q.v,qm(s,g))))); return m?{s:m[0],t:m[1],g:m[2]}:null; },
  p=>'that is the pure push of one part of a liquid mixture at a column’s temperature; the part makes up '+qs(p.s)+' of the molecules, and its discount, measured for this mixture, is '+p.t+': find its push in the mixture, in kilopascals',
  (p,x)=>qm(x,qm(p.s,p.g)),
  (p,x)=>V_r17chme15(qm(x,qm(p.s,p.g)),[[qm(x,p.s),'the like-minded rule is used, the discount left out'],[qm(x,p.g),'the share is left out'],[qd(qm(x,p.s),p.g),'the push is divided by the discount']],KPA_r17chme15));
//@src
S('17·chme15.s_pure','17·chme15','kilopascals','a pure liquid’s push',()=>{ const n=pk([60,100,40,80,120,50]), w=pk(WHO); return {v:Q(n),story:w+' looks up, at '+AT()+', the push of a pure solvent at a column’s working temperature: '+n+' kilopascals.'}; });
