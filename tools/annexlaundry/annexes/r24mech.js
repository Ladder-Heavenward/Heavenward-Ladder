/* 24·mech How Thick Must a Pressure Vessel Be? (mechanical engineering, rung 24). Techniques: pipe-rating, cabin-height, air-hall,
   stay, thick-wall, pre-squeeze. Numbers only from the page: p = 2St/D (S = 138 MPa); plastic rating 2S over one less than D/t (S = 8,
   D/t = 11 gives 1.6 MPa); skin pull (p_cabin − p_outside) r/t; fabric pull pr/2 a metre for part of a ball, pr for a tunnel; uplift
   p times the floor area; load on a stay p s²; bore pull p(b² + a²)/(b² − a²), 5p/3 for b = 2a; a shrunk pair with radii 1, √2 and 2
   at the best fit peaks at 9p/7. Other stresses, diameters, radii, spacings and halls are made-up cases.
   No link: the cabin-height change p Δz/H needs H = 7.3 km and gives no short exact numbers; snow depth and a dome's uplift need g
   and π. */
//@nl
const W_r24mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pipe-rating: a plastic pipe's rating from its diameter ratio alone, 2S/(D/t − 1) */
nl('24·mech.plastic',{cite:'the pipe-rating technique',mk:()=>({S:pick([8,10])}),
  say:(p,x,nm)=>'a plastic water pipe has a diameter ratio D/t of '+nm+' and its plastic is allowed '+p.S+' megapascals; the plastic-pipe standard measures to the middle of the wall: give its rating in megapascals, the same at every size',
  f:(x,p)=>{ const n=wh(x); if(!n||n<3||n>81) return null; const r=Q(2*p.S,n-1); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r24mech(Q(2*p.S,n-1),[['the ratio is used to the outside diameter, the one not taken off',Q(2*p.S,n)],['the 2 is left out',Q(p.S,n-1)],['one is added to the ratio, not taken off',Q(2*p.S,n+1)],['the ratio multiplies instead of divides',2*p.S*(n-1)]]); },
  ln:(x,p,r)=>'2 × '+p.S+' ÷ ('+qs(x)+' − 1) = '+r});
