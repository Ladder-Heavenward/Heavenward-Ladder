/* 33·phys9 Which Waves Fit in a Box or a Pipe? (waves and sound, rung 33). Techniques: two-wire, cutoff, gap-leak, front, box-note,
   sample-shift, shell, line-resistance, flat-pulse.
   Numbers from the page: still points on two wires half a wave apart, f = c/λ (34.8 cm apart, 4 gaps 139.2 cm, about 431 MHz); a pipe's
   lowest passing frequency c/(2a) (3 mm: 50 GHz); in a pipe crest and bunch speeds multiply to c² (1.32 c and 0.756 c); a long cavity's
   notes step by c/(2L); Δf/f ≈ 2(ε_r − 1)V_s/V (21 in 8240, ε_r about 2.1); across the Earth's shell c/(2h) (90 km: about 1.7 kHz);
   the share sent back (R − Z₀)/(R + Z₀); a cable at 2 × 10⁸ m/s; a matched charged line gives V₀/2 for twice its one-way time; a ladder
   of n sections gives 2n√(LC) (5 sections of 100 ns: 1 μs). c is taken as 3 × 10⁸ m/s, as the page does. Other lengths are cases.
   No link: gap-leak (its share falls as a power of e); the shell's notes round the ball carry 2π and √(n(n + 1)); the box's note count
   carries π. */
