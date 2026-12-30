/* 33·phys4 When Does a Smooth Flow Break Up, and How Does It Churn? (fluids, rung 33). Techniques: growth-rate, bead,
   stirring-number, clump-number, model-swirl, turning-reach, flutter-push, closing. Numbers only from the page: the fastest bead
   ripple about 9 radii long; Ra = gβΔT d³/(νκ), so Ra goes as the depth cubed; Q = sκ/(πGΣ); the dip at a swirl’s middle ρv_max²,
   air 1.2 kg a cubic metre (15 m/s gives 270 Pa); the turning reach R = √(gH)/f (f = 2 a second in the tank, 10⁻⁴ for the ocean),
   one third of the released height energy left in the current; the flutter push −ρ times the average of u′w′ (0.09 m²/s² gives
   0.11 Pa); ν_t = 0.09k²/ε. Stream radii, speeds and changes to a disc are made-up cases.
   No link: growth-rate (the cutoff and fastest ripple need 2π and √3), closing (ν_t = 0.09k²/ε lands on denominators past twelve
   for the page’s cases, and its m²/s has no unit in the web). */
//@nl
const W_r33phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stirring-number: Ra goes as d³, so a layer k times as deep at the same ΔT has k³ times the stirring number */
nl('33·phys4.stir',{cite:'the stirring-number technique',mk:()=>({}),
  say:(p,x,nm)=>'a layer of oil warmed from below has stirring number Ra = gβΔT d³/(νκ); a second layer of the same oil and the same ΔT is '+nm+' times as deep: give how many times larger its stirring number is',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return n?W_r33phys4(Q(n*n*n),[['the depth is taken to count once',x],['the depth is squared, not cubed',Q(n*n)],['the depth is taken to enter three times over, added',Q(3*n)],['the depth is taken to the fourth power',Q(n*n*n*n)]]):[]; },
  ln:(x,p,r)=>'Ra ∝ d³: '+qs(x)+'³ = '+r});
/* clump-number: Q = sκ/(πGΣ), with the random speed times a and the surface density times b */
nl('33·phys4.clump',{cite:'the clump-number technique',mk:()=>pick([{a:2,b:1},{a:1,b:2},{a:2,b:3},{a:3,b:2},{a:1,b:3},{a:3,b:4}]),
  say:(p,x,nm)=>'a thin turning disc has clump number Q = sκ/(πGΣ) = '+nm+'; a second disc turns at the same κ, with '+(p.a===1?'the same random speed':p.a+' times the random speed s')+' and '+(p.b===1?'the same surface density':p.b+' times the surface density Σ')+': give its Q',
  f:(x,p)=>x.p>0?qm(x,Q(p.a,p.b)):null,
  w:(x,p)=>W_r33phys4(qm(x,Q(p.a,p.b)),[['the density is taken to multiply Q',qm(x,Q(p.a*p.b))],['the speed and the density are swapped',qm(x,Q(p.b,p.a))],['only the change of speed is used',qm(x,Q(p.a))],['the speed is taken to enter squared',qm(x,Q(p.a*p.a,p.b))],['the two factors are added, not set one over the other',qm(x,Q(p.a+p.b))]]),
  ln:(x,p,r)=>'Q ∝ s/Σ: '+qs(x)+' · '+p.a+' ÷ '+p.b+' = '+r});
/* turning-reach: a third of the height energy released stays in the current along the front */
nl('33·phys4.third',{cite:'the turning-reach technique',mk:()=>({}),
  say:(p,x,nm)=>'a step of water on a turning layer settles to a balanced front and gives up '+nm+' units of height energy for each length of front; give how much stays in the current along the front',
  f:x=>x.p>0?qm(x,Q(1,3)):null,
  w:x=>W_r33phys4(qm(x,Q(1,3)),[['the share that leaves as waves is given',qm(x,Q(2,3))],['the energy is taken to split evenly',qm(x,Q(1,2))],['all of it is taken to stay in the current',x],['the share is taken as a third of the waves’ share',qm(x,Q(2,9))]]),
  ln:(x,p,r)=>'current: (½gη₀²R) ÷ (³⁄₂gη₀²R) = 1/3 of '+qs(x)+' = '+r});
/* flutter-push: the push on each square metre, −ρ times the average of u′w′, with air at 6/5 kg a cubic metre */
nl('33·phys4.push',{cite:'the flutter-push technique',mk:()=>({}),
  say:(p,x,nm)=>'fast readings of a wind give the average of u′w′ as −'+nm+' m²/s², gusts coming down carrying fast air down; with air at 1.2 kg a cubic metre, give the push on each square metre of ground, in pascals',
  f:x=>x.p>0?qm(x,Q(6,5)):null,
  w:x=>W_r33phys4(qm(x,Q(6,5)),[['the density is left out',x],['the reading is divided by the density',qd(x,Q(6,5))],['the product of the averages UW is taken, and its flutter part dropped',null],['the density is doubled, as for both flutters',qm(x,Q(12,5))],['the push is halved, as if it were an energy',qm(x,Q(3,5))]]),
  ln:(x,p,r)=>'τ = 1.2 × '+qs(x)+' = '+r});
