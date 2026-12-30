/* 31·nav3 How Does Satellite Positioning Get to the Centimetre? (navigation, rung 31). Techniques: base-mark, electron-count, whole-count,
   misfit-check, lone-receiver, setting-signal, reflected-signal. Numbers only from the page: P₂ − P₁ = (γ − 1)I₁ with γ the frequency ratio
   squared; W = (5 4; 4 5), misses (−0.3, 0.6) give 0.81, the ratio check 1.01 ÷ 0.81; n − 4 free directions; wet delay Z ÷ sin e, twice
   Z at 30°; independent errors add by their squares; N = 77.6 p ÷ T in dry air, p in hectopascals (N ≈ 93, 265 hPa, 221 K); a ripple each
   time 2h sin e grows by a wavelength. Frequency pairs in simple ratios, sines other than 1/2, and the other N are made-up cases.
   No link: the base-mark technique subtracts ranges of twenty thousand kilometres and signed corrections, too large and signed for a card;
   the alarm level e^(−x/2) = 10⁻⁵ and the electron count from 40.3 and f² do not come out exact. */
//@nl
const W3_r31nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* electron-count: the upper air's delay at the higher frequency from the difference of the two ranges, I₁ = (P₂ − P₁) ÷ (γ − 1) */
nl('31·nav3.delay',{cite:'the electron-count technique',mk:()=>pick([{a:2,b:1},{a:3,b:2},{a:4,b:3},{a:5,b:4}]),
  say:(p,x,nm)=>'a satellite sends on two frequencies in the ratio '+p.a+' to '+p.b+', and the range read on the lower is '+nm+' metres longer than on the higher, the upper air’s delay going as one over the frequency squared; give that delay on the higher frequency, in metres',
  f:(x,p)=>qpos(x)?qd(x,Q(p.a*p.a-p.b*p.b,p.b*p.b)):null,
  w:(x,p)=>{ const g=Q(p.a*p.a,p.b*p.b), r=qd(x,qsub(g,Q(1))); return W3_r31nav3(r,[['the difference itself is taken as the delay',x],['the ratio is not squared, so the difference is divided by the ratio less 1',qd(x,Q(p.a-p.b,p.b))],['the delay on the lower frequency is given, γ times the one asked',qm(r,g)],['the difference is divided by γ, not by γ − 1',qd(x,g)]]); },
  ln:(x,p,r)=>'γ = ('+p.a+'/'+p.b+')² = '+qs(Q(p.a*p.a,p.b*p.b))+'; I₁ = '+qs(x)+' ÷ (γ − 1) = '+r});
/* whole-count: the size of a candidate's misses in the spread grid's own measure, dᵀWd with W = (5 4; 4 5) */
nl('31·nav3.size',{cite:'the whole-count technique',mk:()=>({m:pick([Q(1,2),Q(-1,2),Q(1,4),Q(-1,4)])}),
  say:(p,x,nm)=>'a whole-number candidate misses two real wave counts by '+nm+' and '+qs(p.m)+' waves, and the spread grid undone is W = (5 4; 4 5); give the candidate’s size dᵀWd',
  f:(x,p)=>qpos(x)&&qlt(x,Q(2))?qa(qa(qm(Q(5),qm(x,x)),qm(Q(8),qm(x,p.m))),qm(Q(5),qm(p.m,p.m))):null,
  w:(x,p)=>{ const a=qm(Q(5),qm(x,x)), b=qm(Q(8),qm(x,p.m)), c=qm(Q(5),qm(p.m,p.m)), r=qa(qa(a,b),c); return W3_r31nav3(r,[['the leaning part 8·d₁·d₂ is left out, as if each count were rounded alone',qa(a,c)],['the leaning part is taken with the wrong sign',qsub(qa(a,c),b)],['the leaning part is counted once, 4·d₁·d₂, not twice',qa(qa(a,qm(Q(4),qm(x,p.m))),c)],['the plain squared size d₁² + d₂² is used',qa(qm(x,x),qm(p.m,p.m))]]); },
  ln:(x,p,r)=>'5·'+qs(x)+'² + 8·'+qs(x)+'·('+qs(p.m)+') + 5·('+qs(p.m)+')² = '+r});
