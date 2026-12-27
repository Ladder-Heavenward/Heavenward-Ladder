/* 8·phys5 How Much Energy Does One Bit of Light Carry? (physics: quantum, rung 8). Techniques: levelled-current, shortest-wavelength,
   colour-table, line-rule. Numbers only from the page: 2.0, 1.0, 0.5 μA through screens passing half; 70,000 V, hc/(eV) with
   h = 6.626 × 10⁻³⁴ J·s, c = 3.00 × 10⁸ m/s, e = 1.602 × 10⁻¹⁹ C (about 1,240 picometres over the kilovolts); equal lumps by
   wavelength, colours 450 to 600 nm; √f = k(Z − 1) with k = 5.0 × 10⁷. A screen passing a third is a made-up case.
   No link: the levelled current's count of electrons, 1.25 × 10¹³ a second from 2 μA, divides by 1.602 × 10⁻¹⁹ C, which is no small
   rational. New unit picometres: the X-ray limit (18 pm) sits below the nanometre's front parts; it leads out to kilovolts and to electronvolts, and in from nanometres. New unit kilovolts (an X-ray tube's plate), led out to volts. */
//@nl
const W3_r08phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* colour-table: a count at equal power to the count for as many lumps as at 450 nm */
nl('8·phys5.lumps',{cite:'the colour-table technique',mk:()=>({l:pick([500,550,600])}),
  say:(p,x,nm)=>'pondweed gives off '+nm+' bubbles a minute under '+p.l+' nm light, at the same power as under 450 nm light; equal joules hold lumps in proportion to the wavelength, so give the bubbles it would give for as many lumps as at 450 nm',
  f:(x,p)=>qpos(x)&&x.p<=500?qm(x,Q(450,p.l)):null,
  w:(x,p)=>W3_r08phys5(qm(x,Q(450,p.l)),[['the count is multiplied by the ratio of wavelengths, not divided',qm(x,Q(p.l,450))],['equal power is taken as equal lumps',x],['the count is divided by the wavelength in hundreds of nanometres, not scaled back to 450',qm(x,Q(100,p.l))]]),
  ln:(x,p,r)=>qs(x)+' · 450/'+p.l+' = '+r});
