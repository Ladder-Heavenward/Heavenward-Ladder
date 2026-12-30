/* 33·phys7 Why Are Magnetic Field Lines Frozen Into Hot Gas? (electricity and magnetism, rung 33). Techniques: field-soak, frozen-field,
   string-field, brake-number, plasma-wave, column-balance, push-free, wiggle-field.
   Numbers from the page: the soak time μσL² (twice the size, four times the time); Rm = μσvL; the string speed B/√(μρ); the wall layer
   L/Ha thick (5 cm over 1900, about 26 μm), N = σB²L/(ρv); across the field √(cs² + vA²), and an electron sheet shaken across it rings at
   √(fp² + fc²); μI²/(8π) = 500 joules a metre at 100 000 A, since μ/(8π) is 5 × 10⁻⁸; the cloud's field √(μρ) δv/δφ, one over the scatter.
   Ratios of string speed to sound speed (3/4, 4/3, 5/12, 12/5) are cases chosen so the roots come out whole.
   No link: push-free (its reversal sits at the first zero of J₀, 2.405, not an exact number). */
//@nl
const W_r33phys7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33phys7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* frozen-field: Rm = μσvL goes with the speed and with the size */
nl('33·phys7.rm',{cite:'the frozen-field technique',mk:()=>pick([{a:2,b:1},{a:1,b:2},{a:2,b:3},{a:3,b:1},{a:1,b:3},{a:2,b:2},{a:Q(1,2),b:1}]),
  say:(p,x,nm)=>'a loop of liquid metal has a carry-to-leak number of '+nm+'; the flow is made '+(qe(Q(p.a),Q(1,2))?'half as fast':qs(Q(p.a))+' times as fast')+' and the loop '+(p.b===1?'kept the same size':p.b+' times as wide')+', the same metal: give the new carry-to-leak number',
  f:(x,p)=>x.p>0?G_r33phys7(qm(x,qm(Q(p.a),Q(p.b)))):null,
  w:(x,p)=>W_r33phys7(qm(x,qm(Q(p.a),Q(p.b))),[['the size is left out, as if only the speed counted',qm(x,Q(p.a))],['the size is squared, as in the soak time',qm(x,qm(Q(p.a),Q(p.b*p.b)))],['a bigger loop is taken to leak more, so the size divides',qd(qm(x,Q(p.a)),Q(p.b))],['the speed is left out',qm(x,Q(p.b))]]),
  ln:(x,p,r)=>'Rm = μσvL: '+qs(x)+' · '+qs(Q(p.a))+' · '+p.b+' = '+r});
/* string-field: the string speed B/√(μρ), with the field a times as strong and the gas b² times as dense */
nl('33·phys7.alfven',{cite:'the string-field technique',mk:()=>pick([{a:2,b:1},{a:1,b:2},{a:3,b:2},{a:2,b:3},{a:1,b:3},{a:4,b:2},{a:3,b:1}]),
  say:(p,x,nm)=>'a wave runs along a field in a gas at '+nm+' km a second; the field is made '+(p.a===1?'no stronger':p.a+' times as strong')+' and the gas '+(p.b===1?'kept as dense':(p.b*p.b)+' times as dense')+': give the new string speed in km a second',
  f:(x,p)=>x.p>0?G_r33phys7(qm(x,Q(p.a,p.b))):null,
  w:(x,p)=>W_r33phys7(qm(x,Q(p.a,p.b)),[['the density is not square-rooted',qm(x,Q(p.a,p.b*p.b))],['the field is squared, as the tension is',qm(x,Q(p.a*p.a,p.b))],['a denser gas is taken to carry the wave faster',qm(x,Q(p.a*p.b))],['the speed is taken as B√(μ/ρ), so the field divides',qm(x,Q(1,p.a*p.b))]]),
  ln:(x,p,r)=>'v_A ∝ B/√ρ: '+qs(x)+' · '+p.a+' ÷ √'+(p.b*p.b)+' = '+r});
