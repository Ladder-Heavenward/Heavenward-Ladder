/* 13·auto How Does a Brake Turn Speed Into Heat? (road vehicles, rung 13). Techniques: disc, shoe, two-circuit, servo, fade.
   Numbers only from the page: piston 23 cm², fluid at 60 bar (6,000 kPa), clamp 13,800 N on each face, grip share 0.4 (hot 0.3), pads
   0.11 m out; shoe arms 0.18 m (push), 0.09 m (lining), 0.10 m (drag); 6 cm³ to a full stop, master 3 or 2 cm², pedal ratio 4; suction
   0.65 bar (65 kPa) below the open air, skin 450 cm², rubber-disc gain 4. Other areas, radii, grip shares and gains are cases.
   No link: the fade technique sorts three causes of a soft or hard pedal; its only numbers, 230 and 155 °C, are one fluid's readings. */
//@nl
const W_r13auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-circuit: front and back split, the share of the braking left when one circuit leaks */
nl('13·auto.split',{cite:'the two-circuit technique',mk:()=>({lost:'front'}),
  say:(p,x,nm)=>'a car’s front wheels do '+nm+' percent of its braking, and its tandem master cylinder feeds one circuit to the front wheels and one to the back; give the percent of the braking left when the '+p.lost+' circuit leaks',
  f:(x,p)=>{ const n=wh(x); return n&&n>=50&&n<=95?Q(p.lost==='front'?100-n:n):null; },
  w:(x,p)=>{ const n=wh(x), r=p.lost==='front'?100-n:n; return W_r13auto(Q(r),[['the circuits are swapped: the share of the circuit that leaked is given',100-r],['the diagonal split’s half is used, though the split is front and back',50],['the front share is halved, as if each circuit fed one front wheel',Q(n,2)],['nothing is taken to brake once a circuit leaks',null]]); },
  ln:(x,p,r)=>p.lost==='front'?'the back circuit is left: 100 − '+qs(x)+' = '+r:'the front circuit is left: '+r});
