/* 21·mech3 How Much Tape Is on a Reel, and How Fast Must It Spin? (mechanical engineering, rung 21). Techniques: wound-length, spin,
   wavelength, gap, bias, drum. Numbers from the page: tape 0.05 mm thick, n = (R − r)/t turns, the sum of k − ½ over n turns is n²/2;
   ω = v/r (1.2 m/s at 25 mm: 48 rad/s); at steady spin the track speed goes as the radius (52 times at the rim, 58 mm); λ = v/f
   (4.76 cm/s at 10 000 cycles: 4.76 micrometres); the head reads nothing when the wave equals the gap (1.5 micrometres); two heads on a
   drum turning 25 times a second, one track per half turn, the tape moving on 2.34 cm/s ÷ 50 between tracks. Tape speeds, radii, gaps
   and thicknesses other than the page's are cases (the page's 4.76 cm/s has a denominator of 25, too fine for a dealt amount).
   No link: the wound length itself, π(R² − r²)/t, and the drum's writing speed (π, a third side with cos 6°) are never exact; the gap's
   scale sin u/u is exact only at its null, which the gap link uses; the bias technique has nothing to compute beyond the wavelength. */
//@nl
const W_r21mech3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* wound-length: the sum of k − ½ over n turns is n²/2 */
nl('21·mech3.halves',{cite:'the wound-length technique',mk:()=>({}),
  say:(p,x,nm)=>'a reel holds '+nm+' turns of tape, and turn k sits at the hub’s radius plus k − ½ thicknesses; give the sum of k − ½ over all the turns, by the doubled sum',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=44?Q(n*n,2):null; },
  w:x=>{ const n=x.p; return W_r21mech3(Q(n*n,2),[['the halves are forgotten, so k is summed',Q(n*(n+1),2)],['the doubled sum is not halved',n*n],['the turns are counted from 0',Q(n*(n-1),2)]]); },
  ln:(x,p,r)=>'sum of (k − ½) for k = 1 to '+qs(x)+' = '+qs(x)+'² ÷ 2 = '+r});
/* spin: at steady spin the track speed, and a drive's rating, go as the radius */
nl('21·mech3.rim',{cite:'the spin technique',mk:()=>({r:pick([20,30,40,45,50])}),
  say:(p,x,nm)=>'a disc drive spinning steadily is rated '+nm+' times at its rim, 60 mm out; give its rating at a track '+p.r+' mm out',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.r,60)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r21mech3(qm(x,Q(p.r,60)),[['the rating is taken to hold at every track',x],['the rating is taken to go as one over the radius, the steady-track-speed rule',qm(x,Q(60,p.r))],['the rating is taken to go as the square of the radius',qm(x,qm(Q(p.r,60),Q(p.r,60)))]]),
  ln:(x,p,r)=>'at steady spin, v ∝ r: '+qs(x)+' × '+p.r+'/60 = '+r});
