/* 18·meas How Does a Machine Know Where It Is? (measuring instruments, rung 18). Techniques: quarter-offset, push-to-movement,
   spot-place, timed-baseline, three-message, flicker-lag, turn-count. Numbers only from the page or textbook constants: four counts
   a bar and gap; water at 1,000 kg a cubic metre, g = 9.81 (204 mm gives about 2 kPa); b = 50 mm, f = 20 mm, z = fb/x
   (x = 2 mm: 500 mm), cells 0.01 mm apart, step z²/(fb) × 0.01 (2.5 mm at 500); a stopwatch slip of 0.2 s, 0.5 m in 100 m and
   about 1 m in 2 km, relative errors add; one round's error the reply time times the rate gap over two (1 ms, 2 parts in a hundred
   thousand: 10 ns), radio 0.3 m a nanosecond; share = 2d/(c/f), c = 3 × 10⁸ m/s, wrap c/2f (20 MHz: 7.5 m, 0.3 m: 4%); turns go
   inversely as rolling radius. Bar pitches, other lenses and baselines, flicker rates and tyre radii are made-up cases.
   No new units. No link: the three-message formula itself (its scale 2k_Ak_B/(k_A + k_B) differs from 1 by parts in a hundred
   thousand: nothing a card can show); the diagonal sums of the turn-count technique (a comparison, linked through tyre). */
