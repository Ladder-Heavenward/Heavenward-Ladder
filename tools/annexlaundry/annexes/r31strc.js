/* 31·strc Why Does a Tall Building Sway? (structural, rung 31). Techniques: symmetric-sway, shared-push, weighted-grid, drift.
   The live web already holds 31·strc.push (a push read along a way of shaking) and the drift walk ckt.drift; these add the rest.
   Numbers from the page: K = k(2, −1; −1, 1) for two floors, energy ½xᵀKx above 0; about one tenth of a second of first period for
   each storey; swirls shed at 0.2U/D, so a tower 40 m wide with a first way at 0.2 Hz (5 s) matches U = 40 m/s; a tuned weight of
   about a hundredth of the moving mass (a 660-tonne ball); a storey's lean limit h/400 (3,500 mm gives about 9 mm); peaks of 60 and
   20 mm combined as the root of their squares. Widths, heights, storeys and peak pairs other than the page's are cases (pairs are
   chosen on right-angled triangles so the root is exact).
   No link: the paces ω = √(λ/m) and f = ω/2π need roots and π; the tuned weight's split 0.951ω and 1.051ω needs √(μ + μ²/4). */
//@nl
const W_r31strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31strc=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* symmetric-sway: the energy ½xᵀKx of the two-floor grid, floor 1 moved 1, floor 2 moved x, in units of k */
nl('31·strc.energy',{cite:'the symmetric-sway technique',mk:()=>({}),
  say:(p,x,nm)=>'two floors are held by storeys of stiffness k each, so K = k(2, −1; −1, 1); the lower floor moves 1 unit and the upper '+nm+' units the same way; give the energy ½xᵀKx stored, in units of k',
  f:x=>x.p>0&&x.q<=3&&x.p<=30*x.q?G_r31strc(qd(qa(qm(qa(x,Q(-1)),qa(x,Q(-1))),Q(1)),Q(2))):null,
  w:x=>{ const d=qa(x,Q(-1)); return W_r31strc(qd(qa(qm(d,d),Q(1)),Q(2)),[['the half is left off',qa(qm(d,d),Q(1))],['the cross terms of the grid are left out',qd(qa(Q(2),qm(x,x)),Q(2))],['the cross term is counted once, not twice',qd(qa(qa(Q(2),qn(x)),qm(x,x)),Q(2))]]); },
  ln:(x,p,r)=>'½(2 · 1² − 2 · 1 · '+qs(x)+' + '+qs(x)+'²) = '+r});
