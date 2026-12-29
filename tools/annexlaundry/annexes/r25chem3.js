/* 25·chem3 Which Solid Falls First When Many Can? (chemistry, rung 25). Techniques: every-balance, held-in-steps, holder-dissolves,
   first-to-fall, pH-window, add-and-check, bed-size.
   Numbers only from the page: water's constant 10⁻¹⁴ and the charge balance h = C + 10⁻¹⁴/h; total metal over free 1 + β₁L + β₂L²;
   s² = Ksp(1 + β₁L + β₂L²); the start level Ksp over the anion (Ksp/[X] for one silver, √(Ksp/[X]) for two); the start pH
   14 + log (Ksp/[M])^(1/n); one Fe per P, 55.8 g over 31.0 g, about 1.8 by mass, times a works factor 1.5 to 2.5; 4 mg/L through
   10 million litres a day is 40 kg; bed grams per litre (C_in − C_out)/q(C_in). Other constants, levels, flows and loads are cases.
   All techniques linked. */
//@nl
const W_r25chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r25chem3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* every-balance: with h in units of 10⁻⁷ mol/L, the charge balance gives the acid level C = h − 1/h */
nl('25·chem3.charge',{cite:'the every-balance technique',mk:()=>({}),
  say:(p,x,nm)=>'a very dilute strong acid leaves H⁺ at '+nm+' × 10⁻⁷ mol/L; by the charge balance [Cl⁻] = [H⁺] − [OH⁻], with [H⁺][OH⁻] = 10⁻¹⁴, give the acid level C in units of 10⁻⁷ mol/L',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qsub(x,qd(Q(1),x)); return OK_r25chem3(r)?r:null; },
  w:x=>W_r25chem3(qsub(x,qd(Q(1),x)),[['the water’s own ions are dropped, so C is taken as [H⁺]',x],['the hydroxide is added, not taken away',qa(x,qd(Q(1),x))],['[OH⁻] is taken as 10⁻⁷ whatever [H⁺] is',qsub(x,Q(1))]]),
  ln:(x,p,r)=>'C = h − 1/h = '+qs(x)+' − 1/'+qs(x)+' = '+r});
/* held-in-steps: total metal over free metal is 1 + β₁L + β₂L² */
nl('25·chem3.steps',{cite:'the held-in-steps technique',mk:()=>pick([{a:2,b:1},{a:3,b:2},{a:4,b:4},{a:1,b:6},{a:5,b:6}]),
  say:(p,x,nm)=>'a metal takes up a holder in two steps; with the holder level counted in units where β₁ = '+p.a+' and β₂ = '+p.b+', the free holder is at '+nm+'; give the total metal over the free metal, 1 + β₁L + β₂L²',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(Q(1),qa(qm(Q(p.a),x),qm(Q(p.b),qm(x,x)))); return OK_r25chem3(r)?r:null; },
  w:(x,p)=>W_r25chem3(qa(Q(1),qa(qm(Q(p.a),x),qm(Q(p.b),qm(x,x)))),[['the 1 for the free metal itself is left out',qa(qm(Q(p.a),x),qm(Q(p.b),qm(x,x)))],['the second step’s L is not squared',qa(Q(1),qa(qm(Q(p.a),x),qm(Q(p.b),x)))],['the step constants are not multiplied, so β₂ is taken as K₂ alone',qa(Q(1),qm(Q(p.a),x))],['only the last step is counted',qa(Q(1),qm(Q(p.b),qm(x,x)))]]),
  ln:(x,p,r)=>'1 + '+p.a+' · '+qs(x)+' + '+p.b+' · '+qs(x)+'² = '+r});
/* holder-dissolves: s² = Ksp·P, so the holder multiplies what dissolves by √P */
nl('25·chem3.dissolve',{cite:'the holder-dissolves technique',mk:()=>pick([{P:4,k:2},{P:9,k:3},{P:16,k:4},{P:25,k:5},{P:100,k:10}]),
  say:(p,x,nm)=>'a salt of one metal ion and one anion dissolves to '+nm+' micromoles a litre in water; a holder makes the polynomial 1 + β₁L + β₂L² equal '+p.P+', and s² = Ksp times it: give what dissolves now, in micromoles a litre',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k)); return OK_r25chem3(r)?r:null; },
  w:(x,p)=>W_r25chem3(qm(x,Q(p.k)),[['the root is forgotten, so the polynomial multiplies s itself',qm(x,Q(p.P))],['the holder is taken to push the salt back, as a shared ion does',qd(x,Q(p.k))],['the holder is taken to change nothing',x]]),
  ln:(x,p,r)=>'s = s₀√P = '+qs(x)+' × √'+p.P+' = '+r});
