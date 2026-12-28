/* 18·nav6 How Do Differences in Arrival Time Fix a Place? (navigation, rung 18). Techniques: lag, (second pair) fix, echo, shift.
   Numbers only from the page: radio about 0.3 km a millionth of a second (140 millionths: 42 km); stations 168 km apart, a lag of
   42 km giving x = 78.75 − r/4 after subtracting squared distances; sound about 1.5 km a second in sea water, an echo 1.33 s late
   past a buoy 8 km off (sum 10 km, b = 3 by 18e2); shift = −(sum rate)/wavelength, a 1500-wave tone 1 m long in sea water.
   Other lags, gaps, delays and tones are made-up cases.
   No new units. All techniques linked. */
//@nl
const W3_r18nav6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18nav6=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* fix: subtracting squared distances turns a lag into a straight line x = (g² − d²)/(2g) − (d/g)·r; the part without r */
nl('18·nav6.line',{cite:'the lag technique',mk:()=>({g:pick([48,60,80,100,120,168])}),
  say:(p,x,nm)=>'two stations stand at M (0, 0) and X ('+p.g+', 0) on a grid in km, and a receiver at distance r from M is '+nm+' km farther from X; write its distance to X squared as (r + '+nm+')², take off x² + y² = r² and solve for x: give the part of x that does not hold r',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1||!qlt(x,Q(p.g))) return null; const r=qd(qsub(Q(p.g*p.g),qm(x,x)),Q(2*p.g)); return OKN_r18nav6(r)?r:null; },
  w:(x,p)=>W3_r18nav6(qd(qsub(Q(p.g*p.g),qm(x,x)),Q(2*p.g)),[['the lag’s square is added, not taken away',qd(qa(Q(p.g*p.g),qm(x,x)),Q(2*p.g))],['the 2 from the cross term is forgotten',qd(qsub(Q(p.g*p.g),qm(x,x)),Q(p.g))],['the lag is left out, as if the pulses came together',Q(p.g,2)]]),
  ln:(x,p,r)=>'('+p.g+'² − '+qs(x)+'²) ÷ (2 · '+p.g+') = '+r});