/* symmetric-sway: the rough rule, a tenth of a second of first period for each storey */
nl('31·strc.period',{cite:'the symmetric-sway technique',mk:()=>({}),
  say:(p,x,nm)=>'a steel tower has '+nm+' storeys; give its first period in seconds by the rough rule of a tenth of a second for each storey',
  f:x=>{ const n=wh(x); return n&&n>=5&&n<=120?G_r31strc(Q(n,10)):null; },
  w:x=>{ const n=wh(x); return n?W_r31strc(Q(n,10),[['the tenth is dropped, a second a storey',Q(n)],['the pace is given, not the period',Q(10,n)],['a hundredth of a second is taken for each storey',Q(n,100)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × 0.1 = '+r});
sd('31·strc.storeys','31·strc','storeys and floor moves',()=>pick([pick([10,20,30,40,50,60]),pick([Q(1,2),Q(2),Q(3),Q(3,2)])]));
//@st
const OK_r31strc=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const NI_r31strc=v=>!!(v&&v.p>0&&v.q>=1&&nice(v)&&qf(v)<=99999);
const V3_r31strc=(ok,r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!ok(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SI_r31strc=v=>OK_r31strc(v)&&nice(v);
/* shared-push: a first period to the wind speed whose shed swirls keep time with it, 0.2U/D = 1/T */
const W_r31strc_shed=(p,x)=>V3_r31strc(SI_r31strc,qd(Q(5*p.D),x),[[qd(Q(p.D),qm(Q(5),x)),'the 0.2 is multiplied in, not divided out'],[qm(Q(5*p.D),x),'the period is used as the pace'],[qd(Q(5),qm(x,Q(p.D))),'the width is put below'],[qd(Q(p.D),x),'the 0.2 is left out'],[qd(Q(10*p.D),x),'the 0.2 is read as 0.1']]);
T('31·strc.shed','31·strc','seconds','metres a second','the shared-push technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>12) return null; const D=pk([20,25,30,40,50,60].filter(D=>{ const r=qd(Q(5*D),q.v); return SI_r31strc(r)&&qf(r)>=5&&qf(r)<=80&&W_r31strc_shed({D},q.v).length===3; })); return D?{D}:null; },
  p=>'that is the period of the first way of shaking of a tower '+p.D+' m wide; wind sheds swirls off its sides at a pace of 0.2U/D for wind speed U, and a push that keeps time with a way builds it up: find the wind speed whose swirls keep time with it, in metres a second',
  (p,x)=>qd(Q(5*p.D),x),W_r31strc_shed);
/* drift: a storey's height to its lean limit, h/400 */
const W_r31strc_lim=(p,x)=>V3_r31strc(SI_r31strc,qd(x,Q(400)),[[qd(x,Q(100)),'the limit is taken as the height over 100'],[qd(x,Q(40)),'a nought is lost from the 400'],[qd(x,Q(4000)),'a nought is added to the 400']]);
T('31·strc.limit','31·strc','millimetres','millimetres','the drift technique',
  q=>{ if(qf(q.v)<2000||qf(q.v)>6000) return null; const r=qd(q.v,Q(400)); return SI_r31strc(r)&&W_r31strc_lim({},q.v).length===3?{}:null; },
  ()=>'that is the height of one storey of a tall building, and a common limit on how far a storey may lean past the one below under wind is its height over 400: find that limit in millimetres',
  (p,x)=>qd(x,Q(400)),W_r31strc_lim);
/* drift: a roof's lean shared among storeys that lean alike */
const W_r31strc_st=(p,x)=>V3_r31strc(SI_r31strc,qd(x,Q(p.n)),[[x,'the whole lean is given to one storey'],[qd(x,Q(p.n-1)),'one storey is missed'],[qm(x,Q(p.n)),'the lean is multiplied by the storeys']]);
T('31·strc.storey','31·strc','millimetres','millimetres','the drift technique',
  q=>{ if(qf(q.v)<10||qf(q.v)>600) return null; const n=pk([10,12,16,20,25,30,40].filter(n=>{ const r=qd(q.v,Q(n)); return SI_r31strc(r)&&W_r31strc_st({n},q.v).length===3; })); return n?{n}:null; },
  p=>'that is how far the roof of a building of '+p.n+' storeys leans past its base, and its storeys lean alike: find the lean of one storey past the one below, in millimetres',
  (p,x)=>qd(x,Q(p.n)),W_r31strc_st);
/* drift: the first way's peak and the second's combined as the root of the sum of their squares */
const W_r31strc_rss=(p,x)=>V3_r31strc(SI_r31strc,qm(x,p.h),[[qa(x,qm(x,p.r)),'the peaks are added, as if they came at the same moment'],[qm(x,p.r),'only the second way is counted'],[x,'only the first way is counted'],[qa(qm(x,p.h),qn(x)).p>0?qa(qm(x,p.h),qn(x)):null,'the first way is taken off the root']]);
T('31·strc.peaks','31·strc','millimetres','millimetres','the drift technique',
  (q,c)=>{ if(qf(q.v)<4||qf(q.v)>400) return null; const m=pk([[Q(3,4),Q(5,4)],[Q(4,3),Q(5,3)],[Q(5,12),Q(13,12)],[Q(12,5),Q(13,5)]].filter(([r,h])=>{ const b=qm(q.v,r), o=qm(q.v,h); return SI_r31strc(b)&&SI_r31strc(o)&&W_r31strc_rss({r,h},q.v).length===3; })); return m?{r:m[0],h:m[1],b:qm(q.v,m[0])}:null; },
  p=>'that is the peak of a tall building’s first way of shaking at its roof, and its second way peaks at '+qf(p.b)+' mm there; the two peaks do not come at the same moment, so the drift technique takes the root of the sum of their squares: find the estimated peak in millimetres',
  (p,x)=>qm(x,p.h),W_r31strc_rss,{par:1});
/* weighted-grid: a tower's moving mass to the tuned weight of about a hundredth of it */
const W_r31strc_ball=(p,x)=>V3_r31strc(NI_r31strc,qd(x,Q(100)),[[qd(x,Q(10)),'a tenth is taken, not a hundredth'],[qd(x,Q(1000)),'a thousandth is taken'],[qd(x,Q(200)),'the hundredth is shared between the two ways the weight makes']]);
T('31·strc.ball','31·strc','tonnes','tonnes','the weighted-grid technique',
  q=>{ if(qf(q.v)<1000||qf(q.v)>99999) return null; const r=qd(q.v,Q(100)); return NI_r31strc(r)&&W_r31strc_ball({},q.v).length===3?{}:null; },
  ()=>'that is the moving mass of a tall tower in its first way of shaking, and the tuned weight hung on its own spring near the top, which splits that way into two, is about a hundredth of it: find the weight in tonnes',
  (p,x)=>qd(x,Q(100)),W_r31strc_ball);
//@src
S('31·strc.s_mass','31·strc','tonnes','a tower’s moving mass',()=>{ const n=pk([20000,30000,40000,50000,66000]), w=pk(WHO); return {v:Q(n),story:w+' reads from a tower’s design notes at '+AT()+' that about '+n.toLocaleString('en-US')+' tonnes of it move in its first way of shaking.'}; });
S('31·strc.s_period','31·strc','seconds','a tower’s first period',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' times the slow sway of a tall tower on a windy day at '+AT()+': once every '+n+' seconds.'}; });
S('31·strc.s_storey','31·strc','millimetres','a storey’s height',()=>{ const n=pk([3200,3600,4000,4400,4800]), w=pk(WHO); return {v:Q(n),story:w+' reads the drawings of a tall building at '+AT()+': each storey is '+n.toLocaleString('en-US')+' mm high.'}; });
S('31·strc.s_peak','31·strc','millimetres','a roof’s peak sway',()=>{ const n=pk([30,45,48,60,72,90,120]), w=pk(WHO); return {v:Q(n),story:w+' checks a tall building against a design shaking at '+AT()+': its first way moves the roof '+n+' mm at its peak.'}; });