/* first-to-fall: the silver a salt needs to start, Ksp over the anion, or the root of it for a salt with two silvers */
nl('25·chem3.start',{cite:'the first-to-fall technique',mk:()=>pick([{k:2,two:0},{k:6,two:0},{k:12,two:0},{k:4,two:1},{k:9,two:1}]),
  say:(p,x,nm)=>'an anion is at '+nm+' × 10⁻³ mol/L and its silver salt'+(p.two?', with two silvers to each anion,':', one silver to each anion,')+' has Ksp '+p.k+' × 10'+(p.two?'⁻⁹':'⁻¹²')+'; give the silver level at which the salt starts to fall, in units of 10'+(p.two?'⁻³':'⁻⁹')+' mol/L',
  f:(x,p)=>{ if(!(x.p>0)) return null; const v=qd(Q(p.k),x); if(!p.two) return OK_r25chem3(v)?v:null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q&&OK_r25chem3(Q(a,b))?Q(a,b):null; },
  w:(x,p)=>{ const v=qd(Q(p.k),x); if(!p.two) return W_r25chem3(v,[['the anion level is divided by Ksp',qd(x,Q(p.k))],['Ksp is multiplied by the anion level',qm(x,Q(p.k))],['the anion level is left out, as if Ksp alone were the level',Q(p.k)]]);
    const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return W_r25chem3(Q(a,b),[['the root is forgotten, as for a salt of one silver',v],['the root of Ksp alone is taken',Q(Math.round(Math.sqrt(p.k)))],['the level is halved for the two silvers instead of rooted',qd(v,Q(2))]]); },
  ln:(x,p,r)=>p.two?'[Ag⁺] = √(Ksp/[X]) = √('+p.k+' ÷ '+qs(x)+') = '+r:'[Ag⁺] = Ksp/[X] = '+p.k+' ÷ '+qs(x)+' = '+r});
/* pH-window: M(OH)ₙ with Ksp 10⁻ᵃ and metal at 10⁻ᵇ starts at pH 14 − (a − b)/n */
nl('25·chem3.window',{cite:'the pH-window technique',mk:()=>pick([{n:2,b:1},{n:3,b:1},{n:2,b:2},{n:3,b:2},{n:3,b:6}]),
  say:(p,x,nm)=>'a hydroxide M(OH)'+(p.n===2?'₂':'₃')+' has Ksp ten to the power −'+nm+', with the metal at 10'+({1:'⁻¹',2:'⁻²',6:'⁻⁶'})[p.b]+' mol/L; [OH⁻] at the start is (Ksp/[M])^(1/'+p.n+') and [OH⁻] = 10^(pH − 14): give the pH at which it starts to form',
  f:(x,p)=>{ const a=wh(x); if(!a||a<=p.b) return null; const r=qsub(Q(14),Q(a-p.b,p.n)); return OK_r25chem3(r)&&r.p<14*r.q?r:null; },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; return W_r25chem3(qsub(Q(14),Q(a-p.b,p.n)),[['the root is forgotten',qsub(Q(14),Q(a-p.b))],['the 14 is left off, giving −log [OH⁻]',Q(a-p.b,p.n)],['the metal level is left out',qsub(Q(14),Q(a,p.n))],['the wrong number of hydroxides is used',qsub(Q(14),Q(a-p.b,5-p.n))]]); },
  ln:(x,p,r)=>'pH = 14 − ('+qs(x)+' − '+p.b+')/'+p.n+' = '+r});
