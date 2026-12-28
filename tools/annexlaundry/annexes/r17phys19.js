/* 17·phys19 Can a Scale Skip the Octave? (waves and sound, rung 17). Techniques: log-size, small-step, prime-grid, third-bridge,
   sliding-generator, any-repeat. Numbers only from the page: the octave 1200 hundredths, equal steps 1200/n (240 for five, 100 for
   twelve); gongs on every 16th, 8th, 4th and 2nd beat; small steps of about 90, 71 and 22, a four-step 90 + 22 + 71 + 22, a three-step
   90 + 71 + 22, a two-step 90 + 22; a box scale of as many notes as the product of one more than each prime's count; a bridge at p/q
   sharing the harmonics qf, 2qf, …; a stack of fifths folded by whole octaves, 1200a + Fb, at dial settings 700, 720 and the like; a repeat of 3 cut into 13 steps, 13 log₃ r steps for r (the link takes the power of 3 as its number).
   Every technique linked. Number links on hundredths, counts and steps; one station in hertz for the third bridge. */
//@nl
/* log-size: n equal steps of the octave are 1200/n hundredths each */
nl('17·phys19.equal',{cite:'the log-size technique',mk:()=>({}),
  say:(p,x,nm)=>'an octave, 1200 hundredths, is cut into '+nm+' equal steps; give the size of one step, in hundredths',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(1200,n):null; },
  w:x=>{ const n=wh(x); return [['every step is taken as a piano step of 100',Q(100*n)],['the repeat note is counted as one more step',Q(1200,n+1)],['the notes are counted one short, as steps between',n>2?Q(1200,n-1):null]]; },
  ln:(x,p,r)=>'1200 ÷ '+qs(x)+' = '+r});
/* log-size: a gong cycle of sixteen beats; beat n gets a gong for each of 2, 4, 8, 16 that divides it */
nl('17·phys19.gong',{cite:'the log-size technique',mk:()=>({}),
  say:(p,x,nm)=>'in a gong cycle of sixteen beats, gongs sound on every 2nd, 4th, 8th and 16th beat, the largest on beat 16; give how many gongs sound on beat '+nm,
  f:x=>{ const n=wh(x); if(!(n>=2&&n<=16&&n%2===0)) return null; return Q([2,4,8,16].filter(d=>n%d===0).length); },
  w:x=>{ const n=wh(x), c=[2,4,8,16].filter(d=>n%d===0).length; return [['the largest power of 2 that divides the beat is given, not the count of gongs',Q(Math.pow(2,c))],['the beat is halved',Q(n/2)],['a gong on every beat is counted too',Q(c+1)]]; },
  ln:(x,p,r)=>'the powers 2, 4, 8, 16 that divide '+qs(x)+': '+r});
/* small-step: a step of 2, 3 or 4 small steps, from the sizes 90, 71 and 22 */
nl('17·phys19.small',{cite:'the small-step technique',mk:()=>({}),
  say:(p,x,nm)=>'in the old theory of twenty two small steps, of sizes about 90, 71 and 22 hundredths, a four-step is 90 + 22 + 71 + 22, a three-step 90 + 71 + 22 and a two-step 90 + 22; give the size of a step of '+nm+' small steps, in hundredths',
  f:x=>{ const n=wh(x); return n===2?Q(112):n===3?Q(183):n===4?Q(205):null; },
  w:x=>{ const n=wh(x); return [['the twenty two small steps are taken as equal',Q(1200*n,22)],['every small step is taken as the largest, 90',Q(90*n)],['every step is taken as a piano step of 100 a small step',Q(100*n)]]; },
  ln:(x,p,r)=>(wh(x)===4?'90 + 22 + 71 + 22':wh(x)===3?'90 + 71 + 22':'90 + 22')+' = '+r});
/* prime-grid: a box scale has (one more than the count of 3s) × (one more than the count of 5s) notes */
nl('17·phys19.box',{cite:'the prime-grid technique',mk:()=>({m:pick([1,2,3])}),
  say:(p,x,nm)=>'a scale is built from a list of primes holding 3 '+nm+' times and 5 '+(p.m===1?'once':p.m+' times')+', taking every product of part of the list and folding it into one octave; give how many notes it has',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=20?Q((n+1)*(p.m+1)):null; },
  w:(x,p)=>{ const n=wh(x); return [['the primes in the list are counted, not the products',Q(n+p.m)],['the counts are multiplied without adding one each',Q(n*p.m)],['each entry is taken or left on its own, as if all were different',n+p.m<=9?Q(Math.pow(2,n+p.m)):null],['one more than each count is added, not multiplied',Q(n+p.m+2)]]; },
  ln:(x,p,r)=>'('+qs(x)+' + 1) × ('+p.m+' + 1) = '+r});