sd('24·mech.ratios','24·mech','diameter ratios of plastic pipe',()=>pick([5,6,9,11,13,17,21,33,41]));
//@st
const SI_r24mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24mech=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24mech(v);
const V_r24mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24mech(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pipe-rating: a steel wall's thickness in mm to its rating, p = 2St/D */
T('24·mech.rate','24·mech','millimetres','megapascals','the pipe-rating technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>25) return null; const c=pk([[138,60],[120,60],[100,50],[140,70],[120,100],[150,200],[138,100]].filter(([S,D])=>2*qf(q.v)<D&&OK_r24mech(qm(q.v,Q(2*S,D))))); return c?{S:c[0],D:c[1]}:null; },
  p=>'that is the wall of a steel pipe '+p.D+' mm in outside diameter, whose steel is allowed '+p.S+' megapascals; the wall holds twice the allowed stress times the wall over the outside diameter: find the pipe’s rating in megapascals',
  (p,x)=>qm(x,Q(2*p.S,p.D)),
  (p,x)=>V_r24mech(qm(x,Q(2*p.S,p.D)),[[qm(x,Q(p.S,p.D)),'the outside diameter is used as the radius, so the 2 is lost'],[qm(x,Q(4*p.S,p.D)),'the radius is taken as the diameter’s half twice over'],[qd(Q(p.S*p.D),qm(x,Q(2))),'the rating is turned round the wrong way'],[qm(x,Q(2*p.S)),'the diameter is left out']]));
/* cabin-height: the pressure difference across a skin to its pull, Δp r/t, kPa × m ÷ mm = MPa */
T('24·mech.cabin','24·mech','kilopascals','megapascals','the cabin-height technique',
  q=>{ if(qf(q.v)<5||qf(q.v)>100) return null; const c=pk([[Q(2),Q(1)],[Q(2),Q(2)],[Q(3),Q(2)],[Q(2),Q(3,2)],[Q(3),Q(5,2)],[Q(5,2),Q(2)]].filter(([r,t])=>OK_r24mech(qd(qm(q.v,r),t)))); return c?{r:c[0],t:c[1]}:null; },
  p=>'that is how far the cabin air of a round pressurised body stands above the outside air; the body is '+qs(p.r)+' m in radius with a skin '+qs(p.t)+' mm thick, and the skin is pulled round the body the difference times the radius over the thickness: find that pull in megapascals',
  (p,x)=>qd(qm(x,p.r),p.t),
  (p,x)=>V_r24mech(qd(qm(x,p.r),p.t),[[qd(qm(x,p.r),qm(p.t,Q(2))),'the ball’s pull pr/2t is used for a round body’s length'],[qd(qm(x,p.t),p.r),'the radius and the thickness are swapped'],[qd(qm(x,p.r),qm(p.t,Q(1000))),'the kilopascals are taken as megapascals'],[qm(x,p.r),'the thickness is left out']]));
/* air-hall: the inside pressure to the fabric's pull a metre, pr/2 for part of a ball, pr for a tunnel */
T('24·mech.hall','24·mech','kilopascals','kilonewtons a metre','the air-hall technique',
  q=>{ if(qf(q.v)>2) return null; const c=pk([10,15,20,25,30,40].map(r=>[r,pk([['part of a ball',2],['a tunnel',1]])]).filter(([r,s])=>OK_r24mech(qm(q.v,Q(r,s[1]))))); return c?{r:c[0],sh:c[1][0],k:c[1][1]}:null; },
  p=>'that is how far the air inside a fabric hall is held above the air outside, and the hall is shaped as '+p.sh+' of radius '+p.r+' m; the fabric has no thickness worth counting, so its pull is counted a metre of skin: find it in kilonewtons a metre',
  (p,x)=>qm(x,Q(p.r,p.k)),
  (p,x)=>V_r24mech(qm(x,Q(p.r,p.k)),[[qm(x,Q(p.r,p.k===2?1:2)),'the other shape’s rule is used'],[qm(x,Q(2*p.r)),'the whole ring’s length is counted, not a metre of it'],[qm(x,Q(p.r,2*p.k)),'the pull is halved once more'],[qm(x,Q(p.r*p.r,p.k)),'the radius is squared, as for the push on the cut'],[qd(x,Q(p.r)),'the pressure is divided by the radius']]));
/* air-hall: the inside pressure to the hold-down round a tunnel hall, p times the floor area */
T('24·mech.lift','24·mech','kilopascals','kilonewtons','the air-hall technique',
  q=>{ if(qf(q.v)>2) return null; const c=pk([[40,30],[60,30],[50,20],[36,18],[80,40]].filter(([L,W])=>OK_r24mech(qm(q.v,Q(L*W))))); return c?{L:c[0],W:c[1]}:null; },
  p=>'that is how far the air inside a tunnel-shaped air hall is held above the air outside, and its floor is '+p.L+' m by '+p.W+' m; the anchors round the edge hold down the pressure times the floor area, the fabric’s small weight left aside: find the hold-down in kilonewtons',
  (p,x)=>qm(x,Q(p.L*p.W)),
  (p,x)=>V_r24mech(qm(x,Q(p.L*p.W)),[[qm(x,Q(2*(p.L+p.W))),'the edge’s length is used, not the floor’s area'],[qm(x,Q(p.L*p.W,2)),'the hold-down is halved, as for the fabric’s pull'],[qm(x,Q(p.L*p.W*1000)),'the kilopascals are taken as pascals the wrong way']]));
/* stay: the pressure to the load on one stay, p s², in kilonewtons (MPa × mm² = N) */
T('24·mech.stay','24·mech','megapascals','kilonewtons','the stay technique',
  q=>{ if(qf(q.v)>3) return null; const s=pk([80,100,120,125,150].filter(s=>OK_r24mech(qm(q.v,Q(s*s,1000))))); return s?{s}:null; },
  p=>'that is the pressure on a flat firebox wall tied to the facing wall by stays '+p.s+' mm apart each way, and each stay carries the pressure on its own square patch: find the load on one stay in kilonewtons',
  (p,x)=>qm(x,Q(p.s*p.s,1000)),
  (p,x)=>V_r24mech(qm(x,Q(p.s*p.s,1000)),[[qm(x,Q(p.s,1000)),'the spacing is not squared'],[qm(x,Q(p.s*p.s,4000)),'the patch is taken as half the spacing each way'],[qm(x,Q(p.s*p.s,1000000)),'the newtons are turned into kilonewtons twice'],[qm(x,Q(p.s*p.s,500)),'the load is counted on both facing walls'],[qm(x,Q(p.s*p.s,2000)),'the patch is halved, as if each stay shared it with a neighbour']]));
/* thick-wall: the bore pressure to the round pull at the bore, p(b² + a²)/(b² − a²), b = k a */
T('24·mech.bore','24·mech','megapascals','megapascals round the wall','the thick-wall technique',
  q=>{ if(qf(q.v)>800) return null; const c=pk([[2,1],[3,1],[3,2],[5,3],[4,3],[5,2]].filter(([m,n])=>OK_r24mech(qm(q.v,Q(m*m+n*n,m*m-n*n))))); return c?{m:c[0],n:c[1]}:null; },
  p=>'that is the pressure in the bore of a long thick cylinder with flat ends whose outside radius is '+(p.n===1?p.m+' times':p.m+'/'+p.n+' of')+' its bore radius; at the bore the round pull is p(b² + a²)/(b² − a²): find it in megapascals',
  (p,x)=>qm(x,Q(p.m*p.m+p.n*p.n,p.m*p.m-p.n*p.n)),
  (p,x)=>V_r24mech(qm(x,Q(p.m*p.m+p.n*p.n,p.m*p.m-p.n*p.n)),[[qm(x,Q(p.n,p.m-p.n)),'the thin-wall pull pr/t is used with the bore radius'],[qm(x,Q(2*p.n*p.n,p.m*p.m-p.n*p.n)),'the round pull at the outside is given'],[qm(x,Q(p.m*p.m-p.n*p.n,p.m*p.m+p.n*p.n)),'the fraction is turned upside down, below p']]));
/* pre-squeeze: a shrunk pair of radii 1, √2 and 2 at the fit q = 2p/21 peaks at 9p/7 */
T('24·mech.shrunk','24·mech','megapascals','megapascals round the wall','the pre-squeeze technique',
  q=>OK_r24mech(qm(q.v,Q(9,7)))&&qf(q.v)<=800?{}:null,
  ()=>'that is the working pressure in a cylinder built as a shrunk pair, radii 1 at the bore, √2 at the join and 2 outside, shrunk at the fit that makes the two tubes’ peaks equal, 5p/3 − 4q = p + 3q: find the peak round pull in megapascals',
  (p,x)=>qm(x,Q(9,7)),
  (p,x)=>V_r24mech(qm(x,Q(9,7)),[[qm(x,Q(5,3)),'the one-piece wall’s bore pull is given'],[qm(x,Q(2,21)),'the fit q is given, not the peak'],[x,'the squeeze is taken to bring the peak down to the pressure'],[qm(x,Q(31,21)),'the fit is counted only half at the bore']]));
//@src
S('24·mech.s_jet','24·mech','megapascals','a cutting-jet pump',()=>{ const n=pk([210,280,350,420]), w=pk(WHO); return {v:Q(n),story:w+' sizes the cylinder of a water-jet cutter’s pump at '+AT()+': it works at '+n+' megapascals.'}; });
S('24·mech.s_hall','24·mech','kilopascals','an air hall over tennis courts',()=>{ const n=pk([Q(1,4),Q(1,5),Q(3,10),Q(2,5)]), w=pk(WHO); return {v:n,story:w+' reads the gauge of an air hall over tennis courts at '+AT()+': the fans hold the air '+qs(qm(n,Q(1000)))+' pascals above outside.'}; });
S('24·mech.s_tunnel','24·mech','kilopascals','a tunnel-shaped air hall',()=>{ const n=pk([Q(1,4),Q(1,5),Q(3,10),Q(1,2)]), w=pk(WHO); return {v:n,story:w+' checks the fans of a tunnel-shaped air hall over a pool at '+AT()+': they hold the air '+qs(qm(n,Q(1000)))+' pascals above outside.'}; });
S('24·mech.s_boiler','24·mech','megapascals','a locomotive boiler',()=>{ const n=pk([Q(7,5),Q(1),Q(3,2),Q(6,5)]), w=pk(WHO); return {v:n,story:w+' reads the boiler gauge of a small steam locomotive at '+AT()+': '+(n.q===1?n.p:n.p/n.q)+' megapascals.'}; });
S('24·mech.s_rail','24·mech','megapascals','a diesel engine’s fuel pipe',()=>{ const n=pk([140,175,210,280]), w=pk(WHO); return {v:Q(n),story:w+' checks the high-pressure fuel pipe of a diesel engine at '+AT()+': it carries fuel at '+n+' megapascals.'}; });
S('24·mech.s_wall','24·mech','millimetres','a pipe wall',()=>{ const n=pk([3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' measures the wall of a steel pipe at '+AT()+': it is '+n+' mm thick.'}; });
