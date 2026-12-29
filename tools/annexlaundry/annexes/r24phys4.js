/* 24·phys4 How Does a Laser Turn Pumping Into a Pulse? (physics, rung 24). Techniques: pushed-glow, ring-down, threshold,
   store-and-release, peak-power, spread-number.
   Numbers from the page: mirrors 0.5 m apart reflecting all but 10⁻⁴, keeping time L/(c(1 − R)) ≈ 16.7 μs; output a straight line
   in the pump, slope share 0.30, threshold 1.33 W; best output mirror T = √(g₀L) − L; 0.10 J in 10⁻⁸ s is 10⁷ W; a smooth round beam
   is about twice its average fluence at the centre, area ≥ 2E/limit (2 × 0.10/20 = 0.01 cm²). Other mirror losses, pumps, gains
   and pulse lengths are made-up cases.
   No link: the pushed-glow ratio 1/(e^(hf/kT) − 1) and the store-and-release peak Nᵢ − N_th − N_th ln(Nᵢ/N_th) come out as powers
   of e and logs that are not exact; the spread-number answers carry π. */
//@nl
const W_r24phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r24phys4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* threshold: output = slope share × (pump − threshold) */
nl('24·phys4.above',{cite:'the threshold technique',mk:()=>{ const c=pick([[1,1,4],[2,3,10],[1,1,2],[2,2,5],[3,1,4]]); return {t:c[0],a:c[1],b:c[2]}; },
  say:(p,x,nm)=>'a laser’s threshold is '+p.t+' watt'+(p.t===1?'':'s')+' of pump, and above it the output climbs as a straight line with a slope share of '+p.a+'/'+p.b+'; give the output in watts for a pump of '+nm+' watts',
  f:(x,p)=>x.p>p.t*x.q&&x.p<=60*x.q?G_r24phys4(qm(qa(x,Q(-p.t)),Q(p.a,p.b))):null,
  w:(x,p)=>W_r24phys4(qm(qa(x,Q(-p.t)),Q(p.a,p.b)),[['the threshold is forgotten',qm(x,Q(p.a,p.b))],['the slope share is forgotten',qa(x,Q(-p.t))],['the threshold is added, not taken off',qm(qa(x,Q(p.t)),Q(p.a,p.b))]]),
  ln:(x,p,r)=>'output = '+p.a+'/'+p.b+' × ('+qs(x)+' − '+p.t+') = '+r});
/* threshold: the output mirror that gives most, T = √(g₀L) − L, in percent */
nl('24·phys4.mirror',{cite:'the threshold technique',mk:()=>({l:pick([1,2,3])}),
  say:(p,x,nm)=>'a laser’s medium gives '+nm+' percent of gain a pass at low light and the inside loss is '+p.l+' percent; give in percent how much the output mirror should let through to give most light, √(g₀L) − L',
  f:(x,p)=>{ const g=wh(x); if(g===null||g<1||g>200) return null; const s=Math.round(Math.sqrt(g*p.l)); return s*s===g*p.l&&s>p.l?Q(s-p.l):null; },
  w:(x,p)=>{ const g=wh(x), s=Math.round(Math.sqrt(g*p.l)); return W_r24phys4(Q(s-p.l),[['the inside loss is not taken off the root',Q(s)],['the gain less the loss is given, with no root',Q(g-p.l)],['half the gain less the loss is given',Q(g-p.l,2)],['the loss is taken off twice',Q(s-2*p.l)]]); },
  ln:(x,p,r)=>'T = √('+qs(x)+' × '+p.l+') − '+p.l+' = '+Math.round(Math.sqrt(wh(x)*p.l))+' − '+p.l+' = '+r});