sd('13·auto.shares','13·auto','front shares of braking, in percent',()=>pick([60,65,70,75,80]));
//@st
const SI_r13auto=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13auto=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r13auto(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r13auto=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13auto(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const N_r13auto=[0,-6], ML_r13auto=[-3,-3,0];
const pick_r13auto=(cases,F,W,si,q)=>{ const cs=cases.filter(p=>OK_r13auto(F(p,q.v),si)&&W(p,q.v).length>=2); return cs.length?pk(cs):null; };
/* disc: fluid pressure to the clamp on each face, the pressure times the one piston's area; a floating caliper gives each face all of it */
const F_r13auto_clamp=(p,x)=>qm(x,Q(p.a,10)),
  W_r13auto_clamp=(p,x)=>V_r13auto(F_r13auto_clamp(p,x),[[qm(x,Q(p.a,20)),'the push is shared between the two faces, though the sliding body gives each face all of it'],[qm(x,Q(p.a,10000)),'the kilopascals are taken as pascals'],[qm(x,Q(p.a,5)),'the clamps on the two faces are added together'],[qm(x,Q(p.a)),'a square centimetre is taken as a thousandth of a square metre']],N_r13auto);
T('13·auto.clamp','13·auto','kilopascals','newtons','the disc technique',
  q=>pick_r13auto([20,23,25,30,40,16].map(a=>({a})),F_r13auto_clamp,W_r13auto_clamp,N_r13auto,q),
  p=>'that is the pressure of the brake fluid at a floating caliper whose one piston has an area of '+p.a+' cm², a square centimetre being a ten-thousandth of a square metre; the piston’s push, the pressure times its area, presses the inner pad, and the body slides to pull the outer pad on with the same push: find the clamp on each face, in newtons',
  F_r13auto_clamp,W_r13auto_clamp);
/* disc: the clamp on each face to the turning effect, clamp × grip share × two faces × the pads' radius */
const F_r13auto_disc=(p,x)=>qm(x,qm(Q(2),qm(p.mu,p.r))),
  W_r13auto_disc=(p,x)=>V_r13auto(F_r13auto_disc(p,x),[[qm(x,qm(p.mu,p.r)),'only one face is counted'],[qm(x,qm(Q(2),p.r)),'the grip share is left out'],[qm(x,qm(Q(4),qm(p.mu,p.r))),'the pads’ distance is taken across the disc, not from its middle'],[qd(qm(x,qm(Q(2),p.mu)),p.r),'the radius divides instead of multiplies']]);
T('13·auto.disc','13·auto','newtons','newton metres of turning push','the disc technique',
  q=>pick_r13auto([Q(2,5),Q(3,10)].flatMap(mu=>[Q(11,100),Q(1,10),Q(3,25),Q(3,20)].map(r=>({mu,r}))),F_r13auto_disc,W_r13auto_disc,null,q),
  p=>'that is the clamp on each face of a disc brake; its pads grip with a grip share of '+qf(p.mu)+' and press '+qf(p.r)+' m from the middle of the disc, and the turning effect is the clamp times the grip share times the two faces times the pads’ radius: find the turning effect, in newton metres',
  F_r13auto_disc,W_r13auto_disc);
/* shoe: the push on a leading shoe to the drum's press, push × 0.18 ÷ (0.09 − grip share × 0.10) */
const F_r13auto_shoe=(p,x)=>qm(x,qd(Q(18,100),qa(Q(9,100),qn(qm(p.mu,Q(1,10)))))),
  W_r13auto_shoe=(p,x)=>V_r13auto(F_r13auto_shoe(p,x),[[qm(x,Q(2)),'the drag’s help is left out, as for a plain clamp'],[qm(x,qd(Q(18,100),qa(Q(9,100),qm(p.mu,Q(1,10))))),'the drag is taken to lift the shoe off, as on the trailing shoe'],[qm(F_r13auto_shoe(p,x),p.mu),'the drag is given, not the press'],[qm(x,qd(qa(Q(9,100),qn(qm(p.mu,Q(1,10)))),Q(18,100))),'the arms are turned over']],N_r13auto);
T('13·auto.shoe','13·auto','newtons','newtons','the shoe technique',
  q=>pick_r13auto([Q(2,5),Q(3,10),Q(1,5),Q(1,2)].map(mu=>({mu})),F_r13auto_shoe,W_r13auto_shoe,N_r13auto,q),
  p=>'that is the push on a leading drum-brake shoe, 0.18 m from its pivot; the lining presses on the drum 0.09 m from the pivot, and its drag, '+qf(p.mu)+' of the press, acts 0.10 m from the pivot and turns the shoe further in; balancing turning effects about the pivot, the press is the push times 0.18 over 0.09 less '+qf(p.mu)+' times 0.10: find the drum’s press, in newtons',
  F_r13auto_shoe,W_r13auto_shoe);
/* servo: the suction below the open air to the most the servo adds, the difference times the skin's area */
const F_r13auto_servo=(p,x)=>qm(x,Q(p.a,10)),
  W_r13auto_servo=(p,x)=>V_r13auto(F_r13auto_servo(p,x),[[qm(x,Q(p.a,10000)),'the kilopascals are taken as pascals'],[qm(x,Q(p.a,40)),'the rubber disc’s gain of 4 is taken to divide the servo’s push'],[qm(x,Q(4*p.a,10)),'the rubber disc’s gain of 4 is put on the suction’s push as well'],[qm(x,Q(p.a)),'a square centimetre is taken as a thousandth of a square metre']],N_r13auto);
T('13·auto.servo','13·auto','kilopascals','newtons','the servo technique',
  q=>pick_r13auto([300,400,450,500,600].map(a=>({a})),F_r13auto_servo,W_r13auto_servo,N_r13auto,q),
  p=>'that is how far below the open air an engine’s suction holds the front chamber of a suction servo whose rubber skin has an area of '+p.a+' cm², a square centimetre being a ten-thousandth of a square metre; with the back chamber open to the air, the difference times the area pushes the plate: find the most the suction can add, in newtons',
  F_r13auto_servo,W_r13auto_servo);
/* servo: the most the suction adds to the rod's push at the run-out point, where (gain − 1) × push uses it all */
const F_r13auto_run=(p,x)=>qd(x,Q(p.k-1)),
  W_r13auto_run=(p,x)=>V_r13auto(F_r13auto_run(p,x),[[qd(x,Q(p.k)),'the whole output is taken to come from the suction'],[qm(x,Q(p.k-1)),'the share is multiplied instead of divided'],[qd(x,Q(p.k+1)),'the foot’s push is added to the gain'],[x,'the run-out point is taken where the foot gives as much as the suction']],N_r13auto);
T('13·auto.runout','13·auto','newtons','newtons','the servo technique',
  q=>pick_r13auto([3,4,5].map(k=>({k})),F_r13auto_run,W_r13auto_run,N_r13auto,q),
  p=>'that is the most a suction servo can add; its rubber disc gives a gain of '+p.k+', so the output is '+p.k+' times the rod’s push and the servo adds '+(p.k-1)+' times it, until the run-out point where the suction is all used: find the rod’s push at the run-out point, in newtons',
  F_r13auto_run,W_r13auto_run);
/* two-circuit: the fluid the brakes take to the foot's travel, volume ÷ master area × pedal ratio */
const F_r13auto_trav=(p,x)=>qm(x,Q(p.r,p.a)),
  W_r13auto_trav=(p,x)=>V_r13auto(F_r13auto_trav(p,x),[[qd(x,Q(p.a)),'the pedal ratio is left out: the master piston’s travel is given'],[qd(x,Q(p.a*p.r)),'the pedal ratio divides the travel instead of multiplying it'],[qm(x,Q(p.a*p.r)),'the volume is multiplied by the area instead of divided'],[qm(x,Q(p.r*p.a,1)),'the area is put on top']]);
T('13·auto.travel','13·auto','millilitres','centimetres','the two-circuit technique',
  q=>pick_r13auto([2,3,4].flatMap(a=>[4,5].map(r=>({a,r}))).filter(p=>qf(q.v)*p.r/p.a<=40),F_r13auto_trav,W_r13auto_trav,null,q),
  p=>'that is the fluid a car’s brakes take to reach a full stop, pushed out by a master cylinder of '+p.a+' cm²; liquid hardly squeezes, so the piston’s travel is the volume over its area (a millilitre is a cubic centimetre), and the pedal’s ratio of '+p.r+' makes the foot travel '+p.r+' times as far: find the foot’s travel, in centimetres',
  F_r13auto_trav,W_r13auto_trav);
//@src
S('13·auto.s_fluid','13·auto','kilopascals','brake fluid in a hard stop',()=>{ const n=pk([4000,5000,6000,8000]), w=pk(WHO); return {v:Q(n),story:w+' reads the brake fluid at a front caliper during a hard stop at '+AT()+': '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('13·auto.s_suck','13·auto','kilopascals','an engine’s suction',()=>{ const n=pk([50,60,65,70]), w=pk(WHO); return {v:Q(n),story:w+' tests an engine at '+AT()+': its suction holds the air intake '+n+' kilopascals below the open air.'}; });
S('13·auto.s_vol','13·auto','millilitres','fluid to a full stop',()=>{ const n=pk([4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' bleeds a car’s brakes at '+AT()+' and finds they take '+n+' millilitres of fluid to reach a full stop.'}; });
