/* 32·eng7 How Do We Make Waves Add Where We Want Them? (engineering, rung 32). Techniques: add-where-you-want, thin-film, grating, anti-wave.
   Numbers only from the page: loud bands λL/d apart (0.5 m, 10 m, 2 m: 2.5 m), level 4 in step, 0 half a wave out, 2 on average;
   film thickness λ/(4n), the quarter of the wavelength inside the film; grating d sin θ = mλ, first zero at 1/N of a turn;
   two colours make bands on the scale λ₁λ₂/|λ₁ − λ₂| (600 and 610 nm: about 37 µm); an anti-wave of size a leaves 1 − a
   (0.9 leaves a tenth); a lateness t is a turn of 360 f t degrees at f Hz (6° at 100 Hz near 0.17 ms). How much a film slows
   light (5/4, 4/3, 3/2) and the spacings are cases. All techniques linked. */
//@nl
const W_r32eng7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32eng7=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* add-where-you-want: two equal waves in step give four times the level of one */
nl('32·eng7.instep',{cite:'the add-where-you-want technique',mk:()=>({}),
  say:(p,x,nm)=>'each of two speakers fed the same tone gives a level of '+nm+' alone; give the level where their paths differ by a whole number of wavelengths',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(4)); return OK_r32eng7(r)?r:null; },
  w:x=>W_r32eng7(qm(x,Q(4)),[['the levels are added, as on average over a fringe',qm(x,Q(2))],['one speaker alone is given',x],['the level of one is taken to be shared between the two',qd(x,Q(2))]]),
  ln:(x,p,r)=>'in step the sizes add, and the level is their square: (1 + 1)² × '+qs(x)+' = '+r});
