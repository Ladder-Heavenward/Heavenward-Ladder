/* 21·math9 Which Substitution Cracks This Integral? (analysis and calculus, rung 21). Techniques: moving-line, table, undoing-area,
   symmetry-test. Numbers only from the page: √(x² + 1) = t − x gives x = (t² − 1)/(2t) and the root (t² + 1)/(2t); the shower
   ∫₀^∞ t²e^−t dt = 2 litres by the table (each further power one more row: n!); the trough y = x², water 2√y wide, cross section
   (4/3)h^{3/2} (h = 4 dm: 32/3 dm², here in centimetres with y = x²/c); t = tan(θ/2) gives cos θ = (1 − t²)/(1 + t²) and
   sin θ = 2t/(1 + t²). Other sizes are made-up cases.
   No link: the three symmetry tests themselves choose a substitution, not an amount (the half-angle link carries the technique's
   fall-back); the lap 2π/√3 and the slide's length carry π, √2 and ln. */
//@nl
const W3_r21math9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKn_r21math9=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const FAC_r21math9=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
/* table: ∫₀^∞ tⁿe^−t dt, run as a table of slopes of tⁿ against undoings of e^−t, is n! */
nl('21·math9.table',{cite:'the table technique',mk:()=>({}),
  say:(p,x,nm)=>'a passing shower fills a barrel at tⁿ e^−t litres a minute, t minutes after it starts, with n = '+nm+'; run the table of slopes of tⁿ against undoings of e^−t, with signs taking turns, and give the total in litres from t = 0 on',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=6?Q(FAC_r21math9(n)):null; },
  w:x=>{ const n=wh(x); if(!n) return []; return W3_r21math9(Q(FAC_r21math9(n)),[['the run is stopped a row early',FAC_r21math9(n-1)],['the run goes a row too far',FAC_r21math9(n+1)],['only the first diagonal’s number is kept',n],['the power is squared',n*n]]); },
  ln:(x,p,r)=>{ const n=wh(x); const t=[]; for(let i=n;i>=1;i--) t.push(i); return 'the constant terms at t = 0: '+t.join(' · ')+' = '+r; }});
/* moving-line: √(x² + 1) = t − x gives x = (t² − 1)/(2t) */
nl('21·math9.line',{cite:'the moving-line technique',mk:()=>({}),
  say:(p,x,nm)=>'to clear the root from √(x² + 1), it is set equal to t − x, so that squaring cancels x²; give x when t = '+nm,
  f:x=>{ if(!qpos(x)||!qlt(Q(1),x)) return null; const r=qd(qsub(qm(x,x),Q(1)),qm(Q(2),x)); return OKn_r21math9(r)?r:null; },
  w:x=>W3_r21math9(qd(qsub(qm(x,x),Q(1)),qm(Q(2),x)),[['the root (t² + 1)/(2t) is given, not x',qd(qa(qm(x,x),Q(1)),qm(Q(2),x))],['the 2 below is lost',qd(qsub(qm(x,x),Q(1)),x)],['t is not squared',qd(qsub(x,Q(1)),Q(2))]]),
  ln:(x,p,r)=>'x = (t² − 1) ÷ (2t) = ('+qs(x)+'² − 1) ÷ (2 · '+qs(x)+') = '+r});
/* symmetry-test: when no test passes, t = tan(θ/2) gives cos θ = (1 − t²)/(1 + t²), sin θ = 2t/(1 + t²) */
nl('21·math9.half',{cite:'the symmetry-test technique',mk:()=>({c:pick([0,1])}),
  say:(p,x,nm)=>'a form passes none of the three symmetry tests, so t = tan(θ/2) is put in; give '+(p.c?'cos θ':'sin θ')+' when t = '+nm,
  f:(x,p)=>{ if(!qpos(x)) return null; const d=qa(Q(1),qm(x,x)), r=p.c?qd(qsub(Q(1),qm(x,x)),d):qd(qm(Q(2),x),d); return OKn_r21math9(r)?r:null; },
  w:(x,p)=>{ const d=qa(Q(1),qm(x,x)), cs=qd(qsub(Q(1),qm(x,x)),d), sn=qd(qm(Q(2),x),d); return W3_r21math9(p.c?cs:sn,p.c?[['sin θ is given instead',sn],['the bottom 1 + t² is left off',qsub(Q(1),qm(x,x))],['the fraction is turned over',qe(x,Q(1))?null:qd(d,qsub(Q(1),qm(x,x)))],['t itself is taken for cos θ',x]]:[['cos θ is given instead',cs],['the bottom 1 + t² is left off',qm(Q(2),x)],['the fraction is turned over',qd(d,qm(Q(2),x))],['t itself is taken for sin θ',x],['tan θ is given',qe(x,Q(1))?null:qd(qm(Q(2),x),qsub(Q(1),qm(x,x)))]]); },
  ln:(x,p,r)=>(p.c?'cos θ = (1 − t²) ÷ (1 + t²) = (1 − ':'sin θ = 2t ÷ (1 + t²) = 2 · '+qs(x)+' ÷ (1 + ')+qs(x)+'²'+(p.c?') ÷ (1 + '+qs(x)+'²)':')')+' = '+r});
sd('21·math9.values','21·math9','powers and values of t',()=>pick([2,3,4,5,6,Q(1,2),Q(1,3),Q(2,3),Q(3,2),Q(5,2),Q(4,3)]));
//@st
const OK_r21math9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21math9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21math9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RT_r21math9=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* undoing-area: a trough y = x²/c filled to depth h holds a cross section (4/3) h √(ch) */
T('21·math9.trough','21·math9','centimetres','square centimetres','the undoing-area technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const k=pk([1,2,3,4,5,6,8,9,10,12].filter(k=>{ const s=RT_r21math9(qm(q.v,Q(k))); return s&&OK_r21math9(qm(qm(q.v,s),Q(4,3)),'square centimetres'); })); return k?{k,s:RT_r21math9(qm(q.v,Q(k)))}:null; },
  p=>'that is the depth of water in a trough whose cross section is the curve y = x²'+(p.k===1?'':'/'+p.k)+' in centimetres; at height y the water is twice the root of '+(p.k===1?'':p.k)+'y wide, and the area beside the curve is the box less the area under it, so the water’s cross section is four thirds of the depth times the root of '+(p.k===1?'':p.k+' times ')+'the depth: find that cross section in square centimetres',
  (p,x)=>qm(qm(x,p.s),Q(4,3)),
  (p,x)=>V_r21math9(qm(qm(x,p.s),Q(4,3)),'square centimetres',[[qm(qm(x,p.s),Q(2,3)),'the area under the curve is taken, not the area beside it'],[qm(qm(x,p.s),Q(2)),'the whole box is taken'],[qm(qm(x,x),Q(4,3)),'the root is left off the depth']]));
//@src
S('21·math9.s_trough','21·math9','centimetres','water in a trough',()=>{ const n=pk([4,6,8,9,10,12,16,18,25]), w=pk(WHO); return {v:Q(n),story:w+' fills a curved water trough at '+AT()+' to a depth of '+n+' cm.'}; });
