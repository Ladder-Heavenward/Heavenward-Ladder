/* 17·phys17 What Does a Straight Line on Log Paper Mean? (astronomy and space, rung 17). Techniques: radio-slope, class-line,
   fourth-power, crater-units, rock-rule, fluid-swap, fade-power, onset, figure-reading. Numbers only from the page: radio slopes −0.7,
   −0.1 and +2; settled count S/(aV); flattening number 10(1 − b/a) rounded down; light output as the fourth power of the spread; crater
   width as energy to the power one fourth, a sixth of the gravity on the Moon; fade powers 2, 4 and about 3.5, 10n dB a tenfold; a reading line
   through 8 kV at 1.0 cm and 12 kV at 2.0 cm. Room sizes, air changes, shedding, other reading lines are made-up cases.
   No new unit. No link: the rock-rule technique, whose rules 1.16 V_s + 1.36 km/s and 0.31 V^(1/4) give speeds of more than four
   figures or roots that are not exact; the class line's slope −2.08, the radio slope from 4.1 and 10 units, the turning
   distance 4πh_th_r/λ and the onset voltage g r ln(S/r) are never exact; the fluid-swap working (dry stiffness plus T/B) gives fractions
   far past what the walk can show. */
//@nl
/* radio-slope: thick hot gas, slope +2, so n times the frequency is n² times the brightness */
nl('17·phys17.radio',{cite:'the radio-slope technique',mk:()=>({}),
  say:(p,x,nm)=>'a cloud of hot gas too thick to see through has a radio slope of +2, the power of frequency its brightness goes as; it is measured again at '+nm+' times the frequency; give how many times as bright it is there',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>[['the slope is used as a factor, not a power',qm(x,Q(2))],['the brightness is taken to go as the frequency',x],['the slope is added, not used as a power',qa(x,Q(2))]],
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* class-line: shedding into a well-mixed room settles where it equals removal, C = S/(aV) */
nl('17·phys17.air',{cite:'the class-line technique',mk:()=>pick([{V:50,a:20},{V:100,a:10},{V:40,a:25},{V:200,a:10},{V:100,a:20},{V:50,a:40}]),
  say:(p,x,nm)=>'people and machines shed '+nm+' thousand specks an hour into a clean room of '+p.V+' cubic metres whose filtered air sweeps it out '+p.a+' times an hour; give the settled count, specks a cubic metre, where shedding equals removal',
  f:(x,p)=>qpos(x)?qd(qm(x,Q(1000)),Q(p.a*p.V)):null,
  w:(x,p)=>[['the air changes are left out',qd(qm(x,Q(1000)),Q(p.V))],['the thousands are dropped',qd(x,Q(p.a*p.V))],['the air changes are put on top',qd(qm(x,Q(1000*p.a)),Q(p.V))]],
  ln:(x,p,r)=>qs(x)+' × 1000 ÷ ('+p.a+' × '+p.V+') = '+r});
/* fourth-power: n times the spread of the stars' speeds is n⁴ times the light output */
nl('17·phys17.fourth',{cite:'the fourth-power technique',mk:()=>({}),
  say:(p,x,nm)=>'an oval galaxy’s stars have '+nm+' times the spread of speeds of another’s, and measured ovals lie on a line of slope 4 on log paper of light output against spread; give how many times the light it gives out',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=5?Q(n*n*n*n):null; },
  w:x=>{ const n=wh(x); return [['the slope is used as a factor, not a power',Q(4*n)],['the spread is squared, not raised to the fourth',Q(n*n)],['the spread is cubed',Q(n*n*n)]]; },
  ln:(x,p,r)=>qs(x)+'⁴ = '+r});
/* fourth-power: the flattening number 10(1 − b/a), rounded down, with the long width 10 */
nl('17·phys17.flat',{cite:'the fourth-power technique',mk:()=>({}),
  say:(p,x,nm)=>'an oval galaxy looks '+nm+' wide across its short width and 10 across its long; give its flattening number, 10 times one less the ratio of short to long, rounded down',
  f:x=>qpos(x)&&!qlt(x,Q(3))&&qlt(x,Q(10))?Q(Math.floor(10-x.p/x.q)):null,
  w:x=>{ const r=Math.floor(10-x.p/x.q); return [['the short width is given, not what it falls short by',x],[Number.isInteger(x.p/x.q)?'the number is counted from 1, not 0':'the number is rounded up, not down',Q(r+1)],['the 10 in front is left out',qd(qsub(Q(10),x),Q(10))]]; },
  ln:(x,p,r)=>'10 × (1 − '+qs(x)+'/10), rounded down = '+r});
/* crater-units: width goes as energy to the power one fourth */
nl('17·phys17.crater',{cite:'the crater-units technique',mk:()=>pick([{g:1,w:'on the Earth, in like ground'},{g:6,w:'on the Moon, where gravity is a sixth of ours, in like ground'}]),
  say:(p,x,nm)=>'a crater '+p.w+' is '+nm+' times as wide as one on the Earth; width goes as (E/ρg) to the power one fourth, so run backward the energy goes as width⁴ times ρg; give how many times the energy its hit carried',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=5?Q(n*n*n*n,p.g):null; },
  w:(x,p)=>{ const n=wh(x), e=n*n*n*n; return [['the width is taken to go as the energy',Q(n,p.g)],['the width is squared, not raised to the fourth',Q(n*n,p.g)],p.g===1?['the energy is taken to go as the width cubed, like a volume',Q(n*n*n)]:['the gravity is left out',Q(e)],p.g===1?['the fourth root is taken, not the fourth power',null]:['the gravity is multiplied, not shared',Q(e*p.g)]]; },
  ln:(x,p,r)=>qs(x)+'⁴'+(p.g===1?'':' ÷ '+p.g)+' = '+r});
