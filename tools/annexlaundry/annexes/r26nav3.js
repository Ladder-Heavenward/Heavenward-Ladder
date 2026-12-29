/* 26·nav3 How Does a Shift in Pitch Reveal Motion? (navigation, rung 26). Techniques: passing-pitch, slanted-beam, swept-tone,
   delay-and-shift.
   Numbers from the page: the largest shift v/λ (7300/0.75); beams at 60° below level, ahead less behind = 4V_x cos γ/λ, so V_x = Δf λ/2;
   speed over the ground √(V_x² + V_y²); R = c f/(2S) with S = 300 MHz in 50 µs; a closing speed shifts the beat by 2v/λ (5133 Hz at
   10 m/s); reflectors parted down to c over twice the sweep's width; a point z farther back answers 2z/c later (600 km, 4.0 ms);
   c = 300 km a millisecond. Wavelengths, sweeps and speeds other than these are cases.
   No link: the distance off the track from the slope, v²/(λ × slope), and the drift angle arctan(V_y/V_x) are not exact; the climb's
   sum carries sin 60°; Venus's edge speed carries π; the mirror points need a root. */
//@st
const SI_r26nav3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26nav3=v=>!!v&&v.p>0&&v.q>=1&&SI_r26nav3(v);
const V_r26nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26nav3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26nav3=v=>v.p/v.q;
/* passing-pitch: far ahead the shift of a passing source tends to its speed over the wavelength, v/λ */
const WT_r26nav3=(x,l)=>V_r26nav3(qd(x,l),[[qd(qm(Q(2),x),l),'the path is counted out and back, as for an echo'],[qm(x,l),'the speed is multiplied by the wavelength'],[qd(x,qm(Q(2),l)),'the shift is taken as half the speed over the wavelength']]);
T('26·nav3.top','26·nav3','metres a second','hertz','the passing-pitch technique',
  q=>{ const v=F_r26nav3(q.v); if(v<1||v>9000) return null; const l=pk([Q(1,2),Q(3,4),Q(3,2),Q(2),Q(3)].filter(l=>OK_r26nav3(qd(q.v,l))&&WT_r26nav3(q.v,l).length===3)); return l?{l}:null; },
  p=>'that is the speed of a source passing a listener in a straight line, sending a steady tone of wavelength '+qs(p.l).replace(/^(\d+)\/(\d+)$/,(m,a,b)=>String(a/b))+' m; the shift is minus the rate of the distance over the wavelength, and far ahead the distance shrinks at nearly the whole speed: find that largest shift, in hertz',
  (p,x)=>qd(x,p.l),
  (p,x)=>WT_r26nav3(x,p.l));
