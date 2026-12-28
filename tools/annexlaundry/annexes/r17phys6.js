/* 17·phys6 What Does a Star Spectrum Say? (astronomy, rung 17). Techniques: colour, correction, dip-area, growth, freed, order, spin-age,
   width. Numbers only from the page: the reddening times about 3.1 is the dimming of V; output in Suns 10^(−0.4(M_all − 4.74)), with
   corrections near −3 for a 30,000 K star and −2 for a 3,300 K one; a triangular dip's area ½ × base × depth (0.02 nm, 0.4: 0.004 nm);
   dip area as N on the weak part, as √N on the wing part; age = the Sun's age × (P/P_sun)², so P as √t; the step at hc/E =
   1240 eV nm over E (3.4 eV: about 365 nm). Logs only where exact: magnitude differences that are multiples of 2.5.
   No link: the colour technique's temperature fit and the freed and order techniques' e to the minus E over kT are not exact; the width
   technique's calibrated rule (27.59 − 14.94 log₁₀ W) is not exact, so only its hydrogen step is linked. No new units. */
//@nl
const W3_r17phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its input is positive and three distinct slips survive */
const NL_r17phys6=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* colour: the reddening, in hundredths of a magnitude, times 3.1 is the dimming of V */
NL_r17phys6('17·phys6.dust',{cite:'the colour technique',mk:()=>({}),
  say:(p,x,nm)=>'dust makes a star’s colour number '+nm+' hundredths of a magnitude larger than its temperature allows; the dimming of its V light is about 3.1 times that: give the dimming, in hundredths of a magnitude',
  f:x=>{ const n=wh(x); return n&&n%10===0&&n<=300?Q(31*n/10):null; },
  w:x=>{ const n=wh(x); return W3_r17phys6(Q(31*n/10),[['the reddening is taken as the dimming',n],['the reddening is divided by 3.1',n%31===0?n/31*10:null],['3 is taken, not 3.1',3*n],['the colour excess is taken off the dimming',Q(21*n/10)],['2.5 is taken, as for a log of light',Q(5*n/2)]]); },
  ln:(x,p,r)=>'3.1 × '+qs(x)+' = '+r});
/* correction: V brighter than the Sun's whole-light magnitude by v, plus the correction: 2.5k magnitudes is 10ᵏ Suns, given in thousands */
const TH_r17phys6=(x,c)=>{ const k=qd(qa(x,c),Q(5,2)); return k.q===1&&k.p>=2&&k.p<=5?Q(Math.pow(10,k.p),1000):null; };
NL_r17phys6('17·phys6.output',{cite:'the correction technique',mk:()=>pick([{c:Q(5,2),s:'2.5'},{c:Q(5),s:'5'}]),
  say:(p,x,nm)=>'a hot star’s true V magnitude is '+nm+' magnitudes brighter than the Sun’s whole-light magnitude, and its whole-light correction makes it '+p.s+' magnitudes brighter still; give its whole output, in thousands of Suns',
  f:(x,p)=>qpos(x)&&qlt(x,Q(15))?TH_r17phys6(x,p.c):null,
  w:(x,p)=>{ const k=qd(qa(x,p.c),Q(5,2)).p; return W3_r17phys6(TH_r17phys6(x,p.c),[['the correction is left out',TH_r17phys6(x,Q(0))],['the correction is taken off, not added',TH_r17phys6(x,qn(p.c))],['the output is given in Suns, not thousands',Math.pow(10,k)],['one tenfold too many is taken',TH_r17phys6(x,qa(p.c,Q(5,2)))],['one tenfold too few is taken',TH_r17phys6(x,qa(p.c,Q(-5,2)))]]); },
  ln:(x,p,r)=>'10^(0.4 × ('+qs(x)+' + '+p.s+')) = 10^'+qd(qa(x,p.c),Q(5,2)).p+' Suns = '+r+' thousand'});
/* dip-area: a triangular dip's area, ½ × base × depth, in thousandths of a nanometre */
NL_r17phys6('17·phys6.dip',{cite:'the dip-area technique',mk:()=>pick([{d:Q(2,5),s:'0.4'},{d:Q(1,2),s:'0.5'},{d:Q(1,5),s:'0.2'},{d:Q(4,5),s:'0.8'}]),
  say:(p,x,nm)=>'a dark line’s dip is a triangle '+nm+' thousandths of a nanometre across at its base and '+p.s+' deep, with the light outside it counted as 1; give its dip area, in thousandths of a nanometre',
  f:(x,p)=>{ const n=wh(x); return n&&n<=200?qm(Q(n),qm(p.d,Q(1,2))):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys6(qm(Q(n),qm(p.d,Q(1,2))),[['the half is left out, a rectangle taken',qm(Q(n),p.d)],['the depth is left out',Q(n,2)],['the light left at the bottom is used, not the depth',qm(Q(n),qm(qsub(Q(1),p.d),Q(1,2)))],['the base is halved twice',qm(Q(n),qm(p.d,Q(1,4)))]]); },
  ln:(x,p,r)=>'½ × '+qs(x)+' × '+p.s+' = '+r});