/* column-balance: Nk(Te + Ti) = μI²/(8π); μ/(8π) = 5 × 10⁻⁸, so a current of I kiloamps holds I²/20 joules a metre */
nl('33·phys7.bennett',{cite:'the column-balance technique',mk:()=>({}),
  say:(p,x,nm)=>'a current of '+nm+' kiloamps runs along a column of hot gas held by its own circling field, and μ/(8π) is 5 hundred-millionths in these units; give Nk(Te + Ti), the heat the column holds, in joules a metre',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=140?G_r33phys7(Q(n*n,20)):null; },
  w:x=>{ const n=wh(x); return W_r33phys7(Q(n*n,20),[['the current is not squared',Q(n,20)],['8π is read as 4π',Q(n*n,10)],['the heat is shared, so only one kind of particle is counted',Q(n*n,40)],['the kiloamps are not turned into amps squared, a thousand is left in once',Q(n*n,20000)]]); },
  ln:(x,p,r)=>'μI²/(8π) = 5 × 10⁻⁸ · ('+qs(x)+' × 1000)² = '+qs(x)+'²/20 = '+r});
/* plasma-wave: shaken across the field an electron sheet rings at √(fp² + fc²) */
nl('33·phys7.hybrid',{cite:'the plasma-wave technique',mk:()=>pick([{r:Q(3,4),s:Q(5,4)},{r:Q(4,3),s:Q(5,3)},{r:Q(5,12),s:Q(13,12)},{r:Q(12,5),s:Q(13,5)}]),
  say:(p,x,nm)=>'the electrons of a plasma ring on their own at '+nm+' kHz, and they circle the field at '+qs(p.r)+' times that rate; give the frequency, in kHz, at which an electron sheet shaken across the field rings',
  f:(x,p)=>x.p>0?G_r33phys7(qm(x,p.s)):null,
  w:(x,p)=>W_r33phys7(qm(x,p.s),[['the two frequencies are added, not their squares',qm(x,qa(Q(1),p.r))],['the squares are added and not rooted',qm(x,qa(Q(1),qm(p.r,p.r)))],['the circling rate alone is given',qm(x,p.r)],['the field’s turning is taken to add nothing',x]]),
  ln:(x,p,r)=>'f = √(f_p² + f_c²) = '+qs(x)+' · √(1 + ('+qs(p.r)+')²) = '+qs(x)+' · '+qs(p.s)+' = '+r});
/* wiggle-field: B ≈ √(μρ) δv/δφ, the same density */
nl('33·phys7.wiggle',{cite:'the wiggle-field technique',mk:()=>pick([{a:1,b:2},{a:2,b:1},{a:2,b:3},{a:3,b:2},{a:1,b:3},{a:3,b:1},{a:4,b:3}]),
  say:(p,x,nm)=>'a gas cloud’s field is estimated at '+nm+' nanoteslas from the scatter of its polarisation angles; a second cloud of the same density has a random speed '+(p.a===1?'the same':p.a+' times as large')+' and its angles scatter '+(p.b===1?'as much':p.b+' times as much')+': give its field in nanoteslas',
  f:(x,p)=>x.p>0?G_r33phys7(qm(x,Q(p.a,p.b))):null,
  w:(x,p)=>W_r33phys7(qm(x,Q(p.a,p.b)),[['more scatter is read as a stronger field',qm(x,Q(p.b,p.a))],['the scatter is taken to multiply with the speed',qm(x,Q(p.a*p.b))],['the speed is squared, as in the wave’s energy',qm(x,Q(p.a*p.a,p.b))]]),
  ln:(x,p,r)=>'B ∝ δv/δφ: '+qs(x)+' · '+p.a+' ÷ '+p.b+' = '+r});