/* slanted-beam: ahead less behind is 4V cos γ/λ, at γ = 60° that is 2V/λ, so V = Δf λ/2 */
const WA_r26nav3=(x,c)=>V_r26nav3(qd(qm(x,Q(c)),Q(200)),[[qd(qm(x,Q(c)),Q(400)),'cos 60° is left out'],[qd(qm(x,Q(c)),Q(100)),'the echo is taken one way, not out and back'],[qd(qm(x,Q(c)),Q(800)),'the difference is taken as four times one beam’s shift and cos 60° is left out']]);
T('26·nav3.along','26·nav3','hertz','metres a second','the slanted-beam technique',
  q=>{ const v=F_r26nav3(q.v); if(v<100||v>200000) return null; const c=pk([2,3,4,5].filter(c=>OK_r26nav3(qd(qm(q.v,Q(c)),Q(200)))&&WA_r26nav3(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the shift of the beam ahead less the shift of the beam behind, both slanted 60° below level from an aircraft whose radar has a wavelength of '+p.c+' cm; each echo is shifted by twice the speed along its beam over the wavelength, so the difference is 4V cos 60°/λ: find the speed along the craft, in metres a second',
  (p,x)=>qd(qm(x,Q(p.c)),Q(200)),
  (p,x)=>WA_r26nav3(x,p.c));
/* slanted-beam: the speed over the ground is the length of along and across together, √(V_x² + V_y²), on right triangles with whole sides */
const TRI_r26nav3=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
const WG_r26nav3=(x,c)=>V_r26nav3(Q(c.g),[[qa(x,Q(c.a)),'the two speeds are added as numbers'],[Q(c.a),'the speed along the craft alone is taken'],[Q(c.a-c.y>0?c.a-c.y:c.y-c.a),'the smaller is taken from the larger']]);
T('26·nav3.ground','26·nav3','metres a second','metres a second','the slanted-beam technique',
  (q,c)=>{ if(q.v.q!==1) return null; const y=q.v.p; if(y<3||y>300) return null; const o=[]; TRI_r26nav3.forEach(([a,b,h])=>{ [[a,b],[b,a]].forEach(([s,t])=>{ if(y%s===0){ const k=y/s; if(t*k<=600) o.push({y,a:t*k,g:h*k}); } }); }); const k=pk(o.filter(c=>OK_r26nav3(Q(c.g))&&WG_r26nav3(q.v,c).length===3)); return k?{c:k}:null; },
  p=>'that is the speed across an aircraft found from its side beams, right less left, and the beams ahead and behind give '+p.c.a+' metres a second along it: find its speed over the ground, the length of the two together, in metres a second',
  (p,x)=>Q(p.c.g),
  (p,x)=>WG_r26nav3(x,p.c));
/* swept-tone: a delay 2R/c becomes a beat Sτ, so R = c f/(2S); with f in MHz and S in MHz a microsecond, R = 150 f/S metres */
const SW_r26nav3=[[300,50],[150,50],[200,100],[300,100],[600,100],[400,50]];
const WR_r26nav3=(x,s)=>{ const S=Q(s[0],s[1]); return V_r26nav3(qd(qm(x,Q(150)),S),[[qd(qm(x,Q(300)),S),'the 2 for out and back is left out'],[qd(qm(x,Q(75)),S),'the 2 is taken twice'],[qm(qm(x,Q(150)),S),'the beat is multiplied by the sweep rate, not divided']]); };
T('26·nav3.range','26·nav3','megahertz','metres','the swept-tone technique',
  q=>{ const v=F_r26nav3(q.v); if(v<0.01||v>100) return null; const s=pk(SW_r26nav3.filter(s=>OK_r26nav3(qd(qm(q.v,Q(150)),Q(s[0],s[1])))&&WR_r26nav3(q.v,s).length===3)); return s?{s}:null; },
  p=>'that is the beat between a car radar’s sent tone and its echo, the tone sweeping up '+p.s[0]+' MHz in '+p.s[1]+' µs; the echo comes back after 2R/c, light going 300 metres a microsecond, while the tone moves on at the sweep rate: find the range R, in metres',
  (p,x)=>qd(qm(x,Q(150)),Q(p.s[0],p.s[1])),
  (p,x)=>WR_r26nav3(x,p.s));
/* swept-tone: half the gap between the up and down beats is the shift 2v/λ, so v = fλ/2 */
const WC_r26nav3=(x,l)=>V_r26nav3(qd(qm(x,Q(l)),Q(2000)),[[qd(qm(x,Q(l)),Q(1000)),'the shift is taken one way, not out and back'],[qd(qm(x,Q(l)),Q(4000)),'the half gap is halved again'],[qd(qm(x,Q(2)),Q(l,1000)),'the shift is divided by the wavelength, not multiplied']]);
T('26·nav3.close','26·nav3','hertz','metres a second','the swept-tone technique',
  q=>{ const v=F_r26nav3(q.v); if(v<10||v>100000) return null; const l=pk([4,5,10,12].filter(l=>OK_r26nav3(qd(qm(q.v,Q(l)),Q(2000)))&&WC_r26nav3(q.v,l).length===3)); return l?{l}:null; },
  p=>'that is half the gap between a swept radar’s beat on the rising sweep and on the falling one, the radar’s wavelength '+p.l+' mm; the closing speed shifts the echo by 2v/λ: find the closing speed, in metres a second',
  (p,x)=>qd(qm(x,Q(p.l)),Q(2000)),
  (p,x)=>WC_r26nav3(x,p.l));
/* swept-tone: reflectors are parted down to c over twice the sweep's width; c/2 is 150 metres a megahertz */
const WP_r26nav3=x=>V_r26nav3(qd(Q(150),x),[[qd(Q(300),x),'the 2 is left out'],[qd(Q(75),x),'the width is doubled twice'],[qd(x,Q(150)),'the share is turned over']]);
T('26·nav3.part','26·nav3','megahertz','metres','the swept-tone technique',
  (q,c)=>{ const v=F_r26nav3(q.v); return v>=1&&v<=3000&&OK_r26nav3(qd(Q(150),q.v))&&WP_r26nav3(q.v).length===3?{}:null; },
  ()=>'that is the width a radar’s tone is swept over; two reflectors are parted only when their beats differ by about 1 over the sweep’s time, which is a gap in range of c over twice the width, light going 300 metres a microsecond: find the smallest gap in range it parts, in metres',
  (p,x)=>qd(Q(150),x),
  (p,x)=>WP_r26nav3(x));
/* delay-and-shift: a point z farther back answers 2z/c later; with c = 300,000 km a second that is z/150 milliseconds */
const WD_r26nav3=x=>V_r26nav3(qd(x,Q(150)),[[qd(x,Q(300)),'the path is taken one way, not out and back'],[qd(x,Q(75)),'the path is counted out and back twice'],[qd(x,Q(150000)),'the delay in seconds is written as milliseconds']]);
T('26·nav3.delay','26·nav3','kilometres','milliseconds','the delay-and-shift technique',
  q=>{ const v=F_r26nav3(q.v); return v>=15&&v<=150000&&OK_r26nav3(qd(q.v,Q(150)))&&WD_r26nav3(q.v).length===3?{}:null; },
  ()=>'that is how much farther back a point on a turning ball lies than the nearest point, seen along the radar’s sight line; its echo comes 2z/c later, light going 300 km a millisecond: find how much later, in milliseconds',
  (p,x)=>qd(x,Q(150)),
  (p,x)=>WD_r26nav3(x));
//@src
S('26·nav3.s_beat','26·nav3','megahertz','a car radar’s beat',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' reads the beat of a car radar against its echo on a test track at '+AT()+': '+n+' megahertz.'}; });
S('26·nav3.s_far','26·nav3','kilometres','a radar map of a turning ball',()=>{ const n=pk([150,300,450,600,750,900]), w=pk(WHO); return {v:Q(n),story:w+' sorts radar echoes from a turning moon at '+AT()+' and picks a point lying '+n+' km farther back than the nearest point.'}; });
