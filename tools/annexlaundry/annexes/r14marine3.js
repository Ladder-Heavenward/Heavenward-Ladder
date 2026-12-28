/* 14·marine3 How Does a Speedboat Climb Onto the Plane? (boats and ships, rung 14). Techniques: planing, hump, trim, tilt, catamaran, foil.
   Numbers only from the page: lift figure 0.8 times the slope, friction figure 0.003, so the bottom's drag is W·s + 0.003W/(0.8s),
   least where the two parts are equal (slope about 1/16, lift over drag about 8); wet area as one over the speed squared; table drags
   1900 to 3150 N at the hump, thrusts 3000 to 4200 N; thrust 0.6 m below the pin, rams 0.15 m from it, two rams of about 16 cm²
   (0.0016 m²); a catamaran's whole weight at half the distance between hull centres (2.4 m, 1.2 m); sea water 1025 kg a cubic metre,
   foil at 8 or 12 m/s, lift figure 0.6, lift over drag 12. Other slopes, lever arms, ram faces, gaps, speeds and lift figures are made-up cases.
   No number link: every technique here works on amounts with units, so all are stations. */
//@st
const PS_r14marine3=u=>{ const BS={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)(.*)$/.exec(String(u||'')); if(!m) return null; for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['centi',-2],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS[b]&&w!=='centi') return {e,lo:BS[b][0],hi:BS[b][1]}; } return null; };
const OK_r14marine3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const P=PS_r14marine3(u); if(!P) return !!nice(v);
  for(const E of [9,6,3,0,-3,-6,-9]){ if(E<P.lo||E>P.hi) continue; const k=P.e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r14marine3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14marine3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r14marine3=a=>a.p/a.q;
/* planing: square metres of wet bottom at one speed to the wet area at k times the speed, one over the speed squared */
T('14·marine3.wet','14·marine3','square metres','square metres','the planing technique',
  q=>{ if(!(q.v.p>0)||F_r14marine3(q.v)>40) return null; const k=pk([Q(2),Q(3,2),Q(4,3),Q(3),Q(1,2)].filter(k=>OK_r14marine3(qd(q.v,qm(k,k)),'square metres')&&V_r14marine3(qd(q.v,qm(k,k)),'square metres',[[qd(q.v,k),''],[qm(q.v,qm(k,k)),''],[qm(q.v,k),''],[q.v,'']]).length===3)); return k?{k}:null; },
  p=>'that is the wet area of a planing hull’s bottom at one speed; held up by the water it strikes, with the same weight and running slope, it needs a wet area in proportion to one over the speed squared: find the wet area at '+({'2':'twice','3':'three times','1/2':'half'}[qs(p.k)]||qs(p.k)+' times')+' that speed, in square metres',
  (p,x)=>qd(x,qm(p.k,p.k)),
  (p,x)=>V_r14marine3(qd(x,qm(p.k,p.k)),'square metres',[[qd(x,p.k),'the area is taken to fall as one over the speed, not its square'],[qm(x,qm(p.k,p.k)),'the faster hull is taken to stay wetter'],[qm(x,p.k),'the area is taken to grow with the speed'],[x,'the wet area is taken not to change with speed']]));
/* hump: newtons of thrust at the hump speed to the spare thrust beyond the hump drag */
T('14·marine3.spare','14·marine3','newtons','newtons','the hump technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const D=pk([1900,2200,2300,2700,3150].filter(D=>F_r14marine3(q.v)>D*1.1&&F_r14marine3(q.v)<3*D&&OK_r14marine3(qa(q.v,Q(-D)),'newtons')&&V_r14marine3(qa(q.v,Q(-D)),'newtons',[[qa(q.v,Q(D)),''],[Q(D),''],[q.v,''],[qa(q.v,Q(-2*D)),'']]).length===3)); return D?{D}:null; },
  p=>'that is the thrust a planing boat’s propeller gives at its hump speed, where the hump drag is '+p.D.toLocaleString('en-US')+' newtons; only what the thrust gives beyond the drag speeds the boat on over the hump: find that spare thrust in newtons',
  (p,x)=>qa(x,Q(-p.D)),
  (p,x)=>V_r14marine3(qa(x,Q(-p.D)),'newtons',[[qa(x,Q(p.D)),'the drag is added to the thrust'],[Q(p.D),'the hump drag itself is given'],[x,'the whole thrust is taken as spare'],[qa(x,Q(-2*p.D)),'the drag is taken off twice']]),{par:1});
/* trim: newtons of weight to the bottom's drag at a running slope s, W·s + 0.003W/(0.8s) */
T('14·marine3.drag','14·marine3','newtons','newtons','the trim technique',
  q=>{ if(!(q.v.p>0)) return null; const s=pk([[Q(1,20),'1/20'],[Q(1,10),'1/10'],[Q(1,40),'1/40'],[Q(3,40),'3/40']].filter(([s])=>OK_r14marine3(qa(qm(q.v,s),qd(qm(q.v,Q(3,800)),s)),'newtons'))); return s?{s:s[0],t:s[1]}:null; },
  p=>'that is the weight of a planing hull whose bottom runs at a slope of '+p.t+', its rise over its length; the water’s push leans back by the slope, giving the weight times the slope, and the friction part, with a friction figure of 0.003 and a lift figure of 0.8 times the slope, is 0.003 times the weight over 0.8 times the slope: find the bottom’s drag, the two parts together, in newtons',
  (p,x)=>qa(qm(x,p.s),qd(qm(x,Q(3,800)),p.s)),
  (p,x)=>V_r14marine3(qa(qm(x,p.s),qd(qm(x,Q(3,800)),p.s)),'newtons',[[qm(x,p.s),'only the lean of the push is counted'],[qd(qm(x,Q(3,800)),p.s),'only the friction part is counted'],[qa(qm(x,p.s),qm(qm(x,Q(3,800)),p.s)),'the slope is put on top in the friction part'],[qm(Q(2),qm(x,p.s)),'the two parts are taken as equal at this slope']]));
/* tilt: newtons of full thrust to the push the trim rams must hold, by the lever law about the pin */
T('14·marine3.ram','14·marine3','newtons','newtons','the tilt technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(3,5),Q(3,20),'0.6','0.15'],[Q(1,2),Q(1,10),'0.5','0.1'],[Q(3,5),Q(1,5),'0.6','0.2'],[Q(9,20),Q(3,20),'0.45','0.15']].filter(c=>OK_r14marine3(qm(q.v,qd(c[0],c[1])),'newtons'))); return c?{a:c[0],b:c[1],at:c[2],bt:c[3]}:null; },
  p=>'that is an outboard’s full thrust, acting '+p.at+' m below the pin its leg swings on; the trim rams push '+p.bt+' m from the pin and must hold the leg, so by the lever law their push times their distance equals the thrust times its distance: find the rams’ push in newtons',
  (p,x)=>qm(x,qd(p.a,p.b)),
  (p,x)=>V_r14marine3(qm(x,qd(p.a,p.b)),'newtons',[[qm(x,qd(p.b,p.a)),'the two distances are turned over'],[x,'the rams are taken to push just the thrust'],[qm(x,p.a),'the thrust’s turning effect is taken as the push'],[qd(x,p.b),'the thrust’s own distance is left out']]));
/* tilt: newtons of ram push to the oil's push in kilopascals, over the rams' face */
T('14·marine3.oil','14·marine3','newtons','kilopascals','the tilt technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[16,'0.0016'],[20,'0.002'],[10,'0.001'],[25,'0.0025']].filter(c=>OK_r14marine3(qm(q.v,Q(10,c[0])),'kilopascals'))); return c?{c:c[0],t:c[1]}:null; },
  p=>'that is the push two trim rams must give together; their pistons have '+p.c+' square centimetres of face in all, '+p.t+' square metres, and the oil’s push is the force over the area: find it in kilopascals',
  (p,x)=>qm(x,Q(10,p.c)),
  (p,x)=>V_r14marine3(qm(x,Q(10,p.c)),'kilopascals',[[qd(x,Q(p.c)),'newtons a square centimetre are taken as kilopascals, one place out'],[qm(x,Q(20,p.c)),'only one ram’s face is used'],[qm(x,Q(10000,p.c)),'the pascals are taken as kilopascals'],[qm(x,Q(1,10*p.c)),'the area is put on top']]));
/* catamaran: newtons of weight to the most righting effect, the weight at half the distance between hull centres */
T('14·marine3.right','14·marine3','newtons','newton metres of turning push','the catamaran technique',
  q=>{ if(!(q.v.p>0)) return null; const g=pk([[Q(12,5),'2.4'],[Q(2),'2'],[Q(3),'3'],[Q(16,5),'3.2']].filter(g=>OK_r14marine3(qm(q.v,qd(g[0],Q(2))),'newton metres of turning push'))); return g?{g:g[0],t:g[1]}:null; },
  p=>'that is the weight of a catamaran whose hull centres are '+p.t+' m apart; heeled until the high hull just lifts, its whole weight acts at half that distance from the low hull’s centre: find the righting effect in newton metres',
  (p,x)=>qm(x,qd(p.g,Q(2))),
  (p,x)=>V_r14marine3(qm(x,qd(p.g,Q(2))),'newton metres of turning push',[[qm(x,p.g),'the whole distance between the hulls is used'],[qm(x,qd(p.g,Q(4))),'the weight is shared between the hulls and halved again'],[qd(x,qd(p.g,Q(2))),'the weight is divided by the arm']]));
/* foil: square metres of foil to newtons of lift, half the density times the speed squared times the area times the lift figure */
T('14·marine3.foil','14·marine3','square metres','newtons','the foil technique',
  q=>{ if(!(q.v.p>0)||F_r14marine3(q.v)>3) return null; const c=pk([[8,Q(3,5),'0.6'],[10,Q(1,2),'0.5'],[12,Q(2,5),'0.4'],[6,Q(3,5),'0.6'],[10,Q(2,5),'0.4']].filter(c=>OK_r14marine3(qm(q.v,qm(Q(1025*c[0]*c[0],2),c[1])),'newtons'))); return c?{v:c[0],c:c[1],t:c[2]}:null; },
  p=>'that is the area of a foil, a wing under a boat, moving at '+p.v+' m/s through sea water of 1025 kilograms a cubic metre with a lift figure of '+p.t+'; its lift is half the density times the speed squared times the area times the lift figure: find the lift in newtons',
  (p,x)=>qm(x,qm(Q(1025*p.v*p.v,2),p.c)),
  (p,x)=>V_r14marine3(qm(x,qm(Q(1025*p.v*p.v,2),p.c)),'newtons',[[qm(x,qm(Q(1025*p.v*p.v),p.c)),'the half is left out'],[qm(x,qm(Q(1025*p.v,2),p.c)),'the speed is not squared'],[qm(x,Q(1025*p.v*p.v,2)),'the lift figure is left out']]));
/* foil: newtons carried to the watts needed, the weight over the lift over drag, times the speed */
T('14·marine3.power','14·marine3','newtons','watts','the foil technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[12,12],[12,8],[10,10],[12,6],[8,10]].filter(c=>OK_r14marine3(qm(q.v,Q(c[1],c[0])),'watts'))); return c?{L:c[0],v:c[1]}:null; },
  p=>'that is the weight of a boat flying clear on its foils at '+p.v+' m/s, with a lift over drag of '+p.L+'; the drag is the weight over the lift over drag, and the power is the drag times the speed: find the power in watts',
  (p,x)=>qm(x,Q(p.v,p.L)),
  (p,x)=>V_r14marine3(qm(x,Q(p.v,p.L)),'watts',[[qm(x,Q(p.v)),'the weight is taken as the drag'],[qd(x,Q(p.L)),'the drag is given, not the power'],[qm(x,Q(p.v*p.L)),'the weight is multiplied by the lift over drag'],[qm(x,Q(p.L,p.v)),'the lift over drag and the speed are swapped']]));
//@src
S('14·marine3.s_boat','14·marine3','newtons','a runabout’s weight',()=>{ const n=pk([8000,9000,10000,12000,15000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a runabout with its fuel and crew on a lift scale at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('14·marine3.s_wet','14·marine3','square metres','a planing bottom’s wet patch',()=>{ const n=pk([Q(2),Q(3),Q(4),Q(5),Q(12,5)]), w=pk(WHO); return {v:n,story:w+' marks the wet patch on a runabout’s bottom at a slow plane at '+AT()+': '+(n.q===1?String(n.p):'2.4')+' square metres.'}; });
S('14·marine3.s_push','14·marine3','newtons','an outboard’s thrust',()=>{ const n=pk([3000,3600,3900,4200]), w=pk(WHO); return {v:Q(n),story:w+' reads an outboard’s thrust at the hump speed off a test rig at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