/* brake-number: the brake-to-carry number N = σB²L/(ρv) */
nl('33·phys7.stuart',{cite:'the brake-number technique',mk:()=>pick([{k:2,m:1},{k:3,m:1},{k:2,m:2},{k:1,m:2},{k:3,m:2},{k:2,m:3}]),
  say:(p,x,nm)=>'a liquid metal across a field has a brake-to-carry number of '+nm+'; the field is made '+(p.k===1?'no stronger':p.k+' times as strong')+' and the flow '+(p.m===1?'kept as fast':p.m+' times as fast')+', the same channel: give the new brake-to-carry number',
  f:(x,p)=>x.p>0?G_r33phys7(qm(x,Q(p.k*p.k,p.m))):null,
  w:(x,p)=>W_r33phys7(qm(x,Q(p.k*p.k,p.m)),[['the field is not squared',qm(x,Q(p.k,p.m))],['a faster flow is taken to be braked more, so the speed multiplies',qm(x,Q(p.k*p.k*p.m))],['the brake-to-stickiness number’s rule is used, which goes with the field alone',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>'N ∝ B²/v: '+qs(x)+' · '+p.k+'² ÷ '+p.m+' = '+r});
sd('33·phys7.fields','33·phys7','speeds, currents and field numbers',()=>pick([pick([2,4,6,8,10,12,20,30,60]),pick([20,40,60,80,100,120]),pick([Q(1,2),Q(3,2),Q(5,2)])]));
//@st
const D_r33phys7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r33phys7=(r,ws)=>nice(r)&&D_r33phys7(r)&&ws.every(w=>nice(w)&&D_r33phys7(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]);
/* field-soak: a soak time to the soak time of a body k times the size, μσL² */
const W_r33phys7_soak=(p,x)=>[[qm(x,Q(p.k)),'twice the size is taken as twice the soak time'],[qm(x,Q(p.k*p.k*p.k)),'the size is cubed, as the volume is'],[qd(x,Q(p.k*p.k)),'a bigger body is taken to soak through sooner']];
T('33·phys7.soak','33·phys7','milliseconds','milliseconds','the field-soak technique',
  q=>{ const k=pk([2,3].filter(k=>{ const r=qm(q.v,Q(k*k)); return qf(r)<=900&&OK_r33phys7(r,W_r33phys7_soak({k},q.v).map(a=>a[0])); })); return k?{k}:null; },
  p=>'that is how long a steady field takes to soak into a copper body; in a still conductor a field spreads by the heat statement, so the soak time goes as μσL², and a body of the same metal '+p.k+' times the size is used: find its soak time in milliseconds',
  (p,x)=>qm(x,Q(p.k*p.k)), W_r33phys7_soak);
/* brake-number: a channel's half-width L to the wall layer L/Ha */
const F_r33phys7_ha=(p,x)=>qm(x,Q(1000,p.h)), W_r33phys7_ha=(p,x)=>[[qm(x,Q(2000,p.h)),'the whole width is used, not the half-width'],[qd(x,Q(p.h)),'the millimetres are kept and read as micrometres'],[qm(x,Q(500,p.h)),'the half-width is halved again, as if each wall took half of it']];
T('33·phys7.hartmann','33·phys7','millimetres','micrometres','the brake-number technique',
  q=>{ const h=pk([100,200,250,500,1000,2000].filter(h=>{ const p={h}; return OK_r33phys7(F_r33phys7_ha(p,q.v),W_r33phys7_ha(p,q.v).map(a=>a[0])); })); return h?{h}:null; },
  p=>'that is the half-width of a flat channel carrying a liquid metal across a strong field, with a brake-to-stickiness number of '+p.h.toLocaleString('en-US')+'; the flow is flat across the middle and falls to 0 in a layer L/Ha thick at each wall square to the field: find that layer in micrometres',
  F_r33phys7_ha, W_r33phys7_ha);
/* plasma-wave: the plasma's sound speed to the fast speed across the field, √(cs² + vA²) */
const W_r33phys7_fast=(p,x)=>[[qm(x,qa(Q(1),p.r)),'the two speeds are added, not their squares'],[qm(x,p.r),'the string speed alone is given'],[qm(x,qa(Q(1),qm(p.r,p.r))),'the squares are added and not rooted']];
T('33·phys7.fast','33·phys7','kilometres a second','kilometres a second','the plasma-wave technique',
  q=>{ const c=pk([[Q(3,4),Q(5,4)],[Q(4,3),Q(5,3)],[Q(5,12),Q(13,12)],[Q(12,5),Q(13,5)]].filter(([r,s])=>OK_r33phys7(qm(q.v,s),W_r33phys7_fast({r},q.v).map(a=>a[0])))); return c?{r:c[0],s:c[1]}:null; },
  p=>'that is the sound speed of a magnetised plasma, and its string speed along the field is '+qs(p.r)+' times that; across the field the gas pressure and the field pressure push together, so the stiffnesses add: find the fast speed across the field in km a second',
  (p,x)=>qm(x,p.s), W_r33phys7_fast);
//@src
S('33·phys7.s_channel','33·phys7','millimetres','a liquid-metal channel',()=>{ const n=pk([10,20,25,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' builds a flat channel for liquid metal between the poles of a magnet at '+AT()+': its half-width is '+n+' mm.'}; });
S('33·phys7.s_wind','33·phys7','kilometres a second','a plasma’s sound speed',()=>{ const n=pk([12,20,24,30,36,48,60]), w=pk(WHO); return {v:Q(n),story:w+' works out from a probe’s readings at '+AT()+' that a stream of plasma carries sound at '+n+' km a second.'}; });
