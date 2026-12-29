/* 25·bio How Does a Protein Speed Up a Change or Fall Apart? (biology, rung 25). Techniques: halfway-hold, look-alike, relay, burst,
   switch-on, tag, two-kinds, run-back.
   No stations: the page's amounts are kJ per mole and moles a litre of urea, and neither unit has a station in or out of it in the
   live web, so a station on them would be an island; the run-back steps are number links instead.
   Numbers only from the page: speed-up K_c/K_u = K_S/K_T; each 5.7 kJ per mole of extra hold a factor of ten at 25 °C; the look-alike
   ceiling K_S/K_look (10⁻⁴ over 10⁻⁸); the steady rate k₂k₃E₀/(k₂ + k₃); the tag rate k_top x/(K + x); glow 100 folded and 20
   unfolded, K = (100 − y)/(y − 20); ΔG = ΔG_w − m c with m = 5 kJ/mol per mol/L, ΔG_w = 25 at a midpoint of 5. Other slopes,
   holding levels and rate ratios are made-up cases.
   No link: relay (arrows and bonds, no amount) and switch-on (one clip between the 15th and 16th building blocks, nothing to
   compute from it). The burst size (k₂/(k₂ + k₃))² gives denominators past twelve for nearly every ratio, so the burst technique is
   linked through its steady rate. */
//@nl
const W_r25bio=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r25bio=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* halfway-hold: a speed-up of ten to the power n needs n × 5.7 kJ per mole more hold on the halfway state than on the substrate */
nl('25·bio.hold',{cite:'the halfway-hold technique',mk:()=>({}),
  say:(p,x,nm)=>'an enzyme speeds its change by ten to the power '+nm+', and each 5.7 kJ per mole by which it holds the halfway state more tightly than the substrate is a factor of ten at 25 °C; give that extra hold in kJ per mole',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=20?Q(57*n,10):null; },
  w:x=>{ const n=wh(x); return n?W_r25bio(Q(57*n,10),[['5.7 is added once for the whole speed-up',Q(57+10*n,10)],['the power of ten is read as the hold itself',Q(n)],['each factor of ten is taken as twice 5.7',Q(57*n,5)],['the hold is divided by 5.7, not multiplied',null]]):[]; },
  ln:(x,p,r)=>'hold = '+qs(x)+' × 5.7 = '+r});
/* look-alike: the speed-up a look-alike promises is at most the substrate's holding level over the look-alike's */
nl('25·bio.ceiling',{cite:'the look-alike technique',mk:()=>({k:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2),Q(2),Q(5)])}),
  say:(p,x,nm)=>'a binding protein chosen on a look-alike of a halfway state holds the substrate at a holding level of '+nm+' micromoles a litre and the look-alike at '+qs(p.k)+' micromoles a litre; give the most speed-up the look-alike estimate allows',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,p.k); return OK_r25bio(r)&&r.p>r.q?r:null; },
  w:(x,p)=>W_r25bio(qd(x,p.k),[['the ratio is turned upside down',qd(p.k,x)],['the two levels are multiplied',qm(x,p.k)],['the look-alike’s level is taken off the substrate’s',qa(x,qn(p.k))]]),
  ln:(x,p,r)=>'speed-up ≤ K_S/K_look = '+qs(x)+' ÷ '+qs(p.k)+' = '+r});
/* burst: after the burst the yellow comes at the steady rate k₂k₃E₀/(k₂ + k₃); over k₃E₀ that is r/(r + 1) with r = k₂/k₃ */
nl('25·bio.steady',{cite:'the burst technique',mk:()=>({}),
  say:(p,x,nm)=>'a cutter’s fast step, freeing the first piece, is '+nm+' times as fast as its slow step, freeing the enzyme; give the steady rate after the burst as a share of the slow step’s rate times the enzyme, k₂k₃E₀/(k₂ + k₃) over k₃E₀',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(x,qa(x,Q(1))); return OK_r25bio(r)?r:null; },
  w:x=>W_r25bio(qd(x,qa(x,Q(1))),[['the share for the fast step is given',qd(Q(1),qa(x,Q(1)))],['the burst’s size, the share squared, is given',qm(qd(x,qa(x,Q(1))),qd(x,qa(x,Q(1))))],['the steady rate is taken as the fast step’s',x],['the slow step alone is taken to set the whole rate',Q(1)]]),
  ln:(x,p,r)=>'k₂k₃/(k₂ + k₃) ÷ k₃ = r/(r + 1) = '+qs(x)+'/('+qs(x)+' + 1) = '+r});
