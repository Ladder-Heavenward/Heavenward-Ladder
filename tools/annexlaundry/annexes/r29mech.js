/* 29·mech How Does a Wing Hold a Plane Up? (mechanical, rung 29). Techniques: stream-plus-swirl (Γ ≈ 2wc), faster-on-top
   (Δp = 2ρVw), circulation-lift, turning-wing, stall, thin-air. The live web already holds 29·mech.thin, .weak, .vlift, .strip,
   .lift and .wing for the circulation-lift and thin-air techniques, so they get nothing new here.
   Numbers from the page: ρ = 1.2, V = 50 m/s, chord c = 1.5 m, w ≈ 5.5 m/s; a blade set at 18° meeting air at 14° has a tilt of 4°;
   W = ½ρV²S C_max with C_max = 1.5 (2.0 with flaps). Other chords, speeds and stall speeds are made-up cases.
   No link: the turning wing's own speed ωr brings in π, and its arrival angle an arctan, so only the set-less-arrival step is linked. */
//@nl
const W_r29mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* turning-wing: the tilt of a blade piece is the angle it is set at less the angle the air meets it at */
nl('29·mech.blade',{cite:'the turning-wing technique',mk:()=>({a:pick([8,10,12,14,16])}),
  say:(p,x,nm)=>'a piece of a propeller blade is set at '+nm+'° to the turning, and the plane’s speed and the blade’s own speed round add as two square arrows so that the air meets it at '+p.a+'° to the turning; give the blade piece’s tilt to the air, in degrees',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=60?Q(n-p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r29mech(Q(n-p.a),[['the arrival angle is added, not taken away',Q(n+p.a)],['the setting is taken as the tilt',Q(n)],['the arrival angle is taken as the tilt',Q(p.a)],['the tilt is measured from the plane’s line of flight, 90° less the setting',n<90?Q(90-n):null]]); },
  ln:(x,p,r)=>'tilt = setting − arrival = '+qs(x)+'° − '+p.a+'° = '+r+'°'});
sd('29·mech.angles','29·mech','blade settings in degrees',()=>pick([14,16,18,20,22,24,26,30]));
//@st
const S4_r29mech=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r29mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stream-plus-swirl: metres a second of the swirl's extra speed to the circulation, Γ ≈ (V + w)c − (V − w)c = 2wc */
T('29·mech.circ','29·mech','metres a second','square metres a second round the loop','the stream-plus-swirl technique',
  q=>{ const c=pk([Q(1),Q(3,2),Q(2),Q(5,2)].filter(c=>{ const v=qm(q.v,qm(c,Q(2))); return qf(q.v)<=30&&nice(v)&&S4_r29mech(v); })); return c?{c,cs:String(c.p/c.q)}:null; },
  p=>'that is the extra speed a swirl round a wing adds over its top and takes away underneath; the wing’s chord is '+p.cs+' m, and adding the speed along the top one way and back underneath, the stream’s part cancels and leaves Γ ≈ 2wc: find the circulation in square metres a second',
  (p,x)=>qm(x,qm(p.c,Q(2))),
  (p,x)=>V_r29mech(qm(x,qm(p.c,Q(2))),[[qm(x,p.c),'only the top is counted, w c'],[qm(x,Q(2)),'the chord is left out'],[qm(x,qm(p.c,Q(4))),'the top and the bottom are each counted twice']]));
/* faster-on-top: metres a second of swirl speed to kilopascals of lift pressure, Δp = 2ρVw, ρ = 1.2 */
T('29·mech.dp','29·mech','metres a second','kilopascals','the faster-on-top technique',
  (q,c)=>{ const V=pk([25,50,75,100,125,250].filter(V=>{ const v=qm(q.v,Q(12*V,5000)); return qf(q.v)<=30&&nice(v)&&S4_r29mech(v); })); return V?{V}:null; },
  p=>'that is the extra speed a swirl gives the air over a wing’s top, the air streaming past at '+p.V+' metres a second with density 1.2 kilograms a cubic metre; pressure plus ½ρv² stays the same, so the pressure below beats the pressure above by 2ρVw: find that difference in kilopascals',
  (p,x)=>qm(x,Q(12*p.V,5000)),
  (p,x)=>V_r29mech(qm(x,Q(12*p.V,5000)),[[qm(x,Q(6*p.V,5000)),'the 2 is lost, as if only the top were faster'],[qm(x,Q(12*p.V,5)),'the pascals are not turned into kilopascals'],[qm(qm(x,x),Q(12,5000)),'the swirl speed is squared in place of V w']]));
/* stall: newtons of weight to the wing area that just holds it at the stall speed, S = W/(½ρV²C_max) */
T('29·mech.area','29·mech','newtons','square metres','the stall technique',
  q=>{ const cs=[[20,Q(3,2)],[25,Q(2)],[30,Q(3,2)],[30,Q(2)],[20,Q(2)],[40,Q(3,2)]].filter(([V,C])=>{ const v=qd(q.v,qm(Q(3*V*V,5),C)); return qf(q.v)<=30000&&nice(v)&&S4_r29mech(v)&&qf(v)>=1; }); const c=pk(cs); return c?{V:c[0],C:c[1]}:null; },
  p=>'that is the weight of a light plane; its wing has a most-lift figure C_max of '+qs(p.C)+', the air’s density is 1.2 kilograms a cubic metre, and it is to stall at exactly '+p.V+' metres a second, where W = ½ρV²S C_max: find the wing area in square metres',
  (p,x)=>qd(x,qm(Q(3*p.V*p.V,5),p.C)),
  (p,x)=>V_r29mech(qd(x,qm(Q(3*p.V*p.V,5),p.C)),[[qd(x,qm(Q(6*p.V*p.V,5),p.C)),'the ½ is left out'],[qd(x,qm(Q(3*p.V,5),p.C)),'the speed is not squared'],[qd(x,Q(3*p.V*p.V,5)),'C_max is left out']]));
//@src
S('29·mech.s_plane','29·mech','newtons','a light plane’s weight',()=>{ const n=pk([7200,8640,10800,12960]), w=pk(WHO); return {v:Q(n),story:w+' weighs a light plane, fuelled and loaded, at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('29·mech.s_tunnel','29·mech','metres a second','a wing in a wind tunnel',()=>{ const n=pk([2,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' tests a tilted wing in a wind tunnel at '+AT()+': the air runs '+n+' metres a second faster over its top than the stream.'}; });
