/* 30·phys6 How Far Does a Molecule Get Before It Hits Another? (heat and thermodynamics, rung 30). Techniques: free-path,
   leak-sorting, free-path-number, light-mill, turning-time, relaxation, smooth-pull. Numbers only from the page: the free path of
   room air is 66 nm at 100 kPa and 6.6 mm at 1 Pa, going as one over the pressure; one leak stage raises the light-to-heavy ratio by
   √(m_heavy/m_light), neon 20 and 22, so two stages by 22/20; the free-path number is the free path over the width; passages in a
   row add as reciprocals (500 and 30 litres a second: about 28); vessels joined by a narrow hole settle at pressures in the ratio of
   the roots of their warmths; 0.40/r = 1 + τ_glow/τ_turn (r = 0.32, 4.0 ns: 16 ns), the turning time growing as the cube of the size.
   Argon 36 and 40, and the warmth pairs, are made-up cases. No link: free-path stickiness ⅓ n m v̄ λ and Pτ give 10⁻⁵ Pa s from
   inexact constants; light's push I/c and the tube passing 12.1 d³/L are not exact; the smooth-pull equation has no number. */
//@nl
const W3_r30phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* leak-sorting: two ideal stages raise the light-to-heavy ratio by m_heavy ÷ m_light */
nl('30·phys6.sort',{cite:'the leak-sorting technique',mk:()=>pick([{g:'neon',l:20,h:22},{g:'argon',l:36,h:40}]),
  say:(p,x,nm)=>p.g+' of masses '+p.l+' and '+p.h+' holds '+nm+' parts of the light kind to each part of the heavy, and leaks through two ideal stages of pores narrow beside the free path; give the ratio of light to heavy after them',
  f:(x,p)=>x&&x.p>0?qm(x,Q(p.h,p.l)):null,
  w:(x,p)=>W3_r30phys6(qm(x,Q(p.h,p.l)),[['the masses are turned over, so the heavy kind gains',qm(x,Q(p.l,p.h))],['the root is forgotten, so each stage gives the full mass ratio',qm(x,Q(p.h*p.h,p.l*p.l))],['the ratio is taken as unchanged, since one leak sorts so little',x],['the mass ratio is added, not multiplied',qa(x,Q(p.h,p.l))]]),
  ln:(x,p,r)=>'α² = '+p.h+'/'+p.l+': '+qs(x)+' × '+p.h+'/'+p.l+' = '+r});
