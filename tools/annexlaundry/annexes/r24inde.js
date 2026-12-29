/* 24·inde How Does Making Aluminium the Anode Grow Its Armour? (industrial engineering, rung 24). Techniques: ceiling, coverage,
   polishing, forming. Numbers only from the page: x′ = 0.5 − 0.01x, ceiling 50 µm; m′ = k(M − m), m = M(1 − e^(−kt)), 0.9M after
   ln 10 ÷ k; r′ = −0.1r from 0.8 µm, each halving 10 ln 2 minutes; r² = 400 + 1.96t on a 20 mm core. Other rates, masses, radii
   and the forming rate number (2 or 4 mm² an hour) are made-up cases.
   All techniques linked; times that come out as logs are given as (ln n) ÷ k, so the amounts asked stay exact. */
//@nl
const W_r24inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* ceiling: build b µm a minute less a share k of the layer, ceiling b ÷ k */
nl('24·inde.ceiling',{cite:'the ceiling technique',mk:()=>({k:pick([100,50,40,25,20,10])}),
  say:(p,x,nm)=>'an anodic oxide is built at '+nm+' µm a minute while the acid eats 1/'+p.k+' of the layer each minute, so x′ = b − kx; give the ceiling it closes on, in µm',
  f:(x,p)=>qpos(x)?qd(x,Q(1,p.k)):null,
  w:(x,p)=>W_r24inde(qd(x,Q(1,p.k)),[['the build is multiplied by the loss share',qm(x,Q(1,p.k))],['half the ceiling is given',qd(x,qm(Q(1,p.k),Q(2)))],['the build is left out, one over the share',qd(Q(1),Q(1,p.k))]]),
  ln:(x,p,r)=>'ceiling = b ÷ k = '+qs(x)+' ÷ 1/'+p.k+' = '+r});
/* coverage: m = M(1 − e^(−kt)), after (ln j) ÷ k the bare share is 1/j */
nl('24·inde.cover',{cite:'the coverage technique',mk:()=>({j:pick([2,4,10])}),
  say:(p,x,nm)=>'a phosphate layer grows only on the bare share of the steel, m′ = k(M − m) from nothing, with full cover at '+nm+' grams a square metre; give the grams a square metre after a time (ln '+p.j+') ÷ k',
  f:(x,p)=>qpos(x)&&x.p<=300?qm(x,Q(p.j-1,p.j)):null,
  w:(x,p)=>W_r24inde(qm(x,Q(p.j-1,p.j)),[['the bare share left is given, not the coat',qm(x,Q(1,p.j))],['full cover is taken as reached',x],['the bare share is taken off twice',qm(x,Q(p.j-2,p.j))],['the coat’s share is squared',qm(x,Q((p.j-1)*(p.j-1),p.j*p.j))]]),
  ln:(x,p,r)=>'M(1 − e^(−ln '+p.j+')) = '+qs(x)+' × (1 − 1/'+p.j+') = '+r});
/* forming: r² = r₀² + ct, so hours = ((r₀ + w)² − r₀²) ÷ c */
nl('24·inde.form',{cite:'the forming technique',mk:()=>({w:pick([1,2,5]),c:pick([2,4])}),
  say:(p,x,nm)=>'a nickel wall is plated at a fixed current on the outside of a core of radius '+nm+' mm, so the radius squared grows in a straight line, by '+p.c+' square millimetres an hour; give the hours to build a wall '+p.w+' mm thick',
  f:(x,p)=>{ const r=wh(x); if(!r||r<=0||r>60) return null; const t=Q(2*r*p.w+p.w*p.w,p.c); return t.p<=999?t:null; },
  w:(x,p)=>{ const r=wh(x); return W_r24inde(Q(2*r*p.w+p.w*p.w,p.c),[['the starting rate is kept all the way',Q(2*r*p.w,p.c)],['the core’s own radius squared is not taken off',Q((r+p.w)*(r+p.w),p.c)],['the core’s radius is left out',Q(p.w*p.w,p.c)]]); },
  ln:(x,p,r)=>'((' +qs(x)+' + '+p.w+')² − '+qs(x)+'²) ÷ '+p.c+' = '+r});
sd('24·inde.counts','24·inde','build rates in µm a minute, coat masses in grams a square metre and core radii in mm',()=>pick([pick([Q(1,2),Q(1),Q(3,2),Q(2)]),pick([2,3,4,5,6]),pick([10,15,20,25,30])]));
//@st
const SI_r24inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24inde=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24inde(v)&&qf(v)<=99999;
const V_r24inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24inde(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* polishing: micrometres of roughness to micrometres after 10 ln 2ⁿ minutes, r′ = −0.1r */
T('24·inde.polish','24·inde','micrometres','micrometres','the polishing technique',
  q=>{ const n=pk([1,2,3].filter(n=>qf(q.v)<=100&&OK_r24inde(qd(q.v,Q(Math.pow(2,n)))))); return n?{n}:null; },
  p=>'that is the roughness height of a steel surface hung as the anode in a polishing bath, where it falls at a rate of 0.1 of itself a minute, r′ = −0.1r: find the roughness after 10 ln '+Math.pow(2,p.n)+' minutes, in micrometres',
  (p,x)=>qd(x,Q(Math.pow(2,p.n))),
  (p,x)=>V_r24inde(qd(x,Q(Math.pow(2,p.n))),[[qd(x,Q(Math.pow(2,p.n-1))),'one halving is missed'],[qm(x,Q(Math.pow(2,p.n)-1,Math.pow(2,p.n))),'the roughness taken away is given, not what is left'],[qd(x,Q(Math.pow(2,p.n+1))),'one halving too many is taken'],[qd(x,Q(2*p.n+1)),'the roughness is taken to fall by the same depth in each equal time']]));
//@src
S('24·inde.s_rough','24·inde','micrometres','a ground fitting',()=>{ const n=pk([Q(4,5),Q(2,5),Q(8,5),Q(16,5),Q(6,5)]), w=pk(WHO); return {v:n,story:w+' measures the roughness of a ground steel fitting at '+AT()+': '+qs(n)+' micrometres high.'}; });
