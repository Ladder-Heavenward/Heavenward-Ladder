/* 24·cvl2 How Far Does a Released Gas or Waste Travel? (civil engineering, rung 24). Techniques: liquid-leak, gas-leak, pool,
   oxygen-sag, steady-plume, plume-rise, puff, line-source. Numbers only from the page: a liquid leak goes as √h; a choked gas leak goes
   in step with the inside pressure (choked while the outside is below about 0.53 of the inside, 1 bar outside); a pool loses the
   carry-off speed (0.005 m/s) times its area times the vapour's density at the surface; D′ = k₁L − k₂D, at the outfall
   0.3 × 10 − 0.5 × 1; the rise Δh = 1.6F^(1/3)x^(2/3)/u added to the chimney; a puff's peak falls as the product of three widths,
   a steady plume's as two, a road's as one (σ_z fourfold, a quarter). Depths, pressures, vapour densities, lifts, distances and rates
   other than the page's are made-up cases; cubes are chosen so the roots come out exact.
   New unit: kilograms a second (shared with 24·chem3), a mass leaving a source each second; led in from the pool and out to kilograms
   by the puff link.
   No link: the leak rates themselves need √(2gh) and π; the choked-rate root and the not-choked formula are not exact; the sag's worst
   point t_c needs a log; plume and road values carry π and √(2π) and e to a power. */
//@nl
const W_r24cvl2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* oxygen-sag: the gap grows at the outfall at k₁L₀ − k₂D₀ */
nl('24·cvl2.sag',{cite:'the oxygen-sag technique',mk:()=>{ const c=pick([[Q(3,10),'0.3',Q(1,2),'0.5',1],[Q(1,4),'0.25',Q(1,2),'0.5',2],[Q(1,5),'0.2',Q(2,5),'0.4',1],[Q(3,10),'0.3',Q(1,2),'0.5',2]]); return {k1:c[0],t1:c[1],k2:c[2],t2:c[3],D:c[4]}; },
  say:(p,x,nm)=>'treated water let into a river still needs '+nm+' mg of oxygen a litre to break down, used at a share '+p.t1+' a day, and the river is already '+p.D+' mg/L short of full, air dissolving back at a share '+p.t2+' of the gap a day; give how fast the gap grows at the outfall, D′ = k₁L − k₂D, in mg/L a day',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(100))) return null; const r=qsub(qm(p.k1,x),qm(p.k2,Q(p.D))); return qpos(r)?r:null; },
  w:(x,p)=>W_r24cvl2(qsub(qm(p.k1,x),qm(p.k2,Q(p.D))),[['the air let back in is left out',qm(p.k1,x)],['the air let back in is added',qa(qm(p.k1,x),qm(p.k2,Q(p.D)))],['the two shares are swapped',qsub(qm(p.k2,x),qm(p.k1,Q(p.D)))]]),
  ln:(x,p,r)=>p.t1+' × '+qs(x)+' − '+p.t2+' × '+p.D+' = '+r});