/* free-path-number: the free path over the width of the passage */
nl('30·phys6.fpn',{cite:'the free-path-number technique',mk:()=>({d:pick([2,5,10,20,50,100])}),
  say:(p,x,nm)=>'the free path in a chamber is '+nm+' mm and the passage is '+p.d+' mm wide; give the free-path number',
  f:(x,p)=>x&&x.p>0?qd(x,Q(p.d)):null,
  w:(x,p)=>W3_r30phys6(qd(x,Q(p.d)),[['the width is put over the free path',qd(Q(p.d),x)],['the free path is set against the half-width',qd(x,Q(p.d,2))],['the two are multiplied',qm(x,Q(p.d))],['the width is taken off the free path',qa(x,Q(-p.d))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' = '+r});
/* turning-time: a molecule k times as wide turns k³ times as slowly */
nl('30·phys6.cube',{cite:'the turning-time technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a ball-shaped molecule in a liquid has a turning time of '+nm+' ns; give the turning time of one '+p.k+' times as wide in the same liquid, in ns',
  f:(x,p)=>x&&x.p>0?qm(x,Q(p.k*p.k*p.k)):null,
  w:(x,p)=>W3_r30phys6(qm(x,Q(p.k*p.k*p.k)),[['the time is taken to grow as the size',qm(x,Q(p.k))],['the time is taken to grow as the square of the size',qm(x,Q(p.k*p.k))],['the larger molecule is taken to turn faster',qd(x,Q(p.k*p.k*p.k))],['the size is added',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+'³ = '+r});
sd('30·phys6.counts','30·phys6','ratios, free paths and times',()=>pick([pick([1,2,3,4,5,9,10]),pick([Q(66,10),66,660,6600]),pick([2,4,5,8,16])]));
//@st
const EQ_r30phys6=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30phys6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30phys6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30phys6(v)||EQ_r30phys6(v,r)||o.some(z=>EQ_r30phys6(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* free-path: kilopascals of room air to its free path in nanometres, 6.6 mm at 1 Pa going as one over the pressure */
const F_r30phys6_free=x=>qd(Q(6600),x);
const W_r30phys6_free=(p,x)=>V3_r30phys6(F_r30phys6_free(x),[[qm(x,Q(33,50)),'the free path is taken to grow with the pressure'],[qd(Q(6600000),x),'the pressure is taken in pascals, not kilopascals'],[qd(Q(66),x),'the 66 nm at ordinary pressure is used as if at one kilopascal'],[qd(Q(33,5),x),'the 6.6 mm is taken as 6.6 micrometres'],[qd(Q(3300),x),'the free path is halved']]);
T('30·phys6.free','30·phys6','kilopascals','nanometres','the free-path technique',
  (q,c)=>{ const r=F_r30phys6_free(q.v); return q.v.p>0&&nice(r)&&OK_r30phys6(r)&&W_r30phys6_free({},q.v).length===3?{}:null; },
  ()=>'that is the pressure of room air in a chamber, and its free path is 6.6 mm at one pascal, shorter in step as the pressure rises: find the free path in nanometres',
  (p,x)=>F_r30phys6_free(x),W_r30phys6_free);
/* free-path-number: a pump's speed to the speed it gives through a tube of passing rate C, the two in a row adding as reciprocals */
const F_r30phys6_pump=(p,x)=>qd(qm(x,Q(p.c)),qa(x,Q(p.c)));
const W_r30phys6_pump=(p,x)=>V3_r30phys6(F_r30phys6_pump(p,x),[[qa(x,Q(p.c)),'the two are added, as if side by side'],[Q(p.c),'the tube alone is taken to set the speed'],[qd(qa(x,Q(p.c)),Q(2)),'the two are averaged'],[x,'the pump’s own speed is kept, the tube forgotten']]);
T('30·phys6.pump','30·phys6','litres a second','litres a second','the free-path-number technique',
  (q,c)=>{ const k=pk([20,30,40,60,100,120,150,300].filter(k=>{ const r=F_r30phys6_pump({c:k},q.v); return q.v.p>0&&nice(r)&&OK_r30phys6(r)&&W_r30phys6_pump({c:k},q.v).length===3; })); return k?{c:k}:null; },
  p=>'that is how fast a pump removes gas, in litres a second, and it is joined to a chamber through a tube that, with the free path far longer than the tube is wide, passes '+p.c+' litres a second whatever the pressure; passages in a row add as reciprocals: find the speed the chamber sees, in litres a second',
  F_r30phys6_pump,W_r30phys6_pump);
/* free-path-number: a gauge reading at room warmth to the pressure of a cold vessel joined through a narrow hole */
const VS_r30phys6=[[300,75],[320,80],[360,40],[400,100],[288,72],[400,25]];
const W_r30phys6_vessel=(p,x)=>{ const [a,b]=VS_r30phys6[p.i], s=Math.round(Math.sqrt(a/b)); return V3_r30phys6(qd(x,Q(s)),[[qd(x,Q(a/b)),'the warmths are used without the root'],[qm(x,Q(s)),'the ratio is turned over, the cold vessel taken to read higher'],[x,'the pressures are taken as equal, as in a crowd'],[qd(x,Q(2*s)),'the root is halved again']]); };
T('30·phys6.vessel','30·phys6','kilopascals','kilopascals','the free-path-number technique',
  q=>{ const i=pk([0,1,2,3,4,5].filter(i=>{ const [a,b]=VS_r30phys6[i], r=qd(q.v,Q(Math.round(Math.sqrt(a/b)))); return nice(r)&&OK_r30phys6(r)&&W_r30phys6_vessel({i},q.v).length===3; })); return i==null?null:{i}; },
  p=>{ const [a,b]=VS_r30phys6[p.i]; return 'that is the reading of a gauge at '+a+' kelvin joined to a vessel held at '+b+' kelvin by a hole narrow beside the free path, so the two settle at pressures in the ratio of the roots of their warmths: find the vessel’s pressure in kilopascals'; },
  (p,x)=>{ const [a,b]=VS_r30phys6[p.i]; return qd(x,Q(Math.round(Math.sqrt(a/b)))); },W_r30phys6_vessel);
/* turning-time: a dye's glow life to the molecule's turning time, from the kept polarisation r: 0.40/r = 1 + τ_glow/τ_turn */
const TT_r30phys6=[{r:'0.32',k:Q(4)},{r:'0.30',k:Q(3)},{r:'0.36',k:Q(9)},{r:'0.24',k:Q(3,2)},{r:'0.35',k:Q(7)},{r:'0.20',k:Q(1)}].filter(c=>c.k.p!==c.k.q);
const W_r30phys6_turn=(p,x)=>{ const k=TT_r30phys6[p.i].k, R=qa(Q(1),qd(Q(1),k)); return V3_r30phys6(qm(x,k),[[qd(x,k),'glow time over turning time is turned over'],[qd(x,R),'the 1 is not taken off 0.40/r'],[qm(x,R),'0.40/r is used as the factor itself'],[qm(x,qa(k,Q(1))),'the 1 is added, not taken off']]); };
T('30·phys6.turn','30·phys6','nanoseconds','nanoseconds','the turning-time technique',
  q=>{ const i=pk(TT_r30phys6.map((c,i)=>i).filter(i=>{ const r=qm(q.v,TT_r30phys6[i].k); return nice(r)&&OK_r30phys6(r)&&qf(q.v)<=100&&W_r30phys6_turn({i},q.v).length===3; })); return i==null?null:{i}; },
  p=>'that is how long a dye tag on a molecule in water glows; its glow keeps a polarisation of '+TT_r30phys6[p.i].r+', where a molecule that never turned would keep 0.40, and 0.40/r = 1 + glow time ÷ turning time: find the turning time in nanoseconds',
  (p,x)=>qm(x,TT_r30phys6[p.i].k),W_r30phys6_turn);
//@src
S('30·phys6.s_pump','30·phys6','litres a second','a vacuum pump’s speed',()=>{ const n=pk([150,200,300,500,600,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate of a vacuum pump at '+AT()+': it removes '+n.toLocaleString('en-US')+' litres a second.'}; });
S('30·phys6.s_glow','30·phys6','nanoseconds','a dye’s glow life',()=>{ const n=pk([2,3,4,5,8,10]), w=pk(WHO); return {v:Q(n),story:w+' looks up a glowing dye at '+AT()+': it glows for '+n+' nanoseconds.'}; });
