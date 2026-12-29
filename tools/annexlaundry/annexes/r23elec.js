/* 23·elec What New Frequencies Does a Bent Response Make? (electrical engineering, rung 23). Techniques: bent-response,
   distortion-share, shared-return, two-tone, difference-tone, junction-finding, falling-slope, doubled-light. Numbers only from the
   page: the second multiple grows as the square of the input, the third as the cube; heating values of multiples add as squares; three
   phases put three times one phase’s third multiple in the shared return (3 × 70 = 210 A); 2f₁ − f₂ (2 × 100.0 − 100.4 = 99.6 MHz); the
   intercept at the output plus half the gap, the gap closing 2 dB per dB; the difference tone f₁(q − p)/p (400 and 500 Hz give 100);
   1064 nm doubled to 532 nm; the step length λ/(4(n₂ − n₁)). Multiples of 3 and 4 per cent etc., index gaps and tones are made-up cases.
   No link: junction-finding reads which multiple is strongest (its growth by square and cube is the bent-response link); the falling-slope
   technique counts load-line crossings on a piecewise curve, not one amount; the whole heating value V₁√(1 + share²) is not exact. */
//@nl
const W_r23elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-tone: the product 2f₁ − f₂ beside two tones f₁ and f₂ = f₁ + d */
nl('23·elec.im3',{cite:'the two-tone technique',mk:()=>({d:pick([Q(2,5),Q(1,5),Q(1,2),Q(1),Q(2)])}),
  say:(p,x,nm)=>'two strong tones at '+nm+' MHz and '+qs(p.d)+' MHz above it reach an amplifier with a small cubed term; give the frequency, in MHz, of the product at twice the lower tone less the upper, just below the pair',
  f:(x,p)=>qpos(x)&&qlt(qm(p.d,Q(4)),x)?qsub(x,p.d):null,
  w:(x,p)=>W_r23elec(qsub(x,p.d),[['the difference of the tones is given, which the squared term makes far away',p.d],['the product above the pair, twice the upper less the lower, is given',qa(x,qm(p.d,Q(2)))],['the sum of the tones is given',qa(qm(x,Q(2)),p.d)]]),
  ln:(x,p,r)=>'2f₁ − f₂ = 2 × '+qs(x)+' − ('+qs(x)+' + '+qs(p.d)+') = '+r});
