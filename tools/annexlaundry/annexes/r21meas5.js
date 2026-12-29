/* 21·meas5 How Far Away Are the Stars? (measuring instruments, rung 21). Techniques: planet-echo, Moon-ranging, yearly-shift,
   beacon-reading, stretch, ladder-anchor. Numbers only from the page: echo as one over d⁴; a round planet smears its echo over twice
   its radius over c (Venus 6052 km, 40 ms); range is half the light path (c taken as three hundred thousand km a second); distance
   1/p parsecs with the same share of error as p (0.0050″ ± 0.0001″: 2%; 0.0005″: 20%); rhythm = span over cycles (600.4 days over
   20); dust dimming 3.1 times the reddening (0.30 to 0.93); own motion about 300 km/s, a 5% share at 6000 km/s; shares of error add
   (5% + 7% = 12%); H₀ near 70 km/s for each million parsecs. Planet radii, lines, speeds and pulse times in links are made-up cases.
   All techniques linked. */
//@nl
const W_r21meas5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21meas5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* planet-echo: out and back, each a sphere's spread, so the echo falls as one over the fourth power of the distance */
nl('21·meas5.echo',{cite:'the planet-echo technique',mk:()=>({}),
  say:(p,x,nm)=>'a planet the same size as the Moon is '+nm+' times as far from a radar dish; the signal spreads over a sphere going out and again coming back: give how many times weaker its echo is',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=5?Q(n*n*n*n):null; },
  w:x=>{ const n=wh(x); return W_r21meas5(Q(n*n*n*n),[['only the spread on the way out is counted, one over the square',n*n],['the distance is cubed',n*n*n],['the four is taken as a multiplier, not a power',4*n],['the two spreads are added, not multiplied',2*n*n]]); },
  ln:(x,p,r)=>'echo goes as 1/d⁴: '+qs(x)+'⁴ = '+r});
/* yearly-shift: a star at d parsecs swings 1/d seconds of arc, so d = 1/p, here p in thousandths of a second of arc */
nl('21·meas5.shift',{cite:'the yearly-shift technique',mk:()=>({}),
  say:(p,x,nm)=>'a star swings '+nm+' thousandths of a second of arc to each side of its middle place over a year, measured against far stars; give its distance in parsecs',
  f:x=>qpos(x)?R_r21meas5(qd(Q(1000),x)):null,
  w:x=>W_r21meas5(qd(Q(1000),x),[['the thousandths are read as hundredths',qd(Q(100),x)],['the whole swing from side to side is taken as the shift',qd(Q(500),x)],['the shift is halved first',qd(Q(2000),x)],['the shift is taken as the distance',x]]),
  ln:(x,p,r)=>'d = 1/p = 1 ÷ '+qs(qd(x,Q(1000)))+' = '+r});
/* yearly-shift: the distance carries the same share of error as the shift */
nl('21·meas5.err',{cite:'the yearly-shift technique',mk:()=>({e:pick([1,2])}),
  say:(p,x,nm)=>'a star’s yearly shift is read as '+nm+' ten-thousandths of a second of arc, give or take '+p.e+'; the distance is one over the shift: give the share of error in the distance, in percent',
  f:(x,p)=>qpos(x)&&qlt(Q(p.e),x)?R_r21meas5(qd(Q(100*p.e),x)):null,
  w:(x,p)=>W_r21meas5(qd(Q(100*p.e),x),[['the error is taken as the share without dividing by the shift',p.e],['the share is doubled, as if one over p doubled it',qd(Q(200*p.e),x)],['the share is not turned into percent',qd(Q(p.e),x)],['the share is halved',qd(Q(50*p.e),x)]]),
  ln:(x,p,r)=>'Δd/d = Δp/p = '+p.e+' ÷ '+qs(x)+' = '+r+'%'});