sd('21·mech3.counts','21·mech3','turns and drive ratings',()=>pick([pick([4,6,8,10,12,20,24,30,40]),pick([12,24,48,52,36])]));
//@st
const PR_r21mech3=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21mech3={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9],hertz:[0,9]};
const OK_r21mech3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21mech3){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21mech3[b]) continue; const [lo,hi]=BS_r21mech3[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21mech3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21mech3=a=>a.p/a.q;
/* wound-length: millimetres of tape wound from hub to rim to turns, (R − r)/t */
T('21·mech3.turns','21·mech3','millimetres','turns','the wound-length technique',
  q=>{ const t=pk([[Q(1,20),'0.05'],[Q(1,10),'0.1'],[Q(1,40),'0.025']].filter(([t])=>{ const r=qd(q.v,t); return r.q===1&&r.p>=10&&r.p<=5000; })); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is how deep tape is wound on a reel, from the hub out to the rim of the roll; each turn adds the tape’s thickness, '+p.ts+' mm: find the number of turns',
  (p,x)=>qd(x,p.t),
  (p,x)=>{ const r=qd(x,p.t), o=[]; for(const [v,why] of [[qm(x,p.t),'the depth is multiplied by the thickness'],[qd(x,qm(Q(2),p.t)),'each turn is taken to add the thickness twice, once on each side of the hub'],[qd(x,qm(Q(10),p.t)),'the thickness is read in centimetres against a depth in millimetres'],[qd(qm(x,Q(10)),p.t),'the depth is read in centimetres against a thickness in millimetres']]){ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o.slice(0,3); });
/* spin: metres a second of track speed to radians a second of spin at radius r mm, ω = v/r */
T('21·mech3.spin','21·mech3','metres a second','radians a second','the spin technique',
  q=>{ const r=pk([20,25,30,40,50,60].filter(r=>{ const w=qd(qm(q.v,Q(1000)),Q(r)); return F_r21mech3(w)>=1&&w.q<=12&&w.p<=60000; })); return r?{r}:null; },
  p=>'that is the speed at which a disc’s track passes the reader, '+p.r+' mm from the disc’s centre; a point at radius r on a disc turning ω radians a second moves at rω: find the spin in radians a second',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.r)),
  (p,x)=>{ const r=qd(qm(x,Q(1000)),Q(p.r)), o=[]; for(const [v,why] of [[qd(x,Q(p.r)),'the radius is left in millimetres'],[qd(qm(x,Q(p.r)),Q(1000)),'the speed is multiplied by the radius'],[qd(qm(x,Q(500)),Q(p.r)),'the diameter is used, not the radius'],[qd(qm(x,Q(100)),Q(p.r)),'the millimetres are changed to metres by a hundred, not a thousand']]){ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o.slice(0,3); });
/* wavelength: centimetres a second of tape speed to micrometres of recorded wave, λ = v/f */
T('21·mech3.wave','21·mech3','centimetres a second','micrometres','the wavelength technique',
  q=>{ const f=pk([1000,2000,4000,5000,10000].filter(f=>OK_r21mech3(qd(qm(q.v,Q(10000)),Q(f)),'micrometres'))); return f?{f}:null; },
  p=>'that is the speed at which tape is pulled past a recording head, and the tone recorded is '+p.f.toLocaleString('en-US')+' cycles a second; each cycle takes the tape speed over the frequency, and a centimetre is ten thousand micrometres: find the recorded wavelength in micrometres',
  (p,x)=>qd(qm(x,Q(10000)),Q(p.f)),
  (p,x)=>V_r21mech3(qd(qm(x,Q(10000)),Q(p.f)),'micrometres',[[qd(qm(x,Q(1000)),Q(p.f)),'a centimetre is taken as a thousand micrometres'],[qd(qm(Q(p.f),Q(10000)),x),'the frequency is put over the speed'],[qd(qm(x,Q(100000)),Q(p.f)),'a centimetre is taken as a hundred thousand micrometres'],[qd(qm(x,Q(20000)),Q(p.f)),'a cycle is taken as half a wave']]));
/* gap: centimetres a second of tape speed to hertz at which a head of gap g micrometres reads nothing, f = v/g */
T('21·mech3.null','21·mech3','centimetres a second','hertz','the gap technique',
  q=>{ const g=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(4),'4'],[Q(5),'5']].filter(([g])=>OK_r21mech3(qd(qm(q.v,Q(10000)),g),'hertz'))); return g?{g:g[0],gs:g[1]}:null; },
  p=>'that is the speed of tape past a playback head whose gap is '+p.gs+(p.gs==='1'?' micrometre':' micrometres')+' wide; the head reads nothing when one recorded wave is exactly as long as the gap, the wavelength being the tape speed over the frequency, and a centimetre is ten thousand micrometres: find that frequency in hertz',
  (p,x)=>qd(qm(x,Q(10000)),p.g),
  (p,x)=>V_r21mech3(qd(qm(x,Q(10000)),p.g),'hertz',[[qd(qm(x,Q(5000)),p.g),'the gap is taken as half a wave'],[qd(qm(x,Q(1000)),p.g),'a centimetre is taken as a thousand micrometres'],[qd(qm(x,Q(20000)),p.g),'the gap is taken as two waves'],[qm(qm(x,Q(10000)),p.g),'the speed is multiplied by the gap']]));
/* drum: centimetres a second of tape speed to millimetres between slanting tracks, two heads, one track each half turn */
T('21·mech3.pitch','21·mech3','centimetres a second','millimetres','the drum technique',
  q=>{ const n=pk([25,30,50].filter(n=>OK_r21mech3(qd(qm(q.v,Q(5)),Q(n)),'millimetres'))); return n?{n}:null; },
  p=>'that is the speed of tape wrapped round a drum of two heads turning '+p.n+' times a second, each head writing one slanting track each half turn; the tape moves on by its speed over the tracks written each second between one track and the next: find that step along the tape in millimetres',
  (p,x)=>qd(qm(x,Q(5)),Q(p.n)),
  (p,x)=>V_r21mech3(qd(qm(x,Q(5)),Q(p.n)),'millimetres',[[qd(qm(x,Q(10)),Q(p.n)),'one track is counted each turn, as if there were one head'],[qd(x,Q(2*p.n)),'the centimetres are left as millimetres'],[qd(qm(x,Q(5)),Q(2*p.n)),'each head is taken to write two tracks a half turn'],[qd(qm(x,Q(50)),Q(p.n)),'a centimetre is taken as a hundred millimetres']]));
//@src
S('21·mech3.s_tape','21·mech3','centimetres a second','a tape machine’s speed',()=>{ const n=pk([5,10,20,40]), w=pk(WHO); return {v:Q(n),story:w+' sets a test tape machine at '+AT()+' to pull tape past its heads at '+n+' centimetres a second.'}; });
S('21·mech3.s_reel','21·mech3','millimetres','a wound reel',()=>{ const n=pk([20,25,30,35,40]), w=pk(WHO); return {v:Q(n),story:w+' measures a reel of tape at '+AT()+': the tape is wound '+n+' millimetres deep from the hub to the rim of the roll.'}; });