//@st
const B_r18meas=BigInt, PR_r18meas=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18meas={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18meas=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18meas){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18meas[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18meas[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18meas(Math.round(v.p)), d=B_r18meas(v.q); if(k>=0) n*=B_r18meas(10)**B_r18meas(k); else d*=B_r18meas(10)**B_r18meas(-k); if(n%d!==B_r18meas(0)) continue; const t=n/d; if(t>=B_r18meas(10)&&t<B_r18meas(10000)) return true; } return false; };
const V_r18meas=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18meas(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r18meas=v=>String(+(v.p/v.q).toFixed(4));
const F_r18meas=v=>v.p/v.q;
/* quarter-offset: millimetres moved to counts, four counts for each bar and gap of the strip */
T('18·meas.quad','18·meas','millimetres','counts','the quarter-offset technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18meas(q.v)>2000) return null; const s=pk([Q(1,10),Q(1,5),Q(1,4),Q(1,2),Q(1)].filter(s=>{ const r=qd(qm(q.v,Q(4)),s); return r.q===1&&r.p>=4&&r.p<=60000; })); return s?{s}:null; },
  p=>'that is how far a printer head moves along a strip of bars and gaps, each bar and gap together '+DC_r18meas(p.s)+' mm long, read by two detectors a quarter of a bar-and-gap apart; the counter steps once at every change of the two, four counts a bar and gap: find the counts',
  (p,x)=>qd(qm(x,Q(4)),p.s),
  (p,x)=>V_r18meas(qd(qm(x,Q(4)),p.s),[[qd(x,p.s),'one count is taken for each bar and gap, as one edge of one track gives'],[qd(qm(x,Q(2)),p.s),'only one track’s changes are counted'],[qd(qm(x,Q(8)),p.s),'each change is counted on both tracks']],'counts'));
/* push-to-movement: millimetres of water column to kilopascals, Δp = ρgh */
T('18·meas.column','18·meas','millimetres','kilopascals','the push-to-movement technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18meas(q.v)>2000) return null; const r=qm(q.v,Q(981,100000)); return OK_r18meas(r,'kilopascals')?{}:null; },
  ()=>'that is how much higher water stands in the open arm of a U-tube than in the arm joined to a gas line; the extra column presses ρgh, with water at 1,000 kilograms a cubic metre and g = 9.81 metres a second squared: find the gas’s push above the room’s, in kilopascals',
  (p,x)=>qm(x,Q(981,100000)),
  (p,x)=>V_r18meas(qm(x,Q(981,100000)),[[qm(x,Q(1,1000)),'g is left out'],[qm(x,Q(981,100)),'the height is used in millimetres as if in metres'],[qm(x,Q(981,10000000)),'the height is turned into metres twice']],'kilopascals'));
/* spot-place: millimetres along the cell row to the range in millimetres, z = fb/x */
T('18·meas.spot','18·meas','millimetres','millimetres','the spot-place technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18meas(q.v)>20||F_r18meas(q.v)<0.1) return null; const m=pk([[20,50],[20,40],[10,50],[25,40],[16,50],[20,60]].filter(([f,b])=>OK_r18meas(qd(Q(f*b),q.v),'millimetres'))); return m?{f:m[0],b:m[1]}:null; },
  p=>'that is how far from the lens’s axis a laser spot lands on a row of light cells '+p.f+' mm behind the lens; the beam runs parallel to the axis '+p.b+' mm to the side, and by similar triangles the range is fb over that place: find the range in millimetres',
  (p,x)=>qd(Q(p.f*p.b),x),
  (p,x)=>V_r18meas(qd(Q(p.f*p.b),x),[[qd(qm(x,Q(p.b)),Q(p.f)),'the triangles are matched the wrong way round'],[qd(qm(x,Q(p.f)),Q(p.b)),'the place is scaled by f over b'],[qm(x,Q(p.f*p.b)),'fb is multiplied by the place, not divided by it']],'millimetres'));
/* spot-place: a range in millimetres to the range step for one cell of 0.01 mm, z²/(fb) × 0.01 */
T('18·meas.coarse','18·meas','millimetres','millimetres','the spot-place technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18meas(q.v)>5000||F_r18meas(q.v)<50) return null; const m=pk([[20,50],[20,40],[10,50],[25,40],[16,50],[20,60]].filter(([f,b])=>OK_r18meas(qd(qm(qm(q.v,q.v),Q(1,100)),Q(f*b)),'millimetres'))); return m?{f:m[0],b:m[1]}:null; },
  p=>'that is the range a laser spot sensor reads, its beam '+p.b+' mm to the side of a lens with its row of light cells '+p.f+' mm behind; the cells are 0.01 mm apart, and one cell moves the range by about z²/(fb) times that: find the range step in millimetres',
  (p,x)=>qd(qm(qm(x,x),Q(1,100)),Q(p.f*p.b)),
  (p,x)=>V_r18meas(qd(qm(qm(x,x),Q(1,100)),Q(p.f*p.b)),[[qd(qm(x,Q(1,100)),Q(p.f)),'the step is taken to grow as the range, not its square'],[qd(qm(x,x),Q(p.f*p.b)),'the cell spacing is left out'],[qd(qm(qm(x,x),Q(1,100)),Q(p.f)),'the baseline is left out']],'millimetres'));
/* timed-baseline: seconds over a marked baseline to the relative error of the speed, in percent */
T('18·meas.err','18·meas','seconds','percent','the timed-baseline technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18meas(q.v)<1||F_r18meas(q.v)>600) return null; const m=pk([['100 m, measured to 0.5 m',Q(1,2)],['2 km, measured to 1 m',Q(1,20)]].filter(([s,d])=>{ const r=qa(d,qd(Q(20),q.v)); return r.q<=12&&r.p<=60000; })); return m?{s:m[0],d:m[1]}:null; },
  p=>'that is how long a car takes over a baseline of '+p.s+', timed by a hand that slips by about 0.2 s; the relative errors of distance and time add: find the speed’s relative error in percent',
  (p,x)=>qa(p.d,qd(Q(20),x)),
  (p,x)=>{ const r=qa(p.d,qd(Q(20),x)), o=[]; [[qd(Q(20),x),'the distance’s error is left out'],[p.d,'the timing slip is left out'],[qa(p.d,qd(Q(40),x)),'the slip is counted again at the stop'],[qa(p.d,qd(Q(1,5),x)),'the time’s share is not turned into percent']].forEach(([v,why])=>{ if(v&&v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
/* three-message: a reply time in milliseconds to the one-round error in nanoseconds, reply × rate gap ÷ 2 */
T('18·meas.reply','18·meas','milliseconds','nanoseconds','the three-message technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18meas(q.v)>100) return null; const g=pk([1,2,4,5].filter(g=>OK_r18meas(qm(q.v,Q(5*g)),'nanoseconds'))); return g?{g}:null; },
  p=>'that is the reply time a key tag waits before it answers a phone; the two clocks’ rates differ by '+p.g+' part'+(p.g===1?'':'s')+' in a hundred thousand, and halving the round less the reply leaves an error of the reply time times that gap, over two: find the error in nanoseconds',
  (p,x)=>qm(x,Q(5*p.g)),
  (p,x)=>V_r18meas(qm(x,Q(5*p.g)),[[qm(x,Q(10*p.g)),'the gap times the reply is not halved'],[qm(x,Q(5*p.g,2)),'it is halved twice, once more for there and back'],[qm(x,Q(p.g,2)),'the gap is read as parts in a million']],'nanoseconds'));
/* three-message: a flight-time error in nanoseconds to a range error in metres, 0.3 m a nanosecond */
T('18·meas.light','18·meas','nanoseconds','metres','the three-message technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18meas(q.v)>3000) return null; return OK_r18meas(qm(q.v,Q(3,10)),'metres')?{}:null; },
  ()=>'that is an error in a radio signal’s flight time, the time one way, read from timed exchanges; radio covers 0.3 m in a nanosecond: find the range error in metres',
  (p,x)=>qm(x,Q(3,10)),
  (p,x)=>V_r18meas(qm(x,Q(3,10)),[[qm(x,Q(3,20)),'the flight time is halved again, as if it were the round'],[qm(x,Q(3,5)),'it is doubled for there and back'],[qm(x,Q(3)),'radio is taken to cover 3 m a nanosecond']],'metres'));
/* flicker-lag: a depth in metres to the share of a cycle the flicker comes back late, d over c/2f, in percent */
T('18·meas.lag','18·meas','metres','percent','the flicker-lag technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[10,Q(15)],[20,Q(15,2)],[30,Q(5)],[50,Q(3)]].filter(([f,w])=>qlt_r18meas(q.v,w)&&(r=>r.q<=12&&r.p<=60000)(qd(qm(q.v,Q(100)),w)))); return m?{f:m[0],w:m[1]}:null; },
  p=>'that is how far a point lies from a depth camera whose lamp flickers '+p.f+' million times a second; light goes out and back at 3 × 10⁸ m/s, so the lag is a share 2d/(c/f) of a cycle, and a whole cycle is a depth of c/2f = '+DC_r18meas(p.w)+' m: find the share in percent',
  (p,x)=>qd(qm(x,Q(100)),p.w),
  (p,x)=>{ const r=qd(qm(x,Q(100)),p.w), o=[]; [[qd(qm(x,Q(50)),p.w),'the trip back is left out'],[qd(qm(x,Q(200)),p.w),'the 2 is counted twice, dividing c/2f by 2 again'],[qd(qm(p.w,Q(100)),x),'the share is turned over']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
function qlt_r18meas(a,b){ return a.p*b.q<b.p*a.q; }
/* turn-count: a firm wheel's turns to a soft wheel's over the same road, inversely as rolling radius */
T('18·meas.tyre','18·meas','turns','turns','the turn-count technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)||q.v.p>50000) return null; const m=pk([[300,297],[300,294],[300,288],[300,290],[320,316],[300,295],[250,245],[330,320],[300,296]].filter(([f,s])=>{ const r=qd(qm(q.v,Q(f)),Q(s)); return r.q===1&&r.p<=60000; })); return m?{f:m[0],s:m[1]}:null; },
  p=>'that is how many times a firm wheel turns over a stretch of road; on the same car a soft tyre rolls on a radius of '+p.s+' mm where the firm ones roll on '+p.f+' mm, and over the same road the turns go inversely as the rolling radius: find the soft wheel’s turns',
  (p,x)=>qd(qm(x,Q(p.f)),Q(p.s)),
  (p,x)=>{ const r=qd(qm(x,Q(p.f)),Q(p.s)), o=[]; [[qd(qm(x,Q(p.s)),Q(p.f)),'the ratio is turned, so the soft wheel turns less'],[x,'every wheel is taken to turn the same over the same road'],[qa(x,Q(p.f-p.s)),'the radius gap in millimetres is added to the count']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
//@src
S('18·meas.s_tube','18·meas','millimetres','a U-tube on a gas line',()=>{ const n=pk([100,150,200,204,250,300]), w=pk(WHO); return {v:Q(n),story:w+' joins a U-tube of water to a gas line at '+AT()+': the water stands '+n+' mm higher in the open arm.'}; });
S('18·meas.s_wheel','18·meas','turns','a wheel’s count',()=>{ const n=pk([990,1960,2940,4800,9900,14400]), w=pk(WHO); return {v:Q(n),story:w+' reads a car’s brake computer at '+AT()+': one firm wheel turned '+n.toLocaleString('en-US')+' times on a stretch of road.'}; });