/* tag: the rate of loss levels off, k_top x/(K + x), so at x = n times K it is n/(n + 1) of the top rate */
nl('25·bio.tag',{cite:'the tag technique',mk:()=>({}),
  say:(p,x,nm)=>'a tagging look-alike is given at '+nm+' times its holding level; the rate of loss is k_top x/(K + x): give it as a share of the top rate',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(x,qa(x,Q(1))); return OK_r25bio(r)?r:null; },
  w:x=>W_r25bio(qd(x,qa(x,Q(1))),[['the rate is taken to grow in proportion, x over K',x],['the share left is given, K/(K + x)',qd(Q(1),qa(x,Q(1)))],['the level is doubled on top, as if half were reached at K/2',qd(qm(x,Q(2)),qa(qm(x,Q(2)),Q(1)))]]),
  ln:(x,p,r)=>'x/(K + x) with K as 1: '+qs(x)+'/(1 + '+qs(x)+') = '+r});
/* two-kinds: a glow of y, folded 100 and unfolded 20, gives K = (100 − y)/(y − 20) */
nl('25·bio.glow',{cite:'the two-kinds technique',mk:()=>({}),
  say:(p,x,nm)=>'a protein glows at 100 folded and 20 unfolded, and part way along its S with urea it glows at '+nm+'; give the unfolding ratio K, unfolded over folded, (100 − y)/(y − 20)',
  f:x=>{ if(!(x.p>20*x.q)||!(x.p<100*x.q)) return null; const r=qd(qsub(Q(100),x),qsub(x,Q(20))); return OK_r25bio(r)?r:null; },
  w:x=>{ if(!(x.p>20*x.q)||!(x.p<100*x.q)) return []; const r=qd(qsub(Q(100),x),qsub(x,Q(20))); return W_r25bio(r,[['folded over unfolded is given',qd(qsub(x,Q(20)),qsub(Q(100),x))],['the unfolded share, not the ratio, is given',qd(qsub(Q(100),x),Q(80))],['the unfolded glow is left out, (100 − y)/y',qd(qsub(Q(100),x),x)]]); },
  ln:(x,p,r)=>'K = (100 − '+qs(x)+')/('+qs(x)+' − 20) = '+r});
/* run-back: an energy at urea c run back along the line, ΔG_w = ΔG + m c */
nl('25·bio.water',{cite:'the run-back technique',mk:()=>pick([{m:5,c:2},{m:5,c:3},{m:5,c:4},{m:4,c:3},{m:2,c:4}]),
  say:(p,x,nm)=>'an unfolding energy of '+nm+' kJ per mole is read at '+p.c+' moles a litre of urea, on a line whose slope m is '+p.m+' kJ per mole for each mole a litre; run it back to none and give the hold in plain water, in kJ per mole',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,Q(p.m*p.c)); return OK_r25bio(r)?r:null; },
  w:(x,p)=>W_r25bio(qa(x,Q(p.m*p.c)),[['the slope times the urea is taken off, not added',qsub(x,Q(p.m*p.c))],['the reading is multiplied by the slope',qm(x,Q(p.m))],['the slope is added once, not times the urea',qa(x,Q(p.m))],['the reading is taken as the hold in water',x]]),
  ln:(x,p,r)=>'ΔG_w = ΔG + m c = '+qs(x)+' + '+p.m+' × '+p.c+' = '+r});
/* run-back: the midpoint, where the hold is used up, is the hold in plain water over the slope */
nl('25·bio.mid',{cite:'the run-back technique',mk:()=>({m:pick([5,4,2])}),
  say:(p,x,nm)=>'a protein’s hold on its folded shape in plain water is '+nm+' kJ per mole, and on the line run back from its S the hold falls by '+p.m+' kJ per mole for each mole a litre of urea; give the urea strength at the midpoint, where the hold is used up, in moles a litre',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.m)); return OK_r25bio(r)&&r.p<=12*r.q?r:null; },
  w:(x,p)=>W_r25bio(qd(x,Q(p.m)),[['the hold is multiplied by the slope',qm(x,Q(p.m))],['the midpoint is put where half the hold is used',qd(x,Q(2*p.m))],['the slope is taken off the hold',qsub(x,Q(p.m))]]),
  ln:(x,p,r)=>'c_mid = ΔG_w/m = '+qs(x)+' ÷ '+p.m+' = '+r});
sd('25·bio.seed','25·bio','powers of ten, ratios and glow readings',()=>pick([pick([3,4,8]),pick([1,2,3,4,5,9]),pick([28,30,36,40,52,60,68,84,90]),pick([28,36,40,52,68,84,90]),pick([5,10,15,20,25])]));