sd('33·phys4.seed','33·phys4','depths, clump numbers and energies',()=>pick([pick([2,3,4,5]),pick([1,Q(3,2),2,Q(9,5),3,6,9]),pick([Q(1,2),Q(5,6),Q(5,4),Q(5,2),5,10])]));
//@st
const OK_r33phys4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const T=BigInt(10);
  for(const E of [-12,-9,-6,-3,0,3,6,9,12]){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r33phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33phys4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bead: millimetres of a stream’s radius to the fastest-growing ripple’s length, about 9 radii */
const BW_r33phys4=x=>V_r33phys4(qm(x,Q(9)),[[x,'the drops are taken to come one radius apart'],[qm(x,Q(18)),'nine diameters are taken'],[qm(x,Q(2)),'the stream is taken to break at its own width'],[qm(x,Q(9,2)),'the radius is halved, read as a diameter']]);
T('33·phys4.bead','33·phys4','millimetres','millimetres','the bead technique',
  q=>q.v.p>0&&q.v.p<=20*q.v.q&&OK_r33phys4(qm(q.v,Q(9)))&&BW_r33phys4(q.v).length===3?{}:null,
  ()=>'that is the radius of a thin smooth stream from a tap; ripples longer than its rim 2πR lower its area and grow, and the fastest is about 9 radii long, one drop to each: find that ripple’s length in millimetres',
  (p,x)=>qm(x,Q(9)),
  (p,x)=>BW_r33phys4(x));
/* model-swirl: metres a second of the fastest wind to the pressure dip at the middle, ρv_max² with air at 1.2 kg a cubic metre */
const DW_r33phys4=x=>{ const v=qm(x,x); return V_r33phys4(qm(Q(6,5),v),[[qm(Q(3,5),v),'only the free swirl’s half is counted, the core left out'],[qm(Q(6,5),x),'the speed is not squared'],[v,'the density is left out'],[qm(Q(12,5),v),'both halves are doubled']]); };
T('33·phys4.dip','33·phys4','metres a second','kilopascals','the model-swirl technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p>60*q.v.q) return null; const v=qm(Q(6,5),qm(q.v,q.v)), k=qm(v,Q(1,1000)); return OK_r33phys4(k)&&DW_r33phys4(q.v).length===3?{}:null; },
  ()=>'that is the fastest wind of a spinning column of air, at the edge of a core that turns as a solid, with a free swirl outside; the pull round the curve needs dp/dr = ρv²/r, and air is 1.2 kg a cubic metre: find the pressure dip at the middle, in kilopascals',
  (p,x)=>qm(qm(Q(6,5),qm(x,x)),Q(1,1000)),
  (p,x)=>DW_r33phys4(x).map(([v,w])=>[qm(v,Q(1,1000)),w]));
/* turning-reach: metres a second of small waves to the reach R = √(gH)/f, in metres */
const FC_r33phys4=[[Q(2),'a tank turning at 2 a second'],[Q(1,10000),'a sea where the earth’s turning gives f = 10⁻⁴ a second']];
const TW_r33phys4=(x,f)=>V_r33phys4(qd(x,f),[[qm(x,f),'the speed is multiplied by f'],[qd(x,qm(f,Q(2))),'the turning is doubled'],[qd(qm(x,x),f),'the speed is squared, as if it were gH'],[qd(x,qm(f,Q(1,2))),'f is halved']]);
T('33·phys4.reach','33·phys4','metres a second','metres','the turning-reach technique',
  (q,cx)=>{ if(!(q.v.p>0)) return null; const c=pk(FC_r33phys4.filter(([f])=>OK_r33phys4(qd(q.v,f))&&TW_r33phys4(q.v,f).length===3&&(qe(f,Q(2))?q.v.p<=2*q.v.q:q.v.p>=5*q.v.q))); return c?{f:c[0],w:c[1]}:null; },
  p=>'that is the speed √(gH) of small waves on a layer of water in '+p.w+'; a step of height there spreads until it is about R = √(gH)/f wide and then stops, balanced: find that reach in metres',
  (p,x)=>qd(x,p.f),
  (p,x)=>TW_r33phys4(x,p.f));
//@src
S('33·phys4.s_tap','33·phys4','millimetres','a stream from a tap',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' measures a thin stream from a tap at '+AT()+': its radius is '+n+' mm.'}; });
S('33·phys4.s_devil','33·phys4','metres a second','a dust devil’s wind',()=>{ const n=pk([5,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' times the fastest wind of a dust devil crossing a field at '+AT()+': '+n+' m/s.'}; });
