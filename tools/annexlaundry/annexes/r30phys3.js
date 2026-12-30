/* 30·phys3 How Much of a Picture Is Noise? (light and optics, rung 30). Techniques: frame-sum, watts-to-electrons, spread-mean,
   echo-fade, twinkle, two-sample. Numbers only from the page: star 400, sky 100, warmth 20 electrons, readout width 5, spread 545;
   ten pictures 4000 + 1000 + 200 + 250, one long 4000 + 1000 + 200 + 25; gain from spreads 520 and 2020 at means 1000 and 4000, 0.5 units
   an electron; 99% needs 20 dB, each extra nine 10 dB more; twinkle = spread width over average (√0.08 over 1); two-sample width
   falls by 10 over a factor 100 for jitter (slope −½) and rises as τ for drift (slope +1). Other counts, gains and margins are
   made-up cases. No link: watts-to-electrons divides by hf (3.06 × 10⁻¹⁹ J) and the detector score takes √(area × band), neither
   exact for the page's values; the fade share 1 − e^(−1/M) is not exact. */
//@nl
const W3_r30phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* frame-sum: the spread of a pixel is its counts of star, sky and warmth plus the readout spread */
nl('30·phys3.spread',{cite:'the frame-sum technique',mk:()=>({b:pick([20,50,100]),t:pick([5,10,20]),r:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a pixel collects '+nm+' electrons of starlight, '+p.b+' of sky and '+p.t+' of warmth, and the readout adds a jitter of spread width '+p.r+' electrons; give the total spread of what is counted',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?Q(n+p.b+p.t+p.r*p.r):null; },
  w:(x,p)=>W3_r30phys3(Q(x.p+p.b+p.t+p.r*p.r),[['the readout width is added, not its square',Q(x.p+p.b+p.t+p.r)],['the readout is left out',Q(x.p+p.b+p.t)],['the star alone is counted',x],['sky and warmth are left out',Q(x.p+p.r*p.r)]]),
  ln:(x,p,r)=>'spread = '+qs(x)+' + '+p.b+' + '+p.t+' + '+p.r+'² = '+r});
/* frame-sum: n pictures added pay the readout n times; one picture n times as long pays it once */
nl('30·phys3.frames',{cite:'the frame-sum technique',mk:()=>({n:pick([2,3,4,5,10]),r:pick([3,4,5]),one:pick([true,false])}),
  say:(p,x,nm)=>'one short picture of a pixel counts '+nm+' electrons of star, sky and warmth together, and each read adds a readout spread width of '+p.r+' electrons; '+(p.one?'one picture '+p.n+' times as long is taken instead':p.n+' such pictures are added')+': give the total spread',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?Q(p.n*n+(p.one?1:p.n)*p.r*p.r):null; },
  w:(x,p)=>W3_r30phys3(Q(p.n*x.p+(p.one?1:p.n)*p.r*p.r),[[p.one?'the readout is paid for each of '+p.n+' reads, though the long picture is read once':'the readout is paid once, as for one long picture',Q(p.n*x.p+(p.one?p.n:1)*p.r*p.r)],['the readout width is added, not its square',Q(p.n*x.p+(p.one?1:p.n)*p.r)],['the readout is left out',Q(p.n*x.p)],['the counts are not multiplied',Q(x.p+p.r*p.r)]]),
  ln:(x,p,r)=>p.n+' × '+qs(x)+' + '+(p.one?'':p.n+' × ')+p.r+'² = '+r});
/* spread-mean: the gain is the slope of spread against mean */
nl('30·phys3.gain',{cite:'the spread-mean technique',mk:()=>({d:pick([10,20,30,40,60,100])}),
  say:(p,x,nm)=>'pictures of an even screen at two exposures give mean readings '+p.d+' units apart above zero, and their spreads are '+nm+' apart; give the camera’s gain, in units an electron',
  f:(x,p)=>x&&x.p>0?qd(x,Q(p.d)):null,
  w:(x,p)=>W3_r30phys3(qd(x,Q(p.d)),[['the slope is turned upside down',qd(Q(p.d),x)],['the root of the slope is taken, as if the spread were a width',null],['the gap in means is taken off, not divided',qa(x,Q(-p.d))],['the slope is halved, as the difference of two pictures is',qd(x,Q(2*p.d))],['the slope is doubled',qd(qm(x,Q(2)),Q(p.d))]]),
  ln:(x,p,r)=>'K = '+qs(x)+' ÷ '+p.d+' = '+r});
/* echo-fade: a link faded out one part in M of the time needs a margin of 10 log₁₀ M decibels */
nl('30·phys3.margin',{cite:'the echo-fade technique',mk:()=>({}),
  say:(p,x,nm)=>'a link whose signal is made of many echoes may be faded out only one part in '+nm+' of the time; give the fade margin it needs, in decibels',
  f:x=>{ const n=wh(x); const k=[10,100,1000,10000,100000].indexOf(n); return k>=0?Q(10*(k+1)):null; },
  w:x=>{ const k=String(x.p).length-1; return W3_r30phys3(Q(10*k),[['20 log₁₀ is taken, as for a pressure',Q(20*k)],['the ten is left off the log',Q(k)],['one nine too many is counted',Q(10*(k+1))],['3 dB a tenfold is used, as for a doubling',Q(3*k)]]); },
  ln:(x,p,r)=>'margin = 10 log₁₀ '+qs(x)+' = '+r});
/* twinkle: the twinkle number is the spread width of the power over its average */
nl('30·phys3.twinkle',{cite:'the twinkle technique',mk:()=>({a:pick([10,20,25,50])}),
  say:(p,x,nm)=>'a minute’s record of a signal’s power averages '+p.a+' units and its spread is '+nm+' square units; give the twinkle number',
  f:(x,p)=>{ const n=wh(x), s=n?Math.round(Math.sqrt(n)):0; return n&&s*s===n?Q(s,p.a):null; },
  w:(x,p)=>{ const s=Math.round(Math.sqrt(x.p)); return W3_r30phys3(Q(s,p.a),[['the spread is used, not its root',Q(x.p,p.a)],['the width is not divided by the average',Q(s)],['the spread is divided by the average squared, then the root forgotten',Q(x.p,p.a*p.a)],['the average is divided by the width',Q(p.a,s)]]); },
  ln:(x,p,r)=>'twinkle = √'+qs(x)+' ÷ '+p.a+' = '+r});
/* two-sample: on log paper the width falls as τ^(−½) for jitter and rises as τ for drift */
nl('30·phys3.allan',{cite:'the two-sample technique',mk:()=>({k:pick([2,3,10]),dr:pick([true,false])}),
  say:(p,x,nm)=>'a clock’s two-sample width is '+nm+' (in units of 10⁻¹³) at one averaging time, and its noise is '+(p.dr?'a steady drift':'independent rate jitter')+'; give the width at an averaging time '+(p.k*p.k)+' times as long',
  f:(x,p)=>x&&x.p>0?(p.dr?qm(x,Q(p.k*p.k)):qd(x,Q(p.k))):null,
  w:(x,p)=>W3_r30phys3(p.dr?qm(x,Q(p.k*p.k)):qd(x,Q(p.k)),p.dr?[['a slope of +½ is used, as for a wandering rate',qm(x,Q(p.k))],['the width is taken as flat',x],['the slope is taken as −1',qd(x,Q(p.k*p.k))]]:[['a slope of −1 is used, not −½',qd(x,Q(p.k*p.k))],['the width is taken as flat',x],['the slope’s sign is turned',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>(p.dr?'drift, slope +1: '+qs(x)+' × '+(p.k*p.k):'jitter, slope −½: '+qs(x)+' ÷ √'+(p.k*p.k))+' = '+r});
sd('30·phys3.counts','30·phys3','counts, spreads and widths',()=>pick([pick([100,200,400,500,600]),pick([16,25,36,64,100,144]),pick([10,100,1000]),pick([30,60,120,150])]));
//@st
const EQ_r30phys3=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30phys3(v)||EQ_r30phys3(v,r)||o.some(z=>EQ_r30phys3(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['units of reading']='unit of reading';
/* spread-mean: electrons freed in a pixel to the camera's reading, by the gain the spread-mean line gives */
const W_r30phys3_gain=(p,x)=>V3_r30phys3(qm(x,p.k),[[qd(x,p.k),'the electrons are divided by the gain, not multiplied'],[qm(x,qm(p.k,p.k)),'the gain is squared, as in the spread'],[x,'each electron is taken as one unit'],[qa(x,p.k),'the gain is added']]);
T('30·phys3.reading','30·phys3','electrons','units of reading','the spread-mean technique',
  q=>{ const k=pk([Q(1,2),Q(2),Q(4),Q(1,4),Q(3,2)].filter(k=>{ const r=qm(q.v,k); return q.v.q===1&&nice(r)&&OK_r30phys3(r)&&qf(r)<=60000&&W_r30phys3_gain({k},q.v).length===3; })); return k?{k}:null; },
  p=>'those electrons are freed in one pixel of a camera whose spread-mean line has slope '+qs(p.k)+', its gain in units of reading an electron: find the reading above zero, in units of reading',
  (p,x)=>qm(x,p.k),W_r30phys3_gain);
/* echo-fade: a margin for one share of reliable time to the margin with more nines, 10 dB a nine */
const W_r30phys3_nines=(p,x)=>V3_r30phys3(qa(x,Q(10*p.n)),[[qa(x,Q(p.n)),'1 dB is added for each nine'],[qa(x,Q(20*p.n)),'20 dB a nine is used, as for a pressure'],[qa(x,Q(3*p.n)),'3 dB a nine is used, as for a doubling'],[qm(x,Q(10*p.n)),'the margin is multiplied, not added to']]);
T('30·phys3.nines','30·phys3','decibels','decibels','the echo-fade technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<5||q.v.p>200) return null; const n=pk([1,2].filter(n=>W_r30phys3_nines({n},q.v).length===3)); return n?{n}:null; },
  p=>'that is the fade margin a radio link of many echoes needs to stay up 99% of the time; every extra nine of reliable time costs 10 dB more, and the link must now stay up '+(p.n===1?'99.9%':'99.99%')+' of the time: find the margin in decibels',
  (p,x)=>qa(x,Q(10*p.n)),W_r30phys3_nines,{par:1});
//@src
S('30·phys3.s_star','30·phys3','electrons','a faint star in one picture',()=>{ const n=pk([400,800,1000,2000,4000,6000]), w=pk(WHO); return {v:Q(n),story:w+' photographs a faint star at '+AT()+': in one picture its pixels collect '+n.toLocaleString('en-US')+' electrons in all.'}; });
S('30·phys3.s_link','30·phys3','decibels','a radio link’s margin',()=>{ const w=pk(WHO); return {v:Q(20),story:w+' plans a radio link over hills at '+AT()+', its signal made only of echoes: to stay up 99% of the time it needs a fade margin of 20 decibels.'}; });