/* two-tone: the intercept, the output plus half the gap */
nl('23·elec.ip3',{cite:'the two-tone technique',mk:()=>({o:pick([0,5,10])}),
  say:(p,x,nm)=>'two wanted tones come out of an amplifier at '+p.o+' dBm each, and the products beside them lie '+nm+' dB below; the gap closes two decibels for each decibel of input: give the intercept in dBm',
  f:(x,p)=>{ const g=wh(x); return g&&g>=10&&g<=200?qa(Q(p.o),qm(x,Q(1,2))):null; },
  w:(x,p)=>W_r23elec(qa(Q(p.o),qm(x,Q(1,2))),[['the whole gap is added',qa(Q(p.o),x)],['the gap is taken to close three decibels a decibel',qa(Q(p.o),qm(x,Q(1,3)))],['the output is left off',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>p.o+' + '+qs(x)+'/2 = '+r});
/* difference-tone: a mistuning of the top note moves the difference tone by the same hertz, a larger share */
nl('23·elec.mistune',{cite:'the difference-tone technique',mk:()=>({m:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'two loud notes a major third apart, 4 : 5, make a difference tone at '+nm+' Hz; the top note is played '+p.m+' Hz sharp: give by what per cent the difference tone moves',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=1000?Q(100*p.m,n):null; },
  w:(x,p)=>W_r23elec(Q(100*p.m,x.p),[['the hertz moved are given, not the share',Q(p.m)],['the top note’s own share is given',Q(100*p.m,5*x.p)],['the share is taken of the lower note',Q(100*p.m,4*x.p)],['the difference tone is taken to move twice the hertz',Q(200*p.m,x.p)]]),
  ln:(x,p,r)=>p.m+'/'+qs(x)+' × 100 = '+r});
sd('23·elec.counts','23·elec','tones, gaps and difference tones',()=>pick([pick([100,99,Q(502,5),88,108]),pick([40,50,60,80]),pick([50,100,125,200,250])]));
//@st
const SI_r23elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23elec=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23elec(v);
const V_r23elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23elec(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bent-response: a multiple's size when the input is scaled by k: the second as k², the third as k³ */
T('23·elec.multiple','23·elec','millivolts','millivolts','the bent-response technique',
  q=>{ const c=pk([[2,Q(2),'doubled'],[2,Q(1,2),'halved'],[3,Q(2),'doubled'],[3,Q(1,2),'halved'],[3,Q(3,2),'raised by half']].filter(([m,k])=>OK_r23elec(qm(q.v,m===2?qm(k,k):qm(k,qm(k,k))))));
    return c?{m:c[0],k:c[1],how:c[2]}:null; },
  p=>'that is the size of the '+(p.m===2?'second':'third')+' multiple an amplifier with a slightly bent response makes from one pure tone; the input is '+p.how+', and the '+(p.m===2?'second multiple grows as the square':'third multiple grows as the cube')+' of the input: find its new size in millivolts',
  (p,x)=>qm(x,p.m===2?qm(p.k,p.k):qm(p.k,qm(p.k,p.k))),
  (p,x)=>V_r23elec(qm(x,p.m===2?qm(p.k,p.k):qm(p.k,qm(p.k,p.k))),[[qm(x,p.k),'the multiple is taken to grow in step with the input'],[qm(x,p.m===2?qm(p.k,qm(p.k,p.k)):qm(p.k,p.k)),'the power of the other multiple is used'],[qd(x,p.m===2?qm(p.k,p.k):qm(p.k,qm(p.k,p.k))),'the change is put the wrong way up']]));
/* distortion-share: the first multiple's heating value to all the multiples above it, shares adding as squares */
T('23·elec.thd','23·elec','volts','volts','the distortion-share technique',
  q=>{ const c=pk([[3,4,5],[6,8,10],[5,12,13],[8,15,17]].filter(([a,b,s])=>OK_r23elec(qm(q.v,Q(s,100))))); return c?{a:c[0],b:c[1],s:c[2]}:null; },
  p=>'that is the heating value of the first multiple of a bent supply voltage; the third multiple is '+p.a+' per cent of it and the fifth '+p.b+' per cent, the rest too small to count, and heating values of different multiples add as squares: find the heating value of all the multiples above the first, in volts',
  (p,x)=>qm(x,Q(p.s,100)),
  (p,x)=>V_r23elec(qm(x,Q(p.s,100)),[[qm(x,Q(p.a+p.b,100)),'the shares are added, not as squares'],[qm(x,Q(p.b,100)),'only the larger multiple is counted'],[qm(x,Q(p.s*p.s,10000)),'the root of the sum of squares is not taken']]));
/* shared-return: one phase's third multiple to the current in the shared return, three times as much */
T('23·elec.return','23·elec','amps','amps','the shared-return technique',
  q=>OK_r23elec(qm(q.v,Q(3)))&&qf(q.v)<=500?{}:null,
  ()=>'that is the third multiple of the current each of three balanced phases draws, the phases a third of a cycle apart; the first multiples cancel in the shared return, but the thirds are in step and add: find the third-multiple current in the shared return, in amps',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r23elec(qm(x,Q(3)),[[x,'only one phase’s third is counted'],[qd(x,Q(3)),'the three phases are taken to share it'],[qm(x,Q(9)),'the multiple’s number, 3, is put in again on top of the three phases']]));
/* two-tone: the gap below the wanted tones, opened two decibels for each decibel the input is lowered */
T('23·elec.gap','23·elec','decibels','decibels','the two-tone technique',
  q=>{ const k=pk([2,3,5,10].filter(k=>q.v.q===1&&q.v.p>=10&&q.v.p<=200)); return k?{k}:null; },
  p=>'that is how far the products beside two wanted tones lie below them; the input is lowered by '+p.k+' dB, and the gap opens two decibels for each decibel, since the products fall three for one: find the new gap in decibels',
  (p,x)=>qa(x,Q(2*p.k)),
  (p,x)=>V_r23elec(qa(x,Q(2*p.k)),[[qa(x,Q(p.k)),'the gap is taken to open one for one'],[qa(x,Q(3*p.k)),'the products’ own fall is taken as the gap’s'],[qa(x,qn(Q(2*p.k))),'the gap is taken to close when the input falls']]),{par:1});
/* difference-tone: the lower note of an interval p : q to the difference tone f₁(q − p)/p */
T('23·elec.diff','23·elec','hertz','hertz','the difference-tone technique',
  q=>{ const c=pk([[4,5,'a major third'],[2,3,'a fifth'],[3,4,'a fourth'],[5,6,'a minor third']].filter(([a,b])=>qf(q.v)>=50&&qf(q.v)<=2000&&OK_r23elec(qm(q.v,Q(b-a,a))))); return c?{a:c[0],b:c[1],n:c[2]}:null; },
  p=>'that is the lower of two loud notes '+p.n+' apart, tuned to the ratio '+p.a+' : '+p.b+'; the ear, a slightly bent response, hears a tone at the difference of the two: find it in hertz',
  (p,x)=>qm(x,Q(p.b-p.a,p.a)),
  (p,x)=>V_r23elec(qm(x,Q(p.b-p.a,p.a)),[[qm(x,Q(p.b,p.a)),'the top note is given'],[qm(x,Q(p.a+p.b,p.a)),'the sum of the notes is given'],[qm(x,Q(2*p.a-p.b,p.a)),'the other product, twice the lower less the upper, is given'],[qm(x,Q(p.b-p.a,p.b)),'the difference is taken as a share of the top note']]));
/* doubled-light: a crystal with a squared term turns light into its second multiple, half the wavelength */
T('23·elec.double','23·elec','nanometres','nanometres','the doubled-light technique',
  q=>qf(q.v)>=400&&qf(q.v)<=2400&&OK_r23elec(qm(q.v,Q(1,2)))?{}:null,
  ()=>'that is the wavelength of an infrared laser beam sent through a lopsided crystal whose bound charges answer with a small squared term; it makes the second multiple, twice the frequency: find the new light’s wavelength in nanometres',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r23elec(qm(x,Q(1,2)),[[qm(x,Q(2)),'the wavelength is doubled with the frequency'],[x,'the wavelength is taken to stay, only the frequency changing'],[qm(x,Q(1,4)),'the square is taken of the wavelength']]));
/* doubled-light: the step length λ/(4(n₂ − n₁)), nanometres of wavelength to micrometres */
T('23·elec.step','23·elec','nanometres','micrometres','the doubled-light technique',
  q=>{ const c=pk([[1,100],[1,50],[1,40],[3,100]].filter(([a,b])=>qf(q.v)>=400&&qf(q.v)<=2400&&OK_r23elec(qd(q.v,Q(4000*a,b))))); return c?{dn:Q(c[0],c[1])}:null; },
  p=>'that is the wavelength of the light driving a doubling crystal, whose indices at the two colours differ by '+qs(p.dn)+'; the green falls half a cycle out of step in λ/(4(n₂ − n₁)): find that step length in micrometres',
  (p,x)=>qd(x,qm(Q(4000),p.dn)),
  (p,x)=>V_r23elec(qd(x,qm(Q(4000),p.dn)),[[qd(x,qm(Q(1000),p.dn)),'the 4 is left out'],[qd(x,qm(Q(2000),p.dn)),'a whole cycle of slip is taken, not half'],[qm(qd(x,Q(4000)),p.dn),'the index gap is multiplied, not divided']]));
//@src
S('23·elec.s_mains','23·elec','volts','the mains’ first multiple',()=>{ const n=pk([100,120,200,230,240]), w=pk(WHO); return {v:Q(n),story:w+' reads the heating value of the first multiple of the mains on an analyser at '+AT()+': '+n+' volts.'}; });
S('23·elec.s_laser','23·elec','nanometres','an infrared laser',()=>{ const n=pk([800,1000,1064,1200,1600]), w=pk(WHO); return {v:Q(n),story:w+' sets up an infrared laser in a lab at '+AT()+' with a wavelength of '+n.toLocaleString('en-US')+' nanometres.'}; });
S('23·elec.s_note','23·elec','hertz','a loud note',()=>{ const n=pk([200,240,300,400,600]), w=pk(WHO); return {v:Q(n),story:w+' plays a loud low note on a recorder at '+AT()+': '+n+' hertz.'}; });
S('23·elec.s_third','23·elec','amps','a phase’s third multiple',()=>{ const n=pk([10,20,30,50,70]), w=pk(WHO); return {v:Q(n),story:w+' clamps a meter on one phase of an office supply at '+AT()+' and reads its third multiple: '+n+' amps.'}; });
