/* 29·phys3 How Far Can the Least-Action Method Stretch? (physics, rung 29). Techniques: path-slope, corner, loss-function, least-miss,
   higher-rate, bracket, corrected-bracket.
   Numbers from the page: the absorber pushes back with b times the rate (1500 N for each metre a second), the loss function is
   F = ½bx′² and the energy drains at 2F (1500 × 0.25 = 375 W at 0.5 m/s); the trail's discomfort L = (p² − 1)², with L_p = 4p(p² − 1)
   and the corner's second test pL_p − L. Other absorber strengths are made-up cases.
   No link: the path slope and the least-miss give one fixed answer each (−mg, g sin 30° = 4.905) and the higher-rate swing needs roots;
   the bracket and the corrected bracket work on whole functions and grids of brackets, not on a single amount. */
//@nl
const W_r29phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const L_r29phys3=x=>{ const a=qsub(qm(x,x),Q(1)); return qm(a,a); }, LP_r29phys3=x=>qm(qm(Q(4),x),qsub(qm(x,x),Q(1)));
/* corner: the first test, L's slope in the grade, L_p = 4p(p² − 1) for L = (p² − 1)² */
nl('29·phys3.slope',{cite:'the corner technique',mk:()=>({}),
  say:(p,x,nm)=>'a trail’s discomfort is the total of L = (p² − 1)² along it, p the grade, the liked grade being 1; at a corner L_p must be the same on both sides: give L_p on a stretch of grade '+nm,
  f:x=>x&&qlt(Q(1),x)&&x.q<=3&&qlt(x,Q(6))?LP_r29phys3(x):null,
  w:x=>W_r29phys3(LP_r29phys3(x),[['the inner slope 2p is left off',qm(Q(2),qsub(qm(x,x),Q(1)))],['L itself is given, not its slope',L_r29phys3(x)],['the −1 is dropped, so 4p³ is given',qm(Q(4),qm(x,qm(x,x)))],['the outer power 2 is not brought down',qm(qm(Q(2),x),qsub(qm(x,x),Q(1)))]]),
  ln:(x,p,r)=>'L_p = 4p(p² − 1) = 4 · '+qs(x)+' · ('+qs(qm(x,x))+' − 1) = '+r});
/* corner: the second test, pL_p − L = (p² − 1)(3p² + 1) */
nl('29·phys3.slide',{cite:'the corner technique',mk:()=>({}),
  say:(p,x,nm)=>'a trail’s discomfort is the total of L = (p² − 1)² along it, p the grade; sliding a corner along asks that pL_p − L be the same on both sides: give pL_p − L on a stretch of grade '+nm,
  f:x=>x&&qlt(Q(1),x)&&x.q<=2&&qlt(x,Q(5))?qsub(qm(x,LP_r29phys3(x)),L_r29phys3(x)):null,
  w:x=>W_r29phys3(qsub(qm(x,LP_r29phys3(x)),L_r29phys3(x)),[['L is left out, so pL_p is given',qm(x,LP_r29phys3(x))],['L is added, not taken away',qa(qm(x,LP_r29phys3(x)),L_r29phys3(x))],['the first test’s L_p is given',LP_r29phys3(x)],['the grade is not multiplied in, so L_p − L is given',qsub(LP_r29phys3(x),L_r29phys3(x))]]),
  ln:(x,p,r)=>'pL_p − L = '+qs(x)+' · '+qs(LP_r29phys3(x))+' − '+qs(L_r29phys3(x))+' = '+r});
sd('29·phys3.grades','29·phys3','grades of a trail',()=>pick([2,3,4,Q(3,2),Q(5,2),Q(4,3),Q(5,3)]));
//@st
const D1_r29phys3=v=>{ let f=qf(v); if(!(f>0)) return false; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r29phys3=v=>!!v&&v.p>0&&nice(v)&&D1_r29phys3(v);
const V_r29phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29phys3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const B_r29phys3=[1500,1200,2000,800,2500];
/* loss-function: metres a second of bounce to the watts of heat in the absorber, 2F = bx′² */
const HW_r29phys3=(x,b)=>[[qm(qm(x,x),Q(b,2)),'the energy is taken to drain at F, not 2F'],[qm(x,Q(b)),'the rate is not squared, so the push is given'],[qm(qm(x,x),Q(2*b)),'F is taken as bx′², then doubled'],[qm(x,Q(b,2)),'the rate is not squared and the half is kept']];
T('29·phys3.heat','29·phys3','metres a second','watts','the loss-function technique',
  (q,c)=>{ const x=q.v; if(!(x.p>0)||qf(x)>4) return null; const b=pk(B_r29phys3.filter(b=>{ const r=qm(qm(x,x),Q(b)); return OK_r29phys3(r)&&V_r29phys3(r,HW_r29phys3(x,b)).length===3; })); return b?{b}:null; },
  p=>'that is the rate of bounce of a car’s body above one wheel, damped by an absorber that pushes back with '+p.b.toLocaleString('en-US')+' N for each metre a second; the loss function is F = ½bx′², and since each term holds two rates the energy drains at 2F: find the heat the absorber makes, in watts',
  (p,x)=>qm(qm(x,x),Q(p.b)),
  (p,x)=>V_r29phys3(qm(qm(x,x),Q(p.b)),HW_r29phys3(x,p.b)));
/* loss-function: metres a second of bounce to the absorber's push, the slope of F in the rate, bx′ */
const PW_r29phys3=(x,b)=>[[qm(x,Q(b,2)),'the half of F is kept, as if F itself were the push'],[qm(qm(x,x),Q(b)),'the rate is squared, so the heat is given'],[qm(x,Q(2*b)),'the push is doubled, as the energy drains at 2F']];
T('29·phys3.push','29·phys3','metres a second','newtons','the loss-function technique',
  q=>{ const b=pk(B_r29phys3.filter(b=>{ const r=qm(q.v,Q(b)); return OK_r29phys3(r)&&qf(q.v)<=20&&V_r29phys3(r,PW_r29phys3(q.v,b)).length===3; })); return b?{b}:null; },
  p=>'that is the rate of bounce of a car’s body above one wheel, damped by an absorber of strength b = '+p.b.toLocaleString('en-US')+' N for each metre a second; its loss function is F = ½bx′², and the slope of F in the rate is the push that joins the best-path equation: find that push in newtons',
  (p,x)=>qm(x,Q(p.b)),
  (p,x)=>V_r29phys3(qm(x,Q(p.b)),PW_r29phys3(x,p.b)));
//@src
S('29·phys3.s_bounce','29·phys3','metres a second','a car’s bounce over a bump',()=>{ const n=pk([[Q(1,2),'0.5'],[Q(1,4),'0.25'],[Q(3,4),'0.75'],[Q(1),'1'],[Q(2),'2'],[Q(1,5),'0.2']]), w=pk(WHO); return {v:n[0],story:w+' films a car’s wheel going over a bump at '+AT()+': its body bounces at '+n[1]+' metres a second at the fastest.'}; });