sd('25·chem3.seed','25·chem3','levels and powers of ten',()=>pick([pick([2,3,4,5,6]),pick([1,2,3,4]),pick([12,15,33,35,38,39]),pick([2,4,6,8])]));
//@st
const SI_r25chem3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK2_r25chem3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r25chem3(v);
const V_r25chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK2_r25chem3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r25chem3=v=>v.p/v.q;
/* add-and-check: kilograms of phosphorus to kilograms of iron, 1.8 by mass times the works factor */
const WF_r25chem3=(x,f)=>V_r25chem3(qm(x,qm(Q(9,5),f)),[[qm(x,Q(9,5)),'the works factor is left out, one Fe per P exactly'],[qm(x,f),'the mass ratio is left out, as if one kilogram of iron took one of phosphorus'],[qm(x,qd(f,Q(9,5))),'the mass ratio is turned upside down']]);
T('25·chem3.iron','25·chem3','kilograms','kilograms','the add-and-check technique',
  q=>{ if(F_r25chem3(q.v)>2000) return null; const f=pk([Q(3,2),Q(2),Q(5,2)].filter(f=>OK2_r25chem3(qm(q.v,qm(Q(9,5),f)))&&WF_r25chem3(q.v,f).length===3)); return f?{f}:null; },
  p=>'that is the phosphorus a works must take out of its water each day; iron(III) and phosphate fall together one for one, 55.8 grams of iron to 31.0 of phosphorus, about 1.8 by mass, and because hydroxide takes iron too the works adds '+qs(p.f)+' times what the formula asks: find the kilograms of iron to add each day',
  (p,x)=>qm(x,qm(Q(9,5),p.f)),
  (p,x)=>WF_r25chem3(x,p.f));
/* add-and-check: the drop in level in milligrams a litre, through V million litres a day, to kilograms a day */
const WL_r25chem3=(x,V)=>V_r25chem3(qm(x,Q(V)),[[qm(x,Q(1000*V)),'a million milligrams is taken as a gram, not a kilogram'],[qm(x,Q(V,1000)),'a million milligrams is taken as a tonne'],[qm(x,Q(10*V)),'the flow is read as ten times its millions']]);
T('25·chem3.load','25·chem3','milligrams a litre','kilograms','the add-and-check technique',
  q=>{ if(F_r25chem3(q.v)>50) return null; const V=pk([1,2,5,10,20].filter(V=>OK2_r25chem3(qm(q.v,Q(V)))&&WL_r25chem3(q.v,V).length===3)); return V?{V}:null; },
  p=>'that is how far a works must bring down the level of phosphorus in its water, and '+p.V+' million litres pass through it each day; a million milligrams is a kilogram: find the kilograms of phosphorus taken out each day',
  (p,x)=>qm(x,Q(p.V)),
  (p,x)=>WL_r25chem3(x,p.V));
/* bed-size: litres a day to grams of bed used a day, (C_in − C_out)/q(C_in) per litre */
const WB_r25chem3=(x,c)=>V_r25chem3(qm(x,Q(c[0]-c[1],c[2])),[[qm(x,Q(c[0],c[2])),'the inlet level is used, not the fall from inlet to outlet'],[qm(x,Q((c[0]-c[1])*c[2])),'the load per gram multiplies instead of dividing'],[qm(x,Q(c[0]-c[1],c[3])),'the load is read at the outlet level, not the inlet']]);
T('25·chem3.bed','25·chem3','litres','grams','the bed-size technique',
  q=>{ if(F_r25chem3(q.v)>5000) return null; const c=pk([[5,1,2,1],[5,1,4,1],[4,1,3,1],[6,2,4,2],[3,1,2,1]].filter(c=>OK2_r25chem3(qm(q.v,Q(c[0]-c[1],c[2])))&&WB_r25chem3(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the well water treated each day, its fluoride brought down from '+p.c[0]+' to '+p.c[1]+' mg/L through a bed whose grains, at rest with the inlet water, hold '+p.c[2]+' mg a gram ('+p.c[3]+' mg a gram at the outlet level); the grams used per litre are the fall over the load at the inlet: find the grams of bed used each day',
  (p,x)=>qm(x,Q(p.c[0]-p.c[1],p.c[2])),
  (p,x)=>WB_r25chem3(x,p.c));
//@src
S('25·chem3.s_works','25·chem3','milligrams a litre','phosphorus to bring down',()=>{ const a=pk([[5,1],[4,1],[6,2],[3,1],[7,1]]), w=pk(WHO); return {v:Q(a[0]-a[1]),story:w+' runs a treatment works at '+AT()+' whose water carries '+a[0]+' mg/L of phosphorus as phosphate and must leave at '+a[1]+' mg/L: a fall of '+(a[0]-a[1])+' milligrams a litre.'}; });
S('25·chem3.s_well','25·chem3','litres','well water to treat',()=>{ const n=pk([10,20,30,40,60,100]), w=pk(WHO); return {v:Q(n),story:w+' draws '+n+' litres a day from a well with too much fluoride at '+AT()+'.'}; });
