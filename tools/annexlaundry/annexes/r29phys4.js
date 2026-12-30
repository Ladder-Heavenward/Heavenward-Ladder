/* 29·phys4 How Does a Spinning Body Wobble? (physics, rung 29). Techniques: free-wobble, give, two-spins, tilt-curve, three-tops,
   settling-disc.
   Numbers from the page: the free wobble runs at σ = (C − A)Ω ÷ A, one circle in A ÷ (C − A) turns of the body (305 days for a rigid
   Earth); the give slows it by the factor 1 − give (0.32 for the Earth: 305 ÷ 0.68 ≈ 448 days); a fast top nods at p_ψ ÷ I₁ = I₃ω₃ ÷ I₁
   (I₃ = 10⁻⁴, I₁ = 2 × 10⁻⁴, 200 rad/s: 100); a settling disc's rattle goes as α to the −½. Other inertia ratios and gives are made-up
   bodies.
   No link: the two kept spins need cos and sin of a tilt and the top's inertias at once; the sleep test 48.5 rad/s and the dip carry
   roots of non-squares; the three tops are a list of cases, not an amount; the disc's face turn needs π. */
//@nl
const W_r29phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r29phys4=x=>{ if(!x||!(x.p>0)) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* free-wobble: C ÷ A to the turns of the body in one circle of the wobble, A ÷ (C − A) */
nl('29·phys4.circle',{cite:'the free-wobble technique',mk:()=>({}),
  say:(p,x,nm)=>'a free body has two equal rotational inertias A and a third C about its axis of figure, with C ÷ A = '+nm+'; its spin axis circles the figure axis at σ = (C − A)Ω ÷ A: give how many turns of the body one circle takes',
  f:x=>x&&qlt(Q(1),x)&&qlt(x,Q(2))?qi(qsub(x,Q(1))):null,
  w:x=>W_r29phys4(qi(qsub(x,Q(1))),[['C ÷ (C − A) is used, not A ÷ (C − A)',qd(x,qsub(x,Q(1)))],['the share (C − A) ÷ A itself is given',qsub(x,Q(1))],['the circle is taken to take one turn, like the spin',Q(1)],['A ÷ C is used',qi(x)]]),
  ln:(x,p,r)=>'A ÷ (C − A) = 1 ÷ ('+qs(x)+' − 1) = '+r});
/* settling-disc: the lean shrunk by a factor to how many times faster the rattle runs, the square root of that factor */
nl('29·phys4.rattle',{cite:'the settling-disc technique',mk:()=>({}),
  say:(p,x,nm)=>'a disc spun on its edge settles, its lean α shrinking by a factor of '+nm+', and its touching point runs round at Ω with Ω²α ≈ 4g ÷ a: give how many times faster the rattle runs',
  f:x=>{ if(!x||!qlt(Q(1),x)||x.q>9||qlt(Q(81),x)) return null; return RT_r29phys4(x); },
  w:x=>{ const r=RT_r29phys4(x); return r?W_r29phys4(r,[['the rattle is taken to go as 1 ÷ α',x],['the rattle is taken to slow, not quicken',qi(r)],['the lean is cubed, as in the fall of α³',qm(x,r)],['the rattle is taken to go as 1 ÷ α²',qm(x,x)]]):[]; },
  ln:(x,p,r)=>'Ω goes as α to the −½: √'+qs(x)+' = '+r});
sd('29·phys4.ratios','29·phys4','inertia ratios and lean shrinkings',()=>pick([Q(6,5),Q(5,4),Q(4,3),Q(11,10),Q(3,2),4,9,16,25,36,64,100,Q(9,4)]));
//@st
const D1_r29phys4=v=>{ let f=qf(v); if(!(f>0)) return false; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r29phys4=v=>!!v&&v.p>0&&nice(v)&&D1_r29phys4(v);
const V_r29phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29phys4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* free-wobble: radians a second of a body's spin to the rate its spin axis circles the figure axis, (C − A)Ω ÷ A */
const FC_r29phys4=[[Q(1,4),'5A ÷ 4'],[Q(1,5),'6A ÷ 5'],[Q(1,10),'11A ÷ 10'],[Q(1,2),'3A ÷ 2']];
const FW_r29phys4=(x,s)=>[[x,'the wobble is taken to run at the spin'],[qm(x,qa(Q(1),s)),'C ÷ A is used, not (C − A) ÷ A'],[qd(x,s),'the share divides, as if it gave the turns a circle'],[qm(x,qm(s,s)),'the share is squared']];
T('29·phys4.wobble','29·phys4','radians a second','radians a second','the free-wobble technique',
  q=>{ const c=pk(FC_r29phys4.filter(([s])=>{ const r=qm(q.v,s); return OK_r29phys4(r)&&V_r29phys4(r,FW_r29phys4(q.v,s)).length===3; })); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the spin of a free body whose two equal rotational inertias are A and whose third, about its axis of figure, is C = '+p.t+', its spin axis a little off that axis; with no turning push from outside the spin axis circles the figure axis at σ = (C − A)Ω ÷ A: find that rate in radians a second',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r29phys4(qm(x,p.s),FW_r29phys4(x,p.s)));
/* give: days of one circle of a rigid body's free wobble to days for a body that gives, divided by 1 − give */
const qsub_r29phys4=(a,b)=>qa(a,qn(b));
const GC_r29phys4=[[Q(1,5),'a fifth'],[Q(1,4),'a quarter'],[Q(1,3),'a third'],[Q(8,25),'0.32']];
const GW_r29phys4=(x,g)=>[[qm(x,qsub_r29phys4(Q(1),g)),'the rigid circle is multiplied by 1 − give, as if the give sped the wobble'],[qm(x,qa(Q(1),g)),'the give is added on as a share of the time'],[qd(x,g),'the give is taken as the share that stays put'],[x,'the give is taken to change nothing']];
T('29·phys4.give','29·phys4','days','days','the give technique',
  q=>{ const c=pk(GC_r29phys4.filter(([g])=>{ const r=qd(q.v,qsub_r29phys4(Q(1),g)); return OK_r29phys4(r)&&qf(q.v)<=700&&V_r29phys4(r,GW_r29phys4(q.v,g)).length===3; })); return c?{g:c[0],t:c[1]}:null; },
  p=>'that is how long one circle of the free wobble would take if a spinning planet were rigid; it gives, and '+p.t+' of its bulge forms again round the moved spin axis within a wobble, so only the rest holds the axis to the figure and the wobble slows by the factor 1 − give: find the days one circle really takes',
  (p,x)=>qd(x,qsub_r29phys4(Q(1),p.g)),
  (p,x)=>V_r29phys4(qd(x,qsub_r29phys4(Q(1),p.g)),GW_r29phys4(x,p.g)));
/* tilt-curve: radians a second of a fast top's spin to the rate it nods, p_ψ ÷ I₁ = I₃ω₃ ÷ I₁ */
const NC_r29phys4=[[Q(1,2),'1 × 10⁻⁴','2 × 10⁻⁴'],[Q(1,4),'1 × 10⁻⁴','4 × 10⁻⁴'],[Q(2,5),'2 × 10⁻⁴','5 × 10⁻⁴'],[Q(3,4),'3 × 10⁻⁴','4 × 10⁻⁴']];
const NW_r29phys4=(x,k)=>[[x,'the top is taken to nod at its spin'],[qd(x,k),'the inertias are turned over, I₁ ÷ I₃'],[qm(x,qm(k,k)),'the ratio of inertias is squared'],[qm(x,qm(k,Q(1,2))),'a half is put in, as in the energy ½I₃ω₃²']];
T('29·phys4.nod','29·phys4','radians a second','radians a second','the tilt-curve technique',
  q=>{ const c=pk(NC_r29phys4.filter(([k])=>{ const r=qm(q.v,k); return OK_r29phys4(r)&&qf(q.v)>=20&&V_r29phys4(r,NW_r29phys4(q.v,k)).length===3; })); return c?{k:c[0],i3:c[1],i1:c[2]}:null; },
  p=>'that is the spin of a fast toy top about its own axis, its inertia '+p.i3+' about that axis and '+p.i1+' about a line across through its point, let go at rest at a tilt; its axis nods up and down at p_ψ ÷ I₁, with p_ψ = I₃ω₃ the kept spin about its own axis: find the rate it nods, in radians a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r29phys4(qm(x,p.k),NW_r29phys4(x,p.k)));
//@src
S('29·phys4.s_top','29·phys4','radians a second','a spinning toy top',()=>{ const n=pk([100,120,150,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' spins a toy top on a table at '+AT()+' and times its spin with a strobe: '+n+' radians a second.'}; });
S('29·phys4.s_pole','29·phys4','days','a planet’s wobble worked out for a rigid body',()=>{ const n=pk([240,280,300,305,320,360]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' the free wobble of a spinning planet taken as rigid: one circle in '+n+' days.'}; });