/* whole-count: the ratio check, second nearest over nearest */
nl('31·nav3.ratio',{cite:'the whole-count technique',mk:()=>({s:pick([Q(1,2),Q(3,4),Q(4,5),Q(1),Q(2),Q(3)])}),
  say:(p,x,nm)=>'the nearest whole-number fix has size '+qs(p.s)+' in the spread’s measure and the second nearest has size '+nm+'; give the ratio check, second over nearest, that is asked to be several before the fix is kept',
  f:(x,p)=>qpos(x)&&qlt(p.s,x)?qd(x,p.s):null,
  w:(x,p)=>W3_r31nav3(qd(x,p.s),[['the nearest is put over the second',qd(p.s,x)],['the sizes are taken apart',qsub(x,p.s)],['the sizes are multiplied',qm(x,p.s)]]),
  ln:(x,p,r)=>'ratio = '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* misfit-check: n satellites and four unknowns leave n − 4 free directions */
nl('31·nav3.free',{cite:'the misfit-check technique',mk:()=>({}),
  say:(p,x,nm)=>'a least-squares fix for place and clock, four unknowns, uses '+nm+' satellites; give how many free directions its misfits have, the count of squared standard bells their sum behaves as',
  f:x=>{ const n=wh(x); return n&&n>=5&&n<=40?Q(n-4):null; },
  w:x=>{ const n=wh(x); return W3_r31nav3(Q(n-4),[['the place alone is counted as unknown, three, not four',Q(n-3)],['every satellite is counted as a free direction',Q(n)],['the unknowns are counted twice over',n>8?Q(n-8):null],['one more is taken off, as for a spread',Q(n-5)]]); },
  ln:(x,p,r)=>qs(x)+' − 4 = '+r});
/* reflected-signal: the antenna's height in wavelengths from the ripples counted, h = ripples ÷ (2 × change in sin e) */
nl('31·nav3.ripple',{cite:'the reflected-signal technique',mk:()=>({d:pick([Q(1,10),Q(1,5),Q(1,4),Q(3,10),Q(1,2)])}),
  say:(p,x,nm)=>'an antenna counts '+nm+' ripples in a satellite’s strength while the sine of its height angle grows by '+qs(p.d)+'; the reflected path is 2h sin e longer; give the antenna’s height above the water, in wavelengths',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?qd(x,qm(Q(2),p.d)):null; },
  w:(x,p)=>W3_r31nav3(qd(x,qm(Q(2),p.d)),[['the 2 for the down-and-up path is left out',qd(x,p.d)],['the ripples are multiplied by the change in sine',qm(x,qm(Q(2),p.d))],['the 2 is put on top',qd(qm(x,Q(2)),p.d)]]),
  ln:(x,p,r)=>'h = '+qs(x)+' ÷ (2 × '+qs(p.d)+') = '+r});
sd('31·nav3.counts','31·nav3','satellites, ripples, misses and metres',()=>pick([pick([5,6,7,8,9,10,12]),pick([10,12,15,20,21,24,30]),pick([Q(1,2),Q(1,4),Q(3,4),Q(1,3),Q(2,3)]),pick([2,3,Q(13,4),4,6])]));
//@st
const EQ_r31nav3=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r31nav3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r31nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r31nav3(v)||EQ_r31nav3(v,r)||o.some(z=>EQ_r31nav3(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* lone-receiver: the wet air's upright delay to the delay along a slanted path, Z ÷ sin e */
const W_r31nav3_slant=(p,x)=>V3_r31nav3(qd(x,p.s),[[qm(x,p.s),'the upright delay is multiplied by the sine, not divided'],[x,'the upright delay is taken for the slanted path'],[qd(x,qm(p.s,p.s)),'the slant is put in twice']]);
T('31·nav3.slant','31·nav3','centimetres','centimetres','the lone-receiver technique',
  q=>{ const s=pk([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4)].filter(s=>{ const r=qd(q.v,s); return nice(r)&&OK_r31nav3(r)&&qf(r)<=400&&W_r31nav3_slant({s},q.v).length===3; })); return s?{s}:null; },
  p=>'that is the wet air’s upright delay over a receiver, and a satellite stands at a height angle whose sine is '+qs(p.s)+'; the path meets about the upright delay over the sine: find the wet delay along that path in centimetres',
  (p,x)=>qd(x,p.s),W_r31nav3_slant);
/* lone-receiver: independent errors add by their squares; another error of b cm joins this one */
const W_r31nav3_rss=(p,x)=>V3_r31nav3(Q(p.c),[[qa(x,Q(p.b)),'the two errors are added straight, as if they always leaned together'],[Q(Math.abs(qf(x)-p.b)),'one error is taken off the other'],[qd(qa(x,Q(p.b)),Q(2)),'the two errors are averaged']]);
T('31·nav3.rss','31·nav3','centimetres','centimetres','the lone-receiver technique',
  (q,c)=>{ if(q.v.q!==1) return null; const a=q.v.p, T3=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]; const m=[]; for(const [u,v,w] of T3) for(let k=1;k<=12;k++){ if(u*k===a) m.push({b:v*k,c:w*k}); if(v*k===a) m.push({b:u*k,c:w*k}); }
    const o=pk(m.filter(o=>o.c<=400&&W_r31nav3_rss(o,q.v).length===3)); return o||null; },
  p=>'that is one error in a fix, and another, independent of it, is '+p.b+' cm; independent errors add by their squares: find the whole error in centimetres',
  (p,x)=>Q(p.c),W_r31nav3_rss);
/* setting-signal: the pressure of dry air to its temperature from the bending number, T = 77.6 p ÷ N with p in hectopascals */
const W_r31nav3_T=(p,x)=>V3_r31nav3(qd(qm(x,Q(776)),Q(p.N)),[[qd(qm(x,Q(388,5)),Q(p.N)),'the kilopascals are put in as hectopascals'],[qd(qm(x,Q(10*p.N)),Q(388,5)),'the rule is turned over, N times p over 77.6'],[qd(qm(x,Q(388,50)),Q(p.N)),'the kilopascals are turned into hectopascals the wrong way, divided by 10'],[qm(x,Q(776)),'the bending number is left out']]);
T('31·nav3.temp','31·nav3','kilopascals','kelvin','the setting-signal technique',
  (q,c)=>{ const N=pk([97,194].filter(N=>{ const r=qd(qm(q.v,Q(776)),Q(N)); return nice(r)&&OK_r31nav3(r)&&qf(r)>=180&&qf(r)<=320&&W_r31nav3_T({N},q.v).length===3; })); return N?{N}:null; },
  p=>'that is the pressure of dry air at the height a setting signal skims, and its bending number there is '+p.N+'; in dry air the bending number is 77.6 times the pressure in hectopascals over the temperature: find the temperature in kelvin',
  (p,x)=>qd(qm(x,Q(776)),Q(p.N)),W_r31nav3_T);
//@src
S('31·nav3.s_wet','31·nav3','centimetres','the wet air’s delay',()=>{ const n=pk([6,8,10,12,15,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+'’s receiver at '+AT()+' solves for the wet air’s upright delay: '+n+' centimetres.'}; });
S('31·nav3.s_air','31·nav3','kilopascals','pressure high in the air',()=>{ const n=pk([25,30,35,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads off a weather balloon’s record at '+AT()+' the pressure where a setting signal skims: '+n+' kilopascals.'}; });