/* grating: the sine of the angle of the mth bright direction, m over the spacing in wavelengths */
nl('32·eng7.sine',{cite:'the grating technique',mk:()=>({m:pick([1,1,2])}),
  say:(p,x,nm)=>'a grating’s lines are '+nm+' wavelengths apart; give the sine of the angle of its '+(p.m===1?'first':'second')+' bright direction off the straight-through one',
  f:(x,p)=>{ if(!x||!(x.p>0)||!(x.p>p.m*x.q)) return null; const r=qd(Q(p.m),x); return OK_r32eng7(r)?r:null; },
  w:(x,p)=>W_r32eng7(qd(Q(p.m),x),[['the spacing is divided by the order, upside down',qd(x,Q(p.m))],['the order is taken as one',qd(Q(1),x)],['half a wave is taken as the gap for a bright direction',qd(Q(2*p.m-1,2),x)],['the gap of two lines is used',qd(Q(p.m),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'d sin θ = mλ: sin θ = '+p.m+' ÷ '+qs(x)+' = '+r});
/* grating: N lines in a row: the sum's first zero is 1/N of a turn from line to line */
nl('32·eng7.zero',{cite:'the grating technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' equal lines adds the light of each a turn behind the one before; give the turn from line to line, as a share of a whole turn, at the first zero of the sum',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W_r32eng7(Q(1,n),[['half a turn is taken, as for two lines',Q(1,2)],['the zero is taken twice as far out',Q(2,n)],['the zero is taken at half the turn',n*2<=12?Q(1,2*n):null],['the zero is taken at one line less',n>2?Q(1,n-1):null]]); },
  ln:(x,p,r)=>'first zero at φ = 1/N of a turn: 1/'+qs(x)+' = '+r});
/* anti-wave: a copy turned over, of size a and on time, leaves 1 − a of the wave */
nl('32·eng7.left',{cite:'the anti-wave technique',mk:()=>({}),
  say:(p,x,nm)=>'an anti-wave, played exactly on time, is '+nm+' of the size of the hum it is turned over against; give the share of the hum left',
  f:x=>x&&x.p>0&&x.p<x.q&&x.q<=12?qsub(Q(1),x):null,
  w:x=>W_r32eng7(qsub(Q(1),x),[['the copy is added, not turned over',qa(Q(1),x)],['the copy’s size is given as the leftover',x],['the sizes are squared first',qsub(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'|1 − a| = 1 − '+qs(x)+' = '+r});
sd('32·eng7.seed','32·eng7','levels, spacings and sizes',()=>pick([Q(9,10),Q(3,4),Q(1,2),Q(2,3),1,2,3,4,5,6,8,10]));
//@st
const DV_r32eng7=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false;
  const BA={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)(.*)$/.exec(String(u||'')); let P=null; if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BA[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000;
  if(!isFinite(v.p/v.q)) return false; const B=BigInt; for(let E=BA[P.b][1];E>=BA[P.b][0];E-=3){ const k=P.e-E+1; let n=B(Math.round(v.p)), d=B(v.q); if(k>=0) n*=B(10)**B(k); else d*=B(10)**B(-k); if(n%d===B(0)){ const t=n/d; if(t>=B(10)&&t<B(10000)) return true; } } return false; };
const V_r32eng7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32eng7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* add-where-you-want: a tone's wavelength to the spacing of its loud bands, λL/d */
const FR_r32eng7=(x,L,d)=>V_r32eng7(qm(x,Q(L,d)),'metres',[[qm(x,Q(d,L)),'the distance and the spacing of the speakers are swapped'],[qm(x,Q(L,2*d)),'the gap from a loud band to a quiet one is given'],[qm(x,Q(L*d)),'the speakers’ spacing is multiplied in, so wider apart spreads the bands']]);
T('32·eng7.fringe','32·eng7','metres','metres','the add-where-you-want technique',
  q=>{ if(qf(q.v)<0.1||qf(q.v)>4) return null; const o=[]; for(const L of [5,10,20]) for(const d of [1,2,4]) if(DV_r32eng7(qm(q.v,Q(L,d)),'metres')&&FR_r32eng7(q.v,L,d).length===3) o.push([L,d]); const k=pk(o); return k?{L:k[0],d:k[1]}:null; },
  p=>'that is the wavelength of a steady tone fed to two loudspeakers '+p.d+' m apart, heard along a line '+p.L+' m in front of them; the loud bands lie λL/d apart: find their spacing in metres',
  (p,x)=>qm(x,Q(p.L,p.d)),
  (p,x)=>FR_r32eng7(x,p.L,p.d));
/* thin-film: a colour's wavelength to the thickness of the film that cancels its glare, λ/(4n) */
const FL_r32eng7=(x,n)=>V_r32eng7(qd(x,qm(Q(4),n)),'nanometres',[[qd(x,Q(4)),'a quarter of the wavelength in air is taken, not inside the film'],[qd(x,qm(Q(2),n)),'half a wavelength is taken, forgetting the path runs down and back'],[qm(qd(x,Q(4)),n),'the slowing is multiplied in, not divided'],[qd(x,n),'a whole wavelength inside the film is taken'],[qd(x,qm(Q(8),n)),'the quarter wave is halved again for the path down and back']]);
T('32·eng7.film','32·eng7','nanometres','nanometres','the thin-film technique',
  q=>{ if(qf(q.v)<300||qf(q.v)>1200) return null; const n=pk([[5,4],[4,3],[3,2]].filter(n=>DV_r32eng7(qd(q.v,qm(Q(4),Q(n[0],n[1]))),'nanometres')&&FL_r32eng7(q.v,Q(n[0],n[1])).length===3)); return n?{a:n[0],b:n[1]}:null; },
  p=>'that is the wavelength in air of the colour whose glare a clear coating on glass must cancel; the coating slows light '+qs(Q(p.a,p.b))+' times, and its path down and back must be half a wavelength inside it: find its thickness in nanometres',
  (p,x)=>qd(x,qm(Q(4),Q(p.a,p.b))),
  (p,x)=>FL_r32eng7(x,Q(p.a,p.b)));
/* grating: two close colours make bands on the coarser scale λ₁λ₂/|λ₁ − λ₂|, in nanometres (shown with its front part) */
const BT_r32eng7=(x,g)=>{ const y=qa(x,Q(g)), r=qd(qm(x,y),Q(g)); return V_r32eng7(r,'nanometres',[[qd(qm(x,x),Q(g)),'the second colour is taken as the first'],[qd(r,Q(2)),'the scale is halved'],[qm(r,Q(2)),'the scale is doubled'],[qd(qm(y,y),Q(g)),'the first colour is taken as the second']]); };
T('32·eng7.beat','32·eng7','nanometres','nanometres','the grating technique',
  (q,c)=>{ if(qf(q.v)<300||qf(q.v)>1200) return null; const R=g=>qd(qm(q.v,qa(q.v,Q(g))),Q(g)), G=[4,5,8,10,16,20,25,40,50,100].filter(g=>DV_r32eng7(R(g),'nanometres')&&BT_r32eng7(q.v,g).length===3), W=G.filter(g=>qd(R(g),Q(1000)).q===1), g=pk(W.length?W:G); return g?{g}:null; },
  p=>'that is the wavelength of one colour of a laser that records a surface with two close colours at once, the other '+p.g+' nm longer; their bands drift apart and back into step over λ₁λ₂/|λ₁ − λ₂|: find that scale of the lines of equal depth in nanometres',
  (p,x)=>qd(qm(x,qa(x,Q(p.g))),Q(p.g)),
  (p,x)=>BT_r32eng7(x,p.g));
/* anti-wave: a fixed lateness to the turn it makes at a note of f Hz, 360 f t degrees */
const LT_r32eng7=(x,f)=>{ const r=qd(qm(x,Q(360*f)),Q(1000)); return V_r32eng7(r,'degrees of angle',[[qd(r,Q(2)),'half a turn is taken as 360 degrees'],[qm(r,Q(2)),'the turn is counted twice, as for a path down and back'],[qd(qm(x,Q(360)),qm(Q(f),Q(1000))),'the lateness is divided by the note’s rate, not multiplied'],[qm(x,Q(360*f)),'the milliseconds are not changed into seconds']]); };
T('32·eng7.late','32·eng7','milliseconds','degrees of angle','the anti-wave technique',
  q=>{ const f=pk([50,100,200,500,1000].filter(f=>{ const r=qd(qm(q.v,Q(360*f)),Q(1000)); return qf(r)<=180&&DV_r32eng7(r,'degrees of angle')&&LT_r32eng7(q.v,f).length===3; })); return f?{f}:null; },
  p=>'that is how late an anti-wave arrives behind the hum it must cancel, a note of '+p.f.toLocaleString('en-US')+' Hz; a lateness t is a turn of 360 f t degrees: find the turn in degrees',
  (p,x)=>qd(qm(x,Q(360*p.f)),Q(1000)),
  (p,x)=>LT_r32eng7(x,p.f));
//@src
S('32·eng7.s_colour','32·eng7','nanometres','a colour of light',()=>{ const n=pk([450,480,500,540,550,600,640,650]), w=pk(WHO); return {v:Q(n),story:w+' picks a colour for a test of a lens coating at '+AT()+': light of wavelength '+n+' nanometres.'}; });
S('32·eng7.s_tone','32·eng7','metres','a test tone',()=>{ const n=pk([[1,2],[1,4],[1,1],[3,4],[2,1]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' plays a steady test tone on a lawn at '+AT()+': its wavelength in air is '+qs(Q(n[0],n[1]))+' metre'+(n[0]<=n[1]?'':'s')+'.'}; });
S('32·eng7.s_late','32·eng7','milliseconds','a late anti-wave',()=>{ const n=pk([[1,10],[1,5],[1,2],[1,1],[2,1]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' times an anti-wave speaker in a duct at '+AT()+': it plays '+qs(Q(n[0],n[1]))+' millisecond'+(n[0]<=n[1]?'':'s')+' late.'}; });