/* growth: on the wing part the dip area grows as √N, on the weak part as N */
NL_r17phys6('17·phys6.growth',{cite:'the growth technique',mk:()=>pick([{k:2,wing:1},{k:3,wing:1},{k:2,wing:0},{k:3,wing:0}]),
  say:(p,x,nm)=>'a line on the '+(p.wing?'part of the growth curve where its wings fill':'weak, straight part of the growth curve')+' has a dip area of '+nm+' thousandths of a nanometre; give its area with '+(p.wing?p.k*p.k:p.k)+' times as many atoms',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qm(x,Q(p.k)):null,
  w:(x,p)=>W3_r17phys6(qm(x,Q(p.k)),p.wing?[['the area is taken to grow as the atoms, as on the weak part',qm(x,Q(p.k*p.k))],['the area is taken not to grow, as on the flat part',x],['the area is taken to grow as the log of the atoms',null],['the area is taken to grow as the square of the atoms',qm(x,Q(p.k*p.k*p.k*p.k))],['the root is taken twice',null],['the factor is added to the area',qa(x,Q(p.k*p.k))]]
    :[['the area is taken to grow as the root of the atoms',null],['the area is taken not to grow, as on the flat part',x],['the area is taken to grow as the square of the atoms',qm(x,Q(p.k*p.k))],['the factor is added to the area',qa(x,Q(p.k))],['the area is halved, as if the line went black',qm(x,Q(p.k,2))]]),
  ln:(x,p,r)=>p.wing?qs(x)+' × √'+(p.k*p.k)+' = '+r:qs(x)+' × '+p.k+' = '+r});
/* spin-age: age as the square of the spin period */
NL_r17phys6('17·phys6.age',{cite:'the spin-age technique',mk:()=>pick([{k:Q(2)},{k:Q(3)},{k:Q(1,2)}]),
  say:(p,x,nm)=>'a Sun-like star braked by its wind is '+nm+' hundred million years old; give the age, in hundreds of millions of years, of a star of the same colour whose spin period is '+(p.k.q===1?p.k.p+' times as long':'half as long'),
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>W3_r17phys6(qm(x,qm(p.k,p.k)),[['the age is taken to go as the period',qm(x,p.k)],['the age is taken to go as the root of the period',null],['the square is turned over',qd(x,qm(p.k,p.k))],['the age is taken to go as the cube',qm(x,qm(p.k,qm(p.k,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.k)+')² = '+r});
sd('17·phys6.amounts','17·phys6','reddenings, dips and ages',()=>pick([pick([10,20,30,50,100]),pick([5,10,20,40]),pick([Q(5,2),Q(5),Q(15,2),Q(10)]),pick([2,4,6,8])]));
//@st
const B_r17phys6=BigInt, PR_r17phys6=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17phys6={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17phys6=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17phys6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17phys6(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys6){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys6[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17phys6(v.p)); const [lo,hi]=BS_r17phys6[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys6(Math.round(v.p)), d=B_r17phys6(v.q); if(k>=0) n*=B_r17phys6(10)**B_r17phys6(k); else d*=B_r17phys6(10)**B_r17phys6(-k); if(n%d!==B_r17phys6(0)) continue; const t=n/d; if(t>=B_r17phys6(10)&&t<B_r17phys6(10000)) return true; } return false; };
const V_r17phys6=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys6(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17phys6=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17phys6(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17phys6=(a,b)=>qa(a,qn(b)), F_r17phys6=a=>a.p/a.q;
/* spin-age: a spin period to the period of a star of the same colour k² times as old, ×k */
const F_r17phys6_spin=(p,x)=>qm(x,Q(p.k)),
  W_r17phys6_spin=(p,x)=>V_r17phys6(qm(x,Q(p.k)),[[qm(x,Q(p.k*p.k)),'the period is taken to grow as the age'],[qd(x,Q(p.k)),'the older star is taken to spin faster'],[qa(x,Q(p.k*p.k)),'the age’s factor is added to the period'],[x,'the period is taken not to change']],'days');
T('17·phys6.spin','17·phys6','days','days','the spin-age technique',
  (q,c)=>qf(q.v)<=60?PK_r17phys6([{k:2},{k:3}],F_r17phys6_spin,W_r17phys6_spin,'days',q):null,
  p=>'that is the spin period of a Sun-like star, read from the dips its spots make; a star of the same colour, braked by its wind, '+(p.k*p.k)+' times as old has a period that grows as the square root of age: find its spin period in days',
  F_r17phys6_spin,W_r17phys6_spin);
/* width: a level's depth in eV to the longest wavelength that frees an electron from it, 1240 eV nm over E */
const F_r17phys6_step=(p,x)=>qd(Q(1240),x),
  W_r17phys6_step=(p,x)=>V_r17phys6(qd(Q(1240),x),[[qm(Q(1240),x),'the energy is multiplied, not divided'],[qd(Q(1240),qm(x,Q(2))),'the energy is doubled'],[qd(x,Q(1240)),'the fraction is turned over'],[qd(Q(124),x),'1240 is read as 124']],'nanometres');
T('17·phys6.step','17·phys6','electronvolts','nanometres','the width technique',
  (q,c)=>qf(q.v)>=1&&qf(q.v)<=14?PK_r17phys6([{}],F_r17phys6_step,W_r17phys6_step,'nanometres',q):null,
  ()=>'that is how deep a level of an atom lies; light carries hc/λ, which is 1240 eV nm over its wavelength, so the light that can just free an electron from that level marks a step in a star’s light: find that wavelength in nanometres',
  F_r17phys6_step,W_r17phys6_step);
//@src
S('17·phys6.s_spots','17·phys6','days','a star’s spot dips',()=>{ const n=pk([5,8,10,12,13,26]), w=pk(WHO); return {v:Q(n),story:w+' times the dips in a Sun-like star’s light at '+AT()+': its spots come round every '+n+' days.'}; });
S('17·phys6.s_level','17·phys6','electronvolts','a level’s depth',()=>{ const n=pk([[2,1],[4,1],[31,10],[5,2],[31,5],[8,1]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads from a table at '+AT()+' that an electron sits '+(n[0]/n[1])+' electronvolts below freedom.'}; });