/* beacon-reading: the dimming in yellow is 3.1 times the reddening, both in hundredths of a magnitude */
nl('21·meas5.dust',{cite:'the beacon-reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a pulsing beacon shows a colour '+nm+' hundredths of a magnitude redder than a dust-free star of its rhythm; dust dims yellow light 3.1 times that reddening: give the dimming in yellow, in hundredths of a magnitude',
  f:x=>{ const n=wh(x); return n&&n%10===0?R_r21meas5(qm(x,Q(31,10))):null; },
  w:x=>W_r21meas5(qm(x,Q(31,10)),[['the reddening is taken as the dimming',x],['the reddening is added on top of the dimming',qm(x,Q(41,10))],['the hundredths are read as thousandths of the dimming',qm(x,Q(31,100))],['3 is used for 3.1 and the tenth dropped',qm(x,Q(3))]]),
  ln:(x,p,r)=>'dimming = 3.1 × '+qs(x)+' = '+r});
/* ladder-anchor: the own motion of about 300 km/s as a share of the speed away */
nl('21·meas5.own',{cite:'the ladder-anchor technique',mk:()=>({}),
  say:(p,x,nm)=>'a galaxy moves away at '+nm+' km/s by its stretch, and its own motion is about 300 km/s; give the own motion as a share of the speed, in percent',
  f:x=>qpos(x)&&qlt(Q(300),x)?R_r21meas5(qd(Q(30000),x)):null,
  w:x=>W_r21meas5(qd(Q(30000),x),[['the share is not turned into percent',qd(Q(300),x)],['the speed is set over the own motion',qd(qm(x,Q(100)),Q(300))],['the own motion is halved, as if it went both ways',qd(Q(15000),x)],['the own motion is taken off first',qd(Q(30000),qa(x,Q(-300)))]]),
  ln:(x,p,r)=>'300 ÷ '+qs(x)+' × 100 = '+r+'%'});
/* ladder-anchor: shares of error add */
nl('21·meas5.add',{cite:'the ladder-anchor technique',mk:()=>({d:pick([5,7,10])}),
  say:(p,x,nm)=>'a galaxy’s speed away is uncertain by '+nm+'% from its own motion and its distance by '+p.d+'% from the ladder below; H₀ is speed over distance: give its share of error in percent',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?R_r21meas5(qa(x,Q(p.d))):null,
  w:(x,p)=>W_r21meas5(qa(x,Q(p.d)),[['only the speed’s share is kept',x],['only the distance’s share is kept',p.d],['the shares are multiplied',qm(x,Q(p.d))],['the distance’s share is taken off, as H₀ divides by it',qa(x,Q(-p.d))]]),
  ln:(x,p,r)=>'ΔH₀/H₀ = Δv/v + Δd/d = '+qs(x)+' + '+p.d+' = '+r+'%'});
sd('21·meas5.counts','21·meas5','distance ratios, shifts and speeds',()=>pick([pick([2,3,4,5]),pick([2,4,5,8,10,20,25,40,50]),pick([10,20,30,40,50]),pick([600,1000,1200,1500,3000,6000])]));
//@st
const B_r21meas5=BigInt, PR_r21meas5=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21meas5={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r21meas5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)||v.q>12) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21meas5){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21meas5[b]){ P={e,b}; break; } }
  if(!P) return v.p<=60000; const [lo,hi]=BS_r21meas5[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21meas5(Math.round(v.p)), d=B_r21meas5(v.q); if(k>=0) n*=B_r21meas5(10)**B_r21meas5(k); else d*=B_r21meas5(10)**B_r21meas5(-k); if(n%d!==B_r21meas5(0)) continue; const t=n/d; if(t>=B_r21meas5(10)&&t<B_r21meas5(10000)) return true; } return false; };