/* fade-power: n times as far, a power of ten, adds 10·n·log₁₀ of the factor in decibels */
nl('17·phys17.fade',{cite:'the fade-power technique',mk:()=>pick([{n:Q(2),w:'in open space'},{n:Q(4),w:'far out over flat ground'},{n:Q(7,2),w:'over a city'}]),
  say:(p,x,nm)=>'a phone signal '+p.w+' fades with a fade power of '+qs(p.n)+', so received power falls as one over distance to that power; the handset moves 10 to the power '+nm+' times as far; give how many decibels more the loss is',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<=20?qm(p.n,Q(10*k)):null; },
  w:(x,p)=>{ const k=wh(x); return [['the open-space 20 dB a tenfold is used whatever the ground',Q(20*k)],['the 10 in front is left out',qm(p.n,Q(k))],['the fade power is left out',Q(10*k)]]; },
  ln:(x,p,r)=>'10 × '+qs(p.n)+' × log₁₀ 10^'+qs(x)+' = 10 × '+qs(p.n)+' × '+qs(x)+' = '+r});
sd('17·phys17.counts','17·phys17','ratios, widths and sheddings',()=>pick([pick([2,3,4,5]),pick([16,81,256,625]),pick([10,100,1000]),pick([4,5,6,7,8,9]),pick([20,40,50,100,200])]));
/* every link's slips: positive, apart from the right answer and from each other */
L.filter(l=>l.id.startsWith('17·phys17.')&&!l.u_r17phys17).forEach(l=>{ const s0=l.slips; l.u_r17phys17=1; l.slips=(s,p)=>{ let r=null; try{ r=l.act(s,p); }catch(e){ r=null; } const out=[];
  for(const x of s0(s,p)){ if(!(x.v.p>0)||(r&&qe(x.v,r.v))||out.some(z=>qe(z.v,x.v))) continue; out.push(x); } return out.slice(0,3); }; });
//@st
const B_r17phys17=BigInt, PR_r17phys17=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17phys17={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17phys17=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys17){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys17[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17phys17[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys17(Math.round(v.p)), d=B_r17phys17(v.q); if(k>=0) n*=B_r17phys17(10)**B_r17phys17(k); else d*=B_r17phys17(10)**B_r17phys17(-k); if(n%d!==B_r17phys17(0)) continue; const t=n/d; if(t>=B_r17phys17(10)&&t<B_r17phys17(10000)) return true; } return false; };
const V_r17phys17=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys17(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r17phys17=v=>String(+(v.p/v.q).toFixed(4));
const qsub_r17phys17=(a,b)=>qa(a,qm(Q(-1),b));
/* figure-reading: a figure's radius to the surge's peak voltage along a straight reading line */
T('17·phys17.figure','17·phys17','centimetres','volts','the figure-reading technique',
  (q,c)=>{ const v=qf(q.v); if(!(v>0&&v<=8)) return null; const m=pk([[1,8,2,12],[1,5,3,9],[2,10,4,16],[1,6,2,10],[1,4,2,7]].filter(L=>{ const s=Q(L[3]-L[1],L[2]-L[0]), V=qa(Q(L[1]),qm(s,qsub_r17phys17(q.v,Q(L[0])))); return V.p>0&&OK_r17phys17(qm(V,Q(1000)),'volts'); })); return m?{L:m}:null; },
  p=>'that is the radius of a branching figure a surge left on a film under a pointed contact; a straight reading line through known surges, '+p.L[1]+' kilovolts at '+p.L[0]+' cm and '+p.L[3]+' kilovolts at '+p.L[2]+' cm, turns a radius into a peak voltage: find the surge’s peak, in volts',
  (p,x)=>{ const L=p.L, s=Q(L[3]-L[1],L[2]-L[0]); return qm(qa(Q(L[1]),qm(s,qsub_r17phys17(x,Q(L[0])))),Q(1000)); },
  (p,x)=>{ const L=p.L, s=Q(L[3]-L[1],L[2]-L[0]), r=qm(qa(Q(L[1]),qm(s,qsub_r17phys17(x,Q(L[0])))),Q(1000));
    return V_r17phys17(r,[[qm(qm(s,x),Q(1000)),'only the slope is used, as if the line passed through zero at the start'],[qm(qd(qm(Q(L[1]),x),Q(L[0])),Q(1000)),'the voltage is taken in proportion to the radius'],[qm(qa(Q(L[1]),qm(s,x)),Q(1000)),'the radius is not measured from the first point'],[qa(Q(L[1]),qm(s,qsub_r17phys17(x,Q(L[0])))),'the kilovolts are given as volts']],'volts'); });
//@src
S('17·phys17.s_film','17·phys17','centimetres','a surge figure on film',()=>{ const n=pk([Q(3,2),Q(1),Q(2),Q(5,2),Q(3),Q(5,4)]), w=pk(WHO); return {v:n,story:w+' measures a branching figure left on a film by a surge at '+AT()+': '+String(+(n.p/n.q).toFixed(2))+' cm in radius.'}; });