//@nl
const W_r33phys9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33phys9=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* two-wire: still points across n gaps spanning s cm, a wavelength of 2s/n */
nl('33·phys9.gaps',{cite:'the two-wire technique',mk:()=>({s:pick([60,120,180,240,360])}),
  say:(p,x,nm)=>'a lamp slid along two wires closed at the far end goes dark at points that span '+p.s+' cm across '+nm+' gaps; give the wavelength in cm',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12?G_r33phys9(Q(2*p.s,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r33phys9(Q(2*p.s,n),[['each gap is taken as a whole wave',Q(p.s,n)],['the dark points are counted, not the gaps between them',Q(2*p.s,n+1)],['each gap is taken as a quarter wave, dark to bright',Q(4*p.s,n)]]); },
  ln:(x,p,r)=>'λ = 2 × '+p.s+' ÷ '+qs(x)+' = '+r});
/* front: in a pipe the crest and bunch speeds multiply to c² */
nl('33·phys9.bunch',{cite:'the front technique',mk:()=>({}),
  say:(p,x,nm)=>'a wave’s crests run along a metal pipe at '+nm+' times the speed of light; give the speed of its bunches, as a share of the speed of light',
  f:x=>x.p>x.q&&x.p<=12*x.q?G_r33phys9(qi(x)):null,
  w:x=>W_r33phys9(qi(x),[['the bunch is taken to run as fast as the crests',x],['the bunch is taken to fall below c as far as the crests rise above it',qsub(Q(2),x)],['the two speeds are taken to multiply to c, not c², so the square is lost',qi(qm(x,x))]]),
  ln:(x,p,r)=>'v_crest · v_bunch = c²: c² ÷ '+qs(x)+'c = '+r+' c'});
/* sample-shift: the fall in a box's note, in thousandths, from a rod of ε_r filling k thousandths of the volume, 2(ε_r − 1)V_s/V */
nl('33·phys9.shift',{cite:'the sample-shift technique',mk:()=>({k:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a thin rod whose ε_r is '+nm+' lies along the field at the middle of a box’s lowest shape and fills '+p.k+' thousandth'+(p.k===1?'':'s')+' of its volume; give the fall in the note, in thousandths of the note',
  f:(x,p)=>qlt(Q(1),x)&&x.p<=40*x.q?G_r33phys9(qm(Q(2*p.k),qsub(x,Q(1)))):null,
  w:(x,p)=>W_r33phys9(qm(Q(2*p.k),qsub(x,Q(1))),[['the 1 for empty space is not taken off',qm(Q(2*p.k),x)],['the half for a spring is used without the quarter of the shape, so the 2 is lost',qm(Q(p.k),qsub(x,Q(1)))],['the 2 is put below, not above',qm(Q(p.k,2),qsub(x,Q(1)))]]),
  ln:(x,p,r)=>'Δf/f ≈ 2(ε_r − 1)V_s/V = 2 · ('+qs(x)+' − 1) · '+p.k+' = '+r});
/* line-resistance: a resistor R = x times Z₀ at the end sends back (R − Z₀)/(R + Z₀) */
nl('33·phys9.reflect',{cite:'the line-resistance technique',mk:()=>({}),
  say:(p,x,nm)=>'a line ends in a resistor '+nm+' times its own resistance Z₀; give the share of a step that runs back from the end',
  f:x=>qlt(Q(1),x)?G_r33phys9(qd(qsub(x,Q(1)),qa(x,Q(1)))):null,
  w:x=>W_r33phys9(qd(qsub(x,Q(1)),qa(x,Q(1))),[['the share is turned over',qd(qa(x,Q(1)),qsub(x,Q(1)))],['R alone is put below',qd(qsub(x,Q(1)),x)],['Z₀ over R is taken as the share sent back',qi(x)],['the plus and minus are swapped below',qd(qsub(x,Q(1)),qa(x,Q(2)))]]),
  ln:(x,p,r)=>'(R − Z₀)/(R + Z₀) = ('+qs(x)+' − 1)/('+qs(x)+' + 1) = '+r});
/* flat-pulse: a ladder of n sections, each delaying d ns, gives a pulse 2n√(LC) long */
nl('33·phys9.ladder',{cite:'the flat-pulse technique',mk:()=>({d:pick([10,20,25,50,100])}),
  say:(p,x,nm)=>'a ladder of '+nm+' sections of coil and capacitor, each delaying a step by '+p.d+' ns, is charged and switched onto a matched load; give the pulse length in ns',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&2*n*p.d<=999?Q(2*n*p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W_r33phys9(Q(2*n*p.d),[['the one-way time is given, not out and back',Q(n*p.d)],['one section is counted',Q(2*p.d)],['the way back is counted twice',Q(4*n*p.d)]]); },
  ln:(x,p,r)=>'2n√(LC) = 2 · '+qs(x)+' · '+p.d+' = '+r});
sd('33·phys9.waves','33·phys9','gaps, sections and ratios',()=>pick([pick([2,3,4,5,6,8,10]),pick([Q(5,4),Q(5,3),Q(3,2),Q(9,4),Q(13,12)]),pick([2,3,4,7])]));
//@st
const D_r33phys9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r33phys9=(r,ws)=>nice(r)&&D_r33phys9(r)&&ws.every(w=>nice(w)&&D_r33phys9(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]);
/* two-wire: still points d cm apart to the frequency c/λ, λ = 2d, so 15 000/d MHz */
const F_r33phys9_w=(p,x)=>qd(Q(15000),x), W_r33phys9_w=(p,x)=>[[qd(Q(30000),x),'the gap is taken as a whole wave'],[qd(Q(10000),x),'the wave is taken to run at two thirds of c, as in a cable, though the wires are bare'],[qd(Q(7500),x),'the gap is taken as a quarter wave, dark to bright']];
T('33·phys9.wires','33·phys9','centimetres','megahertz','the two-wire technique',
  (q,c)=>qf(q.v)>=5&&qf(q.v)<=300&&OK_r33phys9(F_r33phys9_w({},q.v),W_r33phys9_w({},q.v).map(a=>a[0]))?{}:null,
  ()=>'that is the distance between neighbouring dark points of a lamp slid along two bare parallel wires closed at the far end; the dark points lie half a wave apart and the wave runs at very nearly 3 × 10⁸ m a second: find its frequency in MHz',
  F_r33phys9_w, W_r33phys9_w);
/* cutoff: a pipe's width a mm to its lowest passing frequency c/(2a) = 150 000/a MHz */
const F_r33phys9_c=(p,x)=>qd(Q(150000),x), W_r33phys9_c=(p,x)=>[[qd(Q(300000),x),'a whole wave is fitted across, not half'],[qd(Q(75000),x),'twice the width is used'],[qd(Q(150),x),'the width is taken in metres, not millimetres']];
T('33·phys9.cutoff','33·phys9','millimetres','megahertz','the cutoff technique',
  (q,c)=>qf(q.v)>=1&&qf(q.v)<=300&&OK_r33phys9(F_r33phys9_c({},q.v),W_r33phys9_c({},q.v).map(a=>a[0]))?{}:null,
  ()=>'that is the width of a square metal pipe; a wave must fit half a wave across it to run along, so below c/(2a) it only fades, with c 3 × 10⁸ m a second: find the lowest passing frequency in MHz',
  F_r33phys9_c, W_r33phys9_c);
/* box-note: a long cavity's length L m to the step between its notes along it, c/(2L) = 150/L MHz */
const F_r33phys9_s=(p,x)=>qd(Q(150),x), W_r33phys9_s=(p,x)=>[[qd(Q(300),x),'a whole wave is added at each step, not half'],[qd(Q(75),x),'the light is taken to cross the cavity twice per half wave'],[qm(x,Q(150)),'the length multiplies instead of divides']];
T('33·phys9.steps','33·phys9','metres','megahertz','the box-note technique',
  (q,c)=>qf(q.v)>=0.05&&qf(q.v)<=30&&OK_r33phys9(F_r33phys9_s({},q.v),W_r33phys9_s({},q.v).map(a=>a[0]))?{}:null,
  ()=>'that is the length of a long cavity between two mirrors, with c 3 × 10⁸ m a second; one more half wave along it moves the note by c/(2L): find that step between neighbouring notes in MHz',
  F_r33phys9_s, W_r33phys9_s);
/* shell: the height h km of the high conducting air to the first note across the shell, c/(2h) = 150 000/h Hz */
const F_r33phys9_h=(p,x)=>qd(Q(150000),x), W_r33phys9_h=(p,x)=>[[qd(Q(300000),x),'a whole wave is fitted across, not half'],[qd(Q(150),x),'the kilometres are taken as metres'],[qd(Q(75000),x),'twice the height is used']];
T('33·phys9.shell','33·phys9','kilometres','hertz','the shell technique',
  (q,c)=>qf(q.v)>=20&&qf(q.v)<=300&&OK_r33phys9(F_r33phys9_h({},q.v),W_r33phys9_h({},q.v).map(a=>a[0]))?{}:null,
  ()=>'that is the height of the conducting high air above the conducting ground, the shell of air between them a box with walls where the wave must vanish; across the shell half a wave fits at c/(2h), with c 3 × 10⁸ m a second: find that note in hertz',
  F_r33phys9_h, W_r33phys9_h);
/* flat-pulse: a charged cable's length to the pulse it gives a matched load, twice its one-way time at 2 × 10⁸ m/s: 10 ns a metre */
const W_r33phys9_cab=(p,x)=>[[qm(x,Q(5)),'the one-way time is given, not out and back'],[qm(x,Q(20,3)),'the step is taken to run at c, not at the cable’s speed'],[qm(x,Q(20)),'the way back is counted twice']];
T('33·phys9.cable','33·phys9','metres','nanoseconds','the flat-pulse technique',
  q=>qf(q.v)<=99&&OK_r33phys9(qm(q.v,Q(10)),W_r33phys9_cab({},q.v).map(a=>a[0]))?{}:null,
  ()=>'that is the length of a cable charged and then switched onto a load equal to its own resistance; a step runs along it at 2 × 10⁸ m a second, and the load gets a flat pulse until the step has gone out and back: find the pulse length in nanoseconds',
  (p,x)=>qm(x,Q(10)), W_r33phys9_cab);
/* flat-pulse: a charged line's voltage to the flat pulse a matched load gets, V₀/2 */
const W_r33phys9_half=(p,x)=>[[x,'the load is taken to get the whole charging voltage'],[qd(x,Q(4)),'the half is taken again for the step coming back'],[qm(x,Q(2)),'the returning step is added on top']];
T('33·phys9.half','33·phys9','volts','volts','the flat-pulse technique',
  q=>OK_r33phys9(qd(q.v,Q(2)),W_r33phys9_half({},q.v).map(a=>a[0]))?{}:null,
  ()=>'that is the voltage a line is charged to before a switch closes it onto a load equal to its own resistance; the load and the line share the voltage equally while the step runs out and back: find the height of the flat pulse in volts',
  (p,x)=>qd(x,Q(2)), W_r33phys9_half);
//@src
S('33·phys9.s_lamp','33·phys9','centimetres','dark points on two wires',()=>{ const n=pk([15,25,30,50,60,75]), w=pk(WHO); return {v:Q(n),story:w+' slides a small lamp along two wires fed by a transmitter at '+AT()+': it goes dark at points '+n+' cm apart.'}; });
S('33·phys9.s_cable','33·phys9','metres','a pulse cable',()=>{ const n=pk([10,20,30,50,60,90]), w=pk(WHO); return {v:Q(n),story:w+' cuts a length of cable for a pulse maker at '+AT()+': '+n+' metres.'}; });