const V_r21meas5=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas5(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r21meas5=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r21meas5(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?Object.assign({},pk(ok)):null; };
const sub_r21meas5=(a,b)=>qa(a,qn(b)), gt_r21meas5=(a,b)=>a.p*b.q>b.p*a.q;
SING['millions of parsecs']='million parsecs';
/* planet-echo: a planet's radius to how long its echo is smeared, 2R over c */
T('21·meas5.smear','21·meas5','kilometres','milliseconds','the planet-echo technique',
  q=>PK_r21meas5([{}],(p,x)=>qd(x,Q(150)),(p,x)=>V_r21meas5(qd(x,Q(150)),[[qd(x,Q(300)),'only one trip across the radius is counted'],[qd(x,Q(75)),'the whole width is counted out and back'],[qm(x,Q(150)),'the radius is multiplied by the speed, not divided'],[qd(x,Q(15)),'a power of ten is slipped in turning seconds into milliseconds']],'milliseconds'),'milliseconds',q),
  p=>'that is the radius of a round planet whose radar echo is smeared in time, the nearest point answering first and the edges later; the extra trip to an edge is about the radius out and back, and radio covers three hundred thousand kilometres a second: find how long the echo is smeared, in milliseconds',
  (p,x)=>qd(x,Q(150)),
  (p,x)=>V_r21meas5(qd(x,Q(150)),[[qd(x,Q(300)),'only one trip across the radius is counted'],[qd(x,Q(75)),'the whole width is counted out and back'],[qm(x,Q(150)),'the radius is multiplied by the speed, not divided'],[qd(x,Q(15)),'a power of ten is slipped in turning seconds into milliseconds']],'milliseconds'));
/* Moon-ranging: a round-trip time to a range, half the light path */
T('21·meas5.range','21·meas5','microseconds','metres','the Moon-ranging technique',
  q=>PK_r21meas5([{}],(p,x)=>qm(x,Q(150)),(p,x)=>V_r21meas5(qm(x,Q(150)),[[qm(x,Q(300)),'the whole path out and back is taken as the range'],[qd(x,Q(150)),'the time is divided by the half speed'],[qm(x,Q(75)),'the path is halved twice, once for each leg'],[qm(x,Q(1500)),'a nought too many in light’s metres a microsecond']],'metres'),'metres',q),
  p=>'that is the round-trip time of a laser pulse to a panel of glass corners and back; light covers 300 metres a microsecond, and the range is half the path: find the range in metres',
  (p,x)=>qm(x,Q(150)),
  (p,x)=>V_r21meas5(qm(x,Q(150)),[[qm(x,Q(300)),'the whole path out and back is taken as the range'],[qd(x,Q(150)),'the time is divided by the half speed'],[qm(x,Q(75)),'the path is halved twice, once for each leg'],[qm(x,Q(1500)),'a nought too many in light’s metres a microsecond']],'metres'));
/* beacon-reading: the span from a first timed peak to the peak n cycles later, to the rhythm */
const PW_r21meas5=(p,x)=>V_r21meas5(qd(x,Q(p.n)),[[qd(x,Q(p.n+1)),'the peaks are counted, not the cycles between them'],[x,'the whole span is taken as one cycle'],[qm(x,Q(p.n)),'the span is multiplied by the cycles'],[qd(x,Q(2*p.n)),'the span is halved first, as if each cycle had two peaks'],[qd(x,Q(p.n-1)),'one cycle too few is counted']],'days');
T('21·meas5.period','21·meas5','days','days','the beacon-reading technique',
  q=>PK_r21meas5([{n:10},{n:20},{n:25},{n:50}],(p,x)=>qd(x,Q(p.n)),PW_r21meas5,'days',q),
  p=>'that is the time from a first timed peak of a pulsing beacon to its peak '+p.n+' cycles later, each peak read to about half a day; timing many cycles shares the slip among them, and the rhythm is the span over the cycles: find the rhythm in days',
  (p,x)=>qd(x,Q(p.n)), PW_r21meas5);
/* stretch: a line's shift to a speed away, c times the shift over the made wavelength */
const SW_r21meas5=(p,x)=>V_r21meas5(qd(qm(x,Q(300000)),Q(p.l)),[[qd(qm(x,Q(150000)),Q(p.l)),'the speed is halved as if the light went out and back'],[qd(qm(x,Q(300000)),Q(p.l/2)),'the shift is set over half the wavelength'],[qd(qm(x,Q(300)),Q(p.l)),'the speed of light is taken as 300 km/s'],[qd(qm(x,Q(3000000)),Q(p.l)),'a nought too many in the speed of light']],'kilometres a second');
T('21·meas5.speed','21·meas5','nanometres','kilometres a second','the stretch technique',
  q=>PK_r21meas5([{l:500},{l:600},{l:750}],(p,x)=>qd(qm(x,Q(300000)),Q(p.l)),SW_r21meas5,'kilometres a second',q),
  p=>'that is how far a galaxy’s line, made at '+p.l+' nm in a lab, is shifted to longer waves; the stretch z is the shift over the made wavelength, and for small z the speed away is c times z, with c three hundred thousand km/s: find the speed in kilometres a second',
  (p,x)=>qd(qm(x,Q(300000)),Q(p.l)), SW_r21meas5);
/* ladder-anchor: a speed away to a distance, cz over H₀ */
T('21·meas5.dist','21·meas5','kilometres a second','millions of parsecs','the ladder-anchor technique',
  q=>PK_r21meas5([{}],(p,x)=>qd(x,Q(70)),(p,x)=>V_r21meas5(qd(x,Q(70)),[[qm(x,Q(70)),'the speed is multiplied by H₀'],[qd(Q(70),x),'H₀ is divided by the speed'],[qd(x,Q(7)),'H₀ is read as 7'],[qd(x,Q(140)),'the speed is halved, as if the light went out and back'],[qd(x,Q(35)),'H₀ is halved']],'millions of parsecs'),'millions of parsecs',q),
  p=>'that is how fast a far galaxy moves away, read from its stretch; with the growth rate H₀ taken as 70 km/s for each million parsecs, the distance is the speed over H₀: find the distance in millions of parsecs',
  (p,x)=>qd(x,Q(70)),
  (p,x)=>V_r21meas5(qd(x,Q(70)),[[qm(x,Q(70)),'the speed is multiplied by H₀'],[qd(Q(70),x),'H₀ is divided by the speed'],[qd(x,Q(7)),'H₀ is read as 7'],[qd(x,Q(140)),'the speed is halved, as if the light went out and back'],[qd(x,Q(35)),'H₀ is halved']],'millions of parsecs'));
//@src
S('21·meas5.s_planet','21·meas5','kilometres','a planet’s radius',()=>{ const n=pk([1500,3000,4500,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads off a chart at '+AT()+' that a rocky planet’s radius is '+n.toLocaleString('en-US')+' kilometres.'}; });
S('21·meas5.s_peaks','21·meas5','days','a pulsing star timed',()=>{ const n=pk([100,200,300,500,600,1000]), w=pk(WHO); return {v:Q(n),story:w+' times a pulsing star’s peaks at '+AT()+': from the first timed peak to a later one is '+n.toLocaleString('en-US')+' days.'}; });
S('21·meas5.s_line','21·meas5','nanometres','a galaxy’s shifted line',()=>{ const n=pk([Q(1,2),Q(1),Q(3,2),Q(2)]), w=pk(WHO); return {v:n,story:w+' reads a galaxy’s spectrum at '+AT()+': a line has moved '+(n.p/n.q)+' nm to longer waves.'}; });
S('21·meas5.s_galaxy','21·meas5','kilometres a second','a galaxy moving away',()=>{ const n=pk([350,420,560,700,840]), w=pk(WHO); return {v:Q(n),story:w+' reads a galaxy’s stretch at '+AT()+': it moves away at '+n+' kilometres a second.'}; });