/* puff: the peak falls as the product of the three widths */
nl('24·cvl2.puff',{cite:'the puff technique',mk:()=>pick([{a:2,b:2,c:2,t:'all three of its widths have doubled'},{a:2,b:2,c:1,t:'its widths along and across the wind have doubled and its height has not grown'},{a:3,b:2,c:2,t:'its width along the wind has tripled and the other two have doubled'},{a:2,b:1,c:1,t:'only its width along the wind has doubled'}]),
  say:(p,x,nm)=>'a puff of gas let out all at once has a peak of '+nm+' mg a cubic metre at its middle; further downwind '+p.t+'; give its new peak in mg a cubic metre',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qd(x,Q(p.a*p.b*p.c)):null,
  w:(x,p)=>W_r24cvl2(qd(x,Q(p.a*p.b*p.c)),[['only the two widths of a steady plume are counted',qd(x,Q(p.a*p.b))],['only one width is counted, as for a road',qd(x,Q(p.a))],['the growths are added, not multiplied',qd(x,Q(p.a+p.b+p.c))],['the peak is taken to stay the same, the mass being fixed',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.a+' × '+p.b+' × '+p.c+') = '+r});
/* line-source: beside a road the ground value falls as one over σ_z alone */
nl('24·cvl2.road',{cite:'the line-source technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'the air beside a long straight road, the wind across it, holds '+nm+' µg of a gas a cubic metre at ground level; further out the plume’s height σ_z is '+p.k+' times as great; give the value there in µg a cubic metre',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r24cvl2(qd(x,Q(p.k)),[['both widths of a single source are counted',qd(x,Q(p.k*p.k))],['the value is taken to grow with the width',qm(x,Q(p.k))],['three widths of a puff are counted',qd(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('24·cvl2.counts','24·cvl2','oxygen demands, peaks and road values',()=>pick([pick([10,12,8,20,6]),pick([32,64,96,120,320,480]),pick([33,24,36,48,60])]));
//@st
SING['kilograms a second']='kilogram a second';
const SI_r24cvl2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24cvl2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24cvl2(v);
const V_r24cvl2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24cvl2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* liquid-leak: the rate goes as the root of the depth above the hole */
T('24·cvl2.liquid','24·cvl2','kilograms a second','kilograms a second','the liquid-leak technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<0.1) return null; const o=pk([[4,1,2,1],[9,4,3,2],[9,1,3,1],[16,9,4,3],[16,4,4,2]].filter(([a,b,ra,rb])=>OK_r24cvl2(qm(q.v,Q(rb,ra))))); return o?{a:o[0],b:o[1],ra:o[2],rb:o[3]}:null; },
  p=>'that is the rate water leaves a hole in the side of a tank when the surface stands '+p.a+' m above the hole; the rate goes as √(2gh), so as the root of the depth: find the rate once the surface has fallen to '+p.b+' m above the hole, in kilograms a second',
  (p,x)=>qm(x,Q(p.rb,p.ra)),
  (p,x)=>V_r24cvl2(qm(x,Q(p.rb,p.ra)),[[qm(x,Q(p.b,p.a)),'the rate is taken to go as the depth'],[x,'the tank is taken to leak at its starting rate till empty'],[qm(x,Q(p.ra,p.rb)),'the ratio is put the wrong way up']]));
/* gas-leak: a choked leak goes in step with the inside pressure, whatever the outside */
T('24·cvl2.choked','24·cvl2','kilograms a second','kilograms a second','the gas-leak technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<0.001) return null; const o=pk([[10,5],[10,4],[8,4],[6,3],[12,4],[5,10],[4,8],[3,9]].filter(([a,b])=>OK_r24cvl2(qm(q.v,Q(b,a))))); return o?{a:o[0],b:o[1]}:null; },
  p=>'that is the rate compressed air leaks from a cylinder at '+p.a+' bar through a small hole into air at 1 bar, well below the choking ratio of about 0.53, so the leak is choked; find the rate when the cylinder is at '+p.b+' bar, still choked, in kilograms a second',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V_r24cvl2(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.b-1,p.a-1)),'the rate is set by the inside less the outside'],[x,'the rate is taken to stay the same'],[qm(x,Q(p.a,p.b)),'the pressures are put the wrong way up'],[qm(x,Q(p.b*p.b,p.a*p.a)),'the rate is taken to go as the pressure squared']]));
/* pool: a pool's area to the rate it evaporates, carry-off speed 0.005 m/s times area times vapour density */
T('24·cvl2.pool','24·cvl2','square metres','kilograms a second','the pool technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>2000) return null; const o=pk([[Q(2,5),'0.4'],[Q(1,5),'0.2'],[Q(4,5),'0.8'],[Q(1,2),'0.5']].filter(([d])=>OK_r24cvl2(qm(q.v,qm(d,Q(1,200)))))); return o?{d:o[0],t:o[1]}:null; },
  p=>'that is the area of a pool of spilled solvent; the air just above it is full of vapour at '+p.t+' kg a cubic metre, and a light breeze carries the vapour off at 0.005 m/s: find the rate the pool evaporates, carry-off speed times area times vapour density, in kilograms a second',
  (p,x)=>qm(x,qm(p.d,Q(1,200))),
  (p,x)=>V_r24cvl2(qm(x,qm(p.d,Q(1,200))),[[qm(x,p.d),'the carry-off speed is left out'],[qm(x,Q(1,200)),'the vapour’s density is left out'],[qd(qm(x,Q(1,200)),p.d),'the density is divided, not multiplied']]));
/* puff: a release lasting a short time as one puff of its rate times its time */
T('24·cvl2.release','24·cvl2','kilograms a second','kilograms','the puff technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<0.01) return null; const t=pk([5,10,20,30,60].filter(t=>OK_r24cvl2(qm(q.v,Q(t)))&&qf(qm(q.v,Q(t)))<=5000)); return t?{t}:null; },
  p=>'that is the rate gas leaves a broken valve, which is shut '+p.t+' seconds later, so the gas drifts off as one puff: find the puff’s mass in kilograms',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r24cvl2(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the rate is divided by the time'],[qm(x,Q(p.t*60)),'the seconds are taken as minutes'],[qm(x,Q(2*p.t)),'the mass is doubled for the mirror at the ground']]));
/* plume-rise: a chimney's height to the height the plume formula uses, adding Δh = 1.6F^(1/3)x^(2/3)/u */
T('24·cvl2.rise','24·cvl2','metres','metres','the plume-rise technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<10||qf(q.v)>300) return null; const o=pk([[27,3,343,49,5],[27,3,216,36,4],[8,2,1000,100,5],[64,4,125,25,4],[27,3,512,64,8],[8,2,343,49,4]].filter(([F,f,x,s,u])=>OK_r24cvl2(qa(q.v,Q(8*f*s,5*u))))); return o?{F:o[0],f:o[1],x:o[2],s:o[3],u:o[4]}:null; },
  p=>'that is the height of a chimney whose warm gas has lift F = '+p.F+' m⁴/s³, so F^(1/3) = '+p.f+'; in a wind of '+p.u+' m/s the gas rises 1.6F^(1/3)x^(2/3)/u by '+p.x+' m downwind, where x^(2/3) = '+p.s+' and the rise levels off: find the height the plume formula uses, in metres',
  (p,x)=>qa(x,Q(8*p.f*p.s,5*p.u)),
  (p,x)=>V_r24cvl2(qa(x,Q(8*p.f*p.s,5*p.u)),[[Q(8*p.f*p.s,5*p.u),'the rise is given alone, without the chimney'],[x,'the chimney’s height is used without the rise'],[qa(x,Q(8*p.f*p.s*p.u,5)),'the wind is multiplied in, not divided'],[qa(x,Q(8*p.F*p.s,5*p.u)),'the lift is used without its cube root']]),{par:1});
//@src
S('24·cvl2.s_leak','24·cvl2','kilograms a second','a leak from a tank',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' works out the rate a damaged tank leaks at '+AT()+': '+n+' kilogram'+(n===1?'':'s')+' a second.'}; });
S('24·cvl2.s_stack','24·cvl2','metres','a chimney',()=>{ const n=pk([40,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' measures a works chimney at '+AT()+': it stands '+n+' metres tall.'}; });