/* peak-power: the least beam area on a mirror, 2E over its damage limit */
nl('24·phys4.spot',{cite:'the peak-power technique',mk:()=>({L:pick([5,10,20,40])}),
  say:(p,x,nm)=>'a pulse of '+nm+' joules crosses a mirror whose damage limit is '+p.L+' joules a square centimetre, and a smooth round beam is about twice its average at the centre; give the least area the beam may have on that mirror, in square centimetres',
  f:(x,p)=>x.p>0&&x.p<=100*x.q?G_r24phys4(qm(x,Q(2,p.L))):null,
  w:(x,p)=>W_r24phys4(qm(x,Q(2,p.L)),[['the centre is taken at the average',qm(x,Q(1,p.L))],['the twice is squared, as for an area',qm(x,Q(4,p.L))],['the limit is divided by twice the energy',qd(Q(p.L),qm(x,Q(2)))],['the energy is multiplied by the limit',qm(x,Q(2*p.L))]]),
  ln:(x,p,r)=>'area ≥ 2E/limit = 2 × '+qs(x)+'/'+p.L+' = '+r});
sd('24·phys4.figures','24·phys4','pumps, gains and pulse energies',()=>pick([pick([2,3,4,5,6,8]),pick([8,9,12,16,18,25,27]),pick([Q(1,10),Q(1,2),1,2,5])]));
//@st
const SI_r24phys4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24phys4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24phys4(v);
const V_r24phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24phys4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r24phys4=v=>v.p/v.q;
/* ring-down: a mirror gap in metres to the keeping time in microseconds, L/(c(1 − R)) = L × n/300 for a loss of one part in n */
const WR_r24phys4=(x,n)=>V_r24phys4(qm(x,Q(n,300)),[[qm(x,Q(2*n,300)),'the loss of one mirror only is counted on each round trip'],[qm(x,Q(n,600)),'a round trip is taken to last L/c, not 2L/c'],[qm(x,Q(n,100)),'light is taken to go 100 million metres a second']]);
T('24·phys4.ring','24·phys4','metres','microseconds','the ring-down technique',
  q=>{ if(F_r24phys4(q.v)>30) return null; const n=pk([100,500,1000,2000,5000,10000].filter(n=>OK_r24phys4(qm(q.v,Q(n,300)))&&WR_r24phys4(q.v,n).length===3)); return n?{n}:null; },
  p=>'that is the gap between two mirrors that each reflect all but one part in '+p.n.toLocaleString('en-US')+' of the light; light trapped between them fades with keeping time L/(c(1 − R)), c being 300 million metres a second: find the keeping time in microseconds',
  (p,x)=>qm(x,Q(p.n,300)),
  (p,x)=>WR_r24phys4(x,p.n));
/* peak-power: a pulse's energy over its length */
const LN_r24phys4=[[10,'10 nanoseconds'],[20,'20 nanoseconds'],[50,'50 nanoseconds'],[100,'100 nanoseconds'],[1000,'1 microsecond'],[10000,'10 microseconds']];
const WW_r24phys4=(x,t)=>V_r24phys4(qm(x,Q(1000000000,t)),[[qm(x,Q(1000000,t)),'nanoseconds are taken as microseconds'],[qm(x,Q(2000000000,t)),'the peak is doubled, as the fluence at the centre of the beam is'],[qm(x,Q(500000000,t)),'half the energy is taken to come before the peak and left out']]);
T('24·phys4.pulse','24·phys4','joules','watts','the peak-power technique',
  (q,c)=>{ if(F_r24phys4(q.v)>100) return null; const t=pk(LN_r24phys4.filter(([t])=>OK_r24phys4(qm(q.v,Q(1000000000,t)))&&WW_r24phys4(q.v,t).length===3)); return t?{t:t[0],w:t[1]}:null; },
  p=>'that is the energy of one pulse from a marking laser, let go in '+p.w+'; its peak power is its energy over its length: find the peak power in watts',
  (p,x)=>qm(x,Q(1000000000,p.t)),
  (p,x)=>WW_r24phys4(x,p.t));
//@src
S('24·phys4.s_cell','24·phys4','metres','a cell between two mirrors',()=>{ const n=pk([Q(1,2),Q(1),Q(2),Q(1,4)]), w=pk(WHO); return {v:n,story:w+' sets two mirrors facing each other to test a gas at '+AT()+': they are '+qs(n)+' m apart.'}; });
S('24·phys4.s_pulse','24·phys4','joules','a marking laser’s pulse',()=>{ const n=pk([Q(1,10),Q(1,5),Q(1,2),Q(1),Q(2)]), w=pk(WHO); return {v:n,story:w+' reads a marking laser’s sheet at '+AT()+': each pulse carries '+qs(n)+' joules.'}; });