/* line-rule: the square root of a line's frequency over the step, plus one, is the place number */
nl('8·phys5.place',{cite:'the line-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'an element’s strongest X-ray line has a square root of frequency of '+nm+' × 10⁷, and the step k of the line rule √f = k(Z − 1) is 5 × 10⁷; give its place number Z',
  f:x=>{ const n=wh(x); return n&&n>=10&&n<=495&&n%5===0?Q(n/5+1):null; },
  w:x=>{ const n=wh(x); return W3_r08phys5(Q(n/5+1),[['the one is not added back',n/5],['one is taken off instead of added',n/5-1],['the one is added before dividing',Q(n+1,5)],['the root is multiplied by the step',n*5+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 5 + 1 = '+r});
/* line-rule: the line frequency goes as the square of one less than the place */
nl('8·phys5.ratio',{cite:'the line-rule technique',mk:()=>({z:pick([2,3,4])}),
  say:(p,x,nm)=>'by the line rule an element’s line frequency goes as the square of one less than its place number; give how many times the line frequency of the element at place '+nm+' is that of the element at place '+p.z,
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=32&&n!==p.z?Q((n-1)*(n-1),(p.z-1)*(p.z-1)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08phys5(Q((n-1)*(n-1),(p.z-1)*(p.z-1)),[['the ratio is not squared',Q(n-1,p.z-1)],['the one is not taken off',Q(n*n,p.z*p.z)],['the ratio is turned over',Q((p.z-1)*(p.z-1),(n-1)*(n-1))],['the places are squared and the one taken off after',Q(n*n-1,p.z*p.z-1)]]); },
  ln:(x,p,r)=>'('+(wh(x)-1)+'/'+(p.z-1)+')² = '+r});
sd('8·phys5.seed','8·phys5','counts, places and roots',()=>pick([10,12,20,25,26,29,30,135,140]));
//@st
const V3_r08phys5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['picometres']='picometre'; SING['kilovolts']='kilovolt';
/* shortest-wavelength: a tube's voltage in kilovolts to the shortest wavelength, hc/(eV) */
T('8·phys5.limit','8·phys5','kilovolts','picometres','the shortest-wavelength technique',
  (q,c)=>{ if(!(qf(q.v)>=10)||qf(q.v)>150) return null; return nice(qd(Q(1240),q.v))?{}:null; },
  ()=>'that is the voltage across an X-ray tube; no lump of its light carries more than the energy eV one electron brings, so the shortest wavelength is hc/(eV), which with h, c and e works out at about 1,240 picometres over the kilovolts: find the shortest wavelength, in picometres',
  (p,x)=>qd(Q(1240),x),
  (p,x)=>V3_r08phys5(qd(Q(1240),x),[[qd(x,Q(1240)),'the fraction is turned over, eV over hc'],[qd(Q(124),x),'a power of ten is lost'],[qd(Q(12400),x),'a power of ten is gained'],[qd(Q(1240000),x),'the kilovolts are not turned into volts, and the limit is given a thousand times too long'],[qm(x,Q(1240,1000)),'the wavelength is taken to grow with the voltage']]));
/* shortest-wavelength: the limit back to the voltage, in inverse proportion */
T('8·phys5.volts','8·phys5','picometres','kilovolts','the shortest-wavelength technique',
  (q,c)=>{ if(!(qf(q.v)>=8)||qf(q.v)>62000) return null; return nice(qd(Q(1240),q.v))?{}:null; },
  ()=>'that is the shortest wavelength an X-ray tube gives off, set by hc/(eV), about 1,240 picometres over the kilovolts, so the limit falls in inverse proportion to the voltage: find the voltage across the tube, in kilovolts',
  (p,x)=>qd(Q(1240),x),
  (p,x)=>V3_r08phys5(qd(Q(1240),x),[[qd(Q(124),x),'a power of ten is lost'],[qd(Q(12400),x),'a power of ten is gained'],[qd(x,Q(1240)),'the fraction is turned over'],[qd(Q(620),x),'the 1,240 is halved']]));
/* shortest-wavelength: a lump's wavelength to its energy, hc/λ, the same rule read for one lump */
T('8·phys5.lump','8·phys5','picometres','electronvolts','the shortest-wavelength technique',
  (q,c)=>{ if(!(qf(q.v)>=20)||qf(q.v)>62000) return null; return nice(qd(Q(1240000),q.v))?{}:null; },
  ()=>'that is the wavelength of one lump of X-ray light; a lump of frequency f carries hf, and f = c/λ, so its energy is hc/λ, which with h, c and e works out at about 1.24 million electronvolts over the picometres: find its energy, in electronvolts',
  (p,x)=>qd(Q(1240000),x),
  (p,x)=>V3_r08phys5(qd(Q(1240000),x),[[qd(Q(124000),x),'a power of ten is lost'],[qd(Q(1240),x),'the answer is given in kiloelectronvolts but named electronvolts'],[qm(x,Q(1240)),'the energy is taken to grow with the wavelength'],[qd(Q(620000),x),'the 1.24 million is halved']]));
/* shortest-wavelength: nanometres to picometres, the size X-ray wavelengths are read in */
T('8·phys5.pm','8·phys5','nanometres','picometres','the shortest-wavelength technique',
  q=>q.v.p>0&&qf(q.v)<=60&&nice(qm(q.v,Q(1000)))?{}:null,
  ()=>'that is a wavelength, and X-ray wavelengths are read in picometres, a thousand to the nanometre: find it in picometres',
  (p,x)=>qm(x,Q(1000)),
  (p,x)=>V3_r08phys5(qm(x,Q(1000)),[[qd(x,Q(1000)),'the nanometres are divided by a thousand'],[qm(x,Q(100)),'a nanometre is taken as a hundred picometres'],[qm(x,Q(10)),'a nanometre is taken as ten picometres']]));
/* shortest-wavelength: kilovolts to volts, the electron's energy in electronvolts being the volts it crosses */
T('8·phys5.kv','8·phys5','kilovolts','volts','the shortest-wavelength technique',
  q=>q.v.p>0&&qf(q.v)<=99?{}:null,
  ()=>'that is the voltage an electron crosses in an X-ray tube, and a kilovolt is a thousand volts: find it in volts, the electronvolts each electron brings',
  (p,x)=>qm(x,Q(1000)),
  (p,x)=>V3_r08phys5(qm(x,Q(1000)),[[qd(x,Q(1000)),'the kilovolts are divided by a thousand'],[qm(x,Q(100)),'a kilovolt is taken as a hundred volts'],[qm(x,Q(10000)),'a power of ten too many']]));
/* levelled-current: the current through a screen that passes a share of the light */
T('8·phys5.screen','8·phys5','microamps','microamps','the levelled-current technique',
  q=>{ const s=pk([[Q(1,2),'one screen that passes half the light'],[Q(1,4),'two screens that each pass half the light'],[Q(1,3),'a screen that passes a third of the light']].filter(s=>q.v.p>0&&qf(q.v)<=1000&&nice(qm(q.v,s[0])))); return s?{s:s[0],t:s[1]}:null; },
  p=>'that is the levelled current from a zinc plate lit by an ultraviolet lamp, every freed electron collected; the lamp now shines through '+p.t+', and the levelled current is directly proportional to the light falling on the plate: find the new current, in microamps',
  (p,x)=>qm(x,p.s),
  (p,x)=>V3_r08phys5(qm(x,p.s),[[x,'the current is taken to stay the same'],[qd(x,p.s),'the share is put upside down'],[qm(x,qm(p.s,p.s)),'the share is counted twice'],[qa(x,qn(p.s)),'the share is taken off the current']]));
//@src
S('8·phys5.s_tube','8·phys5','kilovolts','an X-ray tube',()=>{ const n=pk([20,25,31,40,50]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate on an X-ray tube at '+AT()+': it runs at '+n+' kilovolts.'}; });
S('8·phys5.s_limit','8·phys5','picometres','the edge of an X-ray spread',()=>{ const n=pk([20,31,40,62]), w=pk(WHO); return {v:Q(n),story:w+' measures the X-rays from a tube at '+AT()+': none is shorter than '+n+' picometres.'}; });
S('8·phys5.s_plate','8·phys5','microamps','a lit zinc plate',()=>{ const n=pk([2,4,6,8,12]), w=pk(WHO); return {v:Q(n),story:w+' lights a clean zinc plate with an ultraviolet lamp at '+AT()+' and reads the levelled current: '+n+' microamps.'}; });