/* sliding-generator: n fifths of F stacked, folded into one octave: every note is 1200a + Fb */
nl('17·phys19.stack',{cite:'the sliding-generator technique',mk:()=>({F:pick([700,720,705,690,696])}),
  say:(p,x,nm)=>'on a keyboard whose every note is so many octaves and fifths from one note, the dial sets the fifth to '+p.F+' hundredths; '+nm+' fifths are stacked and whole octaves of 1200 taken off; give how many hundredths above the starting note the stack lands',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1&&n<=40)) return null; const r=(p.F*n)%1200; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=(p.F*n)%1200; return [['the pure fifth of 702 is used, not the dial’s',(702*n)%1200||null],['the stack is measured down from the octave above',Q(1200-r)],['piano steps of 100 are counted whatever the dial says',(700*n)%1200||null],['one octave too few is taken off',r+1200<=999?Q(r+1200):null]].filter(c=>c[1]!==null).map(([a,b])=>[a,typeof b==='number'?Q(b):b]); },
  ln:(x,p,r)=>qs(x)+' × '+p.F+' − 1200 × '+Math.floor(p.F*wh(x)/1200)+' = '+r});
/* any-repeat: a ratio r that is a power of 3 lies 13 log₃ r steps up a repeat of 3 cut in thirteen */
nl('17·phys19.steps',{cite:'the any-repeat technique',mk:()=>({}),
  say:(p,x,nm)=>'a scale repeats at three times the frequency, cut into 13 equal steps; give how many steps up the ratio 3 to the power '+nm+' lies, 13 times the log to base 3 of the ratio',
  f:x=>{ const k=wh(x); return k&&k>=1&&13*k<=999?Q(13*k):null; },
  w:x=>{ const k=wh(x); return [['the 13 is left out',x],['the ratio itself is multiplied by 13, not its log',k<=5?Q(13*Math.pow(3,k)):null],['twelve steps a repeat are used, as for the octave',Q(12*k)],['the log is taken to base 2, as for the octave, so the repeat of 3 is counted short',null]]; },
  ln:(x,p,r)=>'13 × log₃ 3^'+qs(x)+' = 13 × '+qs(x)+' = '+r});
sd('17·phys19.counts','17·phys19','step counts, beats, ratios and fifths',()=>pick([pick([2,3,4,5,6,8,10,12,15,20,24]),pick([2,4,6,8,10,12,14,16]),pick([3,9,27,81]),pick([3,4,5,7,12,19])]));
/* every link's slips: positive, apart from the right answer and from each other */
L.filter(l=>l.id.startsWith('17·phys19.')&&!l.u_r17phys19).forEach(l=>{ const s0=l.slips; l.u_r17phys19=1; l.slips=(s,p)=>{ let r=null; try{ r=l.act(s,p); }catch(e){ r=null; } const out=[];
  for(const x of s0(s,p)){ if(!(x.v.p>0)||(r&&qe(x.v,r.v))||out.some(z=>qe(z.v,x.v))) continue; out.push(x); } return out.slice(0,3); }; });
//@st
const B_r17phys19=BigInt, PR_r17phys19=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17phys19={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17phys19=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys19){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys19[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17phys19[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys19(Math.round(v.p)), d=B_r17phys19(v.q); if(k>=0) n*=B_r17phys19(10)**B_r17phys19(k); else d*=B_r17phys19(10)**B_r17phys19(-k); if(n%d!==B_r17phys19(0)) continue; const t=n/d; if(t>=B_r17phys19(10)&&t<B_r17phys19(10000)) return true; } return false; };
const V_r17phys19=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys19(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r17phys19=v=>String(+(v.p/v.q).toFixed(4));
/* third-bridge: an open string's frequency to the lowest harmonic the two sides share, q times it for a bridge at p/q */
T('17·phys19.bell','17·phys19','hertz','hertz','the third-bridge technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=2000)) return null; const m=pk([[2,5],[1,3],[2,7],[3,8],[1,4],[3,7],[2,9],[3,10]].filter(([a,b])=>OK_r17phys19(qm(q.v,Q(b)),'hertz')&&V_r17phys19(qm(q.v,Q(b)),[[qm(q.v,Q(a)),''],[qm(q.v,Q(b,a)),''],[qm(q.v,Q(b,b-a)),'']],'hertz').length===3)); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is the frequency of an open string; a third bridge set under it '+p.a+'/'+p.b+' of the way along, in lowest terms, splits it into two sides that sound '+p.b+'/'+p.a+' and '+p.b+'/'+(p.b-p.a)+' of that: find the lowest harmonic the two sides share, the bell above both, in hertz',
  (p,x)=>qm(x,Q(p.b)),
  (p,x)=>V_r17phys19(qm(x,Q(p.b)),[[qm(x,Q(p.a)),'the top of the fraction is used, not the bottom'],[qm(x,Q(p.b,p.a)),'the short side’s own note is given'],[qm(x,Q(p.b,p.b-p.a)),'the long side’s own note is given']],'hertz'));
//@src
S('17·phys19.s_string','17·phys19','hertz','an open guitar string',()=>{ const n=pk([110,82,147,196,220,100,120]), w=pk(WHO); return {v:Q(n),story:w+' plucks an open guitar string at '+AT()+' and reads its note on a tuner: '+n+' hertz.'}; });