sd('18·nav6.lags','18·nav6','lags as distances, in km',()=>pick([12,24,30,36,42,6,20]));
//@st
const B_r18nav6=BigInt, PR_r18nav6=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18nav6={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18nav6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18nav6){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18nav6[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18nav6[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18nav6(Math.round(v.p)), d=B_r18nav6(v.q); if(k>=0) n*=B_r18nav6(10)**B_r18nav6(k); else d*=B_r18nav6(10)**B_r18nav6(-k); if(n%d!==B_r18nav6(0)) continue; const t=n/d; if(t>=B_r18nav6(10)&&t<B_r18nav6(10000)) return true; } return false; };
const V_r18nav6=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18nav6(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18nav6=v=>v.p/v.q;
const qsub_r18nav6=(a,b)=>qa(a,qm(b,Q(-1)));
/* lag: a lag in millionths of a second to a difference of distances, at 0.3 km each millionth */
T('18·nav6.lag','18·nav6','microseconds','kilometres','the lag technique',
  q=>{ if(!(q.v.p>0)||F_r18nav6(q.v)>3000) return null; return OK_r18nav6(qd(qm(q.v,Q(3)),Q(10)),'kilometres')?{}:null; },
  ()=>'that is how much later one station’s radio pulse arrives than another’s, the two sent together; radio travels about 0.3 km in each millionth of a second, and the lag times that speed is how much farther the receiver is from the later station: find that difference in kilometres',
  (p,x)=>qd(qm(x,Q(3)),Q(10)),
  (p,x)=>V_r18nav6(qd(qm(x,Q(3)),Q(10)),[[qm(x,Q(3)),'0.3 is read as 3'],[qd(qm(x,Q(10)),Q(3)),'the lag is divided by the speed'],[qd(qm(x,Q(3)),Q(20)),'the lag is halved, as for an echo out and back']],'kilometres'));
/* echo: an echo's delay after the direct signal to the sum of its two path lengths, delay × speed + the gap */
T('18·nav6.echo','18·nav6','seconds','kilometres','the echo technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav6(q.v)>40) return null; const g=pk([2,4,6,8,10].filter(g=>OK_r18nav6(qa(qd(qm(q.v,Q(3)),Q(2)),Q(g)),'kilometres'))); return g?{g}:null; },
  p=>'that is how long after a sound pulse arrives straight from a boat at a listening buoy '+p.g+' km away the buoy hears its echo off a school of fish; sound travels about 1.5 km a second in sea water: find the sum of the echo’s two paths, boat to fish and fish to buoy, in kilometres',
  (p,x)=>qa(qd(qm(x,Q(3)),Q(2)),Q(p.g)),
  (p,x)=>V_r18nav6(qa(qd(qm(x,Q(3)),Q(2)),Q(p.g)),[[qd(qm(x,Q(3)),Q(2)),'the delay times the speed is taken as the whole sum'],[qa(qm(x,Q(3)),Q(p.g)),'the extra path is doubled, as if out and back'],[qa(qd(qm(x,Q(2)),Q(3)),Q(p.g)),'the delay is divided by the speed']],'kilometres'));
/* echo: the sum of the two paths and the sender-listener gap to the ellipse's half-width b = √(α² − c²) */
T('18·nav6.ellipse','18·nav6','kilometres','kilometres','the echo technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav6(q.v)>200) return null; const P=q.v.p, D=q.v.q;
    const g=pk([2,4,6,8,10,12,16,18,24,30].filter(g=>{ const s=P*P-g*g*D*D; if(s<=0) return false; const t=Math.round(Math.sqrt(s)); return t*t===s&&OK_r18nav6(Q(t,2*D),'kilometres'); })); return g?{g,b:Q(Math.round(Math.sqrt(P*P-g*g*D*D)),2*D)}:null; },
  p=>'that is the sum of an echo’s two path lengths, from sender to the echoing thing and on to a listener '+p.g+' km from the sender; the thing lies on the ellipse with sender and listener as foci, the sum being 2α and the gap 2c: find its half-width b, the root of α² − c², in kilometres',
  (p,x)=>p.b,
  (p,x)=>V_r18nav6(p.b,[[qd(qsub_r18nav6(x,Q(p.g)),Q(2)),'half the gap is taken off half the sum, without squares'],[qd(x,Q(2)),'α, half the sum, is given'],[Q(p.g,2),'c, half the gap, is given'],[qsub_r18nav6(x,Q(p.g)),'the gap is taken off the sum']],'kilometres'));
/* shift: how fast the sum of the paths shrinks to the extra waves a second heard, the rate over the wavelength */
T('18·nav6.shift','18·nav6','metres a second','hertz','the shift technique',
  q=>{ if(!(q.v.p>0)||F_r18nav6(q.v)>500) return null; const m=pk([[1500,Q(1)],[3000,Q(1,2)],[1000,Q(3,2)],[500,Q(3)]].filter(([f,l])=>OK_r18nav6(qd(q.v,l),'hertz'))); return m?{f:m[0],l:m[1]}:null; },
  p=>'that is how fast the sum of an echo’s two paths, sender to a moving thing and on to a listener, shrinks; the sender keeps up a tone of '+p.f.toLocaleString('en-US')+' waves a second in sea water, where sound goes 1,500 metres a second, so each wave is '+qs(p.l)+' m long; each wavelength the sum shrinks puts one more wave in the listener’s ear: find how many more waves a second it hears than were sent, in hertz',
  (p,x)=>qd(x,p.l),
  (p,x)=>V_r18nav6(qd(x,p.l),[[qm(x,p.l),'the rate is multiplied by the wavelength'],[qd(qm(x,Q(2)),p.l),'sender and listener are taken as standing together, doubling the shift'],[qd(x,Q(1500)),'the rate is divided by the speed of sound, not the wavelength']],'hertz'));
//@src
S('18·nav6.s_lag','18·nav6','microseconds','a lag between radio pulses',()=>{ const n=pk([40,100,140,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+'’s receiver at '+AT()+' hears one shore station’s pulse '+n+' millionths of a second after another’s.'}; });
S('18·nav6.s_echo','18·nav6','seconds','an echo off a school of fish',()=>{ const n=pk([2,4,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' listens at a buoy off '+AT()+' and hears a fish echo '+n+' seconds after the straight pulse.'}; });
