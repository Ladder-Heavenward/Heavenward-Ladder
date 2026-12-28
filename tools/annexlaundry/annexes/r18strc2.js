/* 18·strc2 How Do You Find the Force in Any Bar of a Truss? (structural engineering, rung 18). Techniques: any-cut, slant-lean,
   curved-chord, roof-form, joint-movement, sideways, weakest-bar. Numbers only from the page or textbook constants: a slant carries its
   panel's shear scaled by its length over the depth (15 kN in a 4 by 4 panel); the bottom chord pulls the bending over the depth
   (100 ÷ 10/3 = 30); a bar stretches by T ℓ/(E A), steel's E about 200 kN per mm² (4 kN on 2 m of 100 mm² gives 0.4 mm); a floor's
   push shared by stiffness (brace 30, frames 5 and 5 kN/mm: the brace takes 3/4), a storey sways by its push over its stiffness
   (30 ÷ 10 = 3 mm); a bar fails at its capacity over its force for a load of one. Panels of 3-4-5 shape, other stiffnesses,
   lengths, areas and shares of the load are made-up cases. Units: kilonewtons, kilonewton metres of turning (the bending), millimetres,
   newtons; no new unit.
   No link: any-cut (its arms come from a line's distance to a point, roots of 5 on the page; with level chords it is the slant-lean
   link); roof-form (lifting the tie grows the forces only roughly, as the page says). */
//@st
const B_r18strc2=BigInt, PR_r18strc2=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18strc2={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18strc2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18strc2){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18strc2[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18strc2[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18strc2(Math.round(v.p)), d=B_r18strc2(v.q); if(k>=0) n*=B_r18strc2(10)**B_r18strc2(k); else d*=B_r18strc2(10)**B_r18strc2(-k); if(n%d!==B_r18strc2(0)) continue; const t=n/d; if(t>=B_r18strc2(10)&&t<B_r18strc2(10000)) return true; } return false; };
const V_r18strc2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18strc2(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18strc2=v=>v.p/v.q;
/* slant-lean: a panel's shear to the force in its slant, scaled by the slant's length over the depth (walked back too) */
T('18·strc2.slant','18·strc2','kilonewtons','kilonewtons','the slant-lean technique',
  q=>{ if(!(q.v.p>0)||F_r18strc2(q.v)>9000) return null; const c=pk([[4,3,5],[3,4,5],[6,8,10],[8,6,10],[12,5,13],[5,12,13]].filter(([w,d,l])=>OK_r18strc2(qm(q.v,Q(l,d)),'kilonewtons'))); return c?{w:c[0],d:c[1],l:c[2],dn:pk([true,false])}:null; },
  p=>'that is the shear in one panel of a truss with level chords on two supports, the support’s push less the loads on that side; the panel is '+p.w+' m wide and '+p.d+' m deep, its slant '+p.l+' m long and leaning '+(p.dn?'down toward the middle, so pulled':'up toward the middle, so pushed')+', and the slant’s part up carries the shear: find the size of the force in the slant in kilonewtons',
  (p,x)=>qm(x,Q(p.l,p.d)),
  (p,x)=>V_r18strc2(qm(x,Q(p.l,p.d)),[[x,'the shear is taken as the force in the slant'],[qm(x,Q(p.l,p.w)),'the panel’s width is used in place of its depth'],[qm(x,Q(p.d,p.l)),'the length and the depth are turned over'],[qm(x,Q(p.w,p.d)),'the part across is given, not the force along the slant']],'kilonewtons'));
/* curved-chord: the bending at a joint to the bottom chord's pull, bending over the depth there (walked back too) */
T('18·strc2.chord','18·strc2','kilonewton metres of turning','kilonewtons','the curved-chord technique',
  q=>{ if(!(q.v.p>0)||F_r18strc2(q.v)>60000) return null; const d=pk([Q(2),Q(3),Q(4),Q(6),Q(10,3),Q(16,3),Q(3,2),Q(5,2),Q(5),Q(8),Q(9,2),Q(5,4)].filter(d=>OK_r18strc2(qd(q.v,d),'kilonewtons'))); return d?{d}:null; },
  p=>'that is the bending at one joint of a truss, the turning effect about it of the support and the loads on one side; cut there and turn about the top joint, '+qs(p.d)+' m above the bottom chord, and only the bottom chord’s pull turns back: find that pull in kilonewtons',
  (p,x)=>qd(x,p.d),
  (p,x)=>V_r18strc2(qd(x,p.d),[[qm(x,p.d),'the bending is multiplied by the depth'],[x,'the depth is left out'],[qd(x,qm(p.d,Q(2))),'the bending is shared between the two chords'],[qd(x,qa(p.d,Q(1))),'a metre is added to the depth']],'kilonewtons'));
/* joint-movement: a bar's pull to its stretch, T ℓ/(E A), steel's E 200 kN per mm² */
T('18·strc2.stretch','18·strc2','kilonewtons','millimetres','the joint-movement technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18strc2(q.v)>2000) return null; const m=pk([[Q(2),100],[Q(5,2),250],[Q(3),150],[Q(4),100],[Q(3),250],[Q(2),50],[Q(6),300],[Q(3,2),75]].filter(([l,a])=>OK_r18strc2(qm(q.v,qd(qm(l,Q(1000)),Q(200*a))),'millimetres'))); return m?{l:m[0],a:m[1],k:qd(qm(m[0],Q(1000)),Q(200*m[1]))}:null; },
  p=>'that is the pull in a steel bar '+qs(p.l)+' m long with an area of '+p.a+' mm²; steel’s stiffness E is about 200 kilonewtons a square millimetre, and a bar stretches by its pull times its length over E times its area: find the stretch in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r18strc2(qm(x,p.k),[[qd(qm(x,p.l),Q(200*p.a)),'the length is kept in metres'],[qd(qm(x,qm(p.l,Q(1000))),Q(200)),'the area is left out'],[qd(qm(x,qm(p.l,Q(1000))),Q(p.a)),'the stiffness E is left out'],[qd(x,p.k),'the pull is divided by the length over E times the area']],'millimetres'));
/* sideways: a floor's push to the brace's share, in proportion to stiffness (walked back too) */
T('18·strc2.share','18·strc2','kilonewtons','kilonewtons','the sideways technique',
  q=>{ if(!(q.v.p>0)||F_r18strc2(q.v)>9000) return null; const c=pk([[30,5],[20,5],[40,10],[10,5],[60,10],[15,5],[50,5]].filter(([b,f])=>OK_r18strc2(qm(q.v,Q(b,b+2*f)),'kilonewtons'))); return c?{b:c[0],f:c[1]}:null; },
  p=>'that is the sideways push on one floor, which moves as one; a brace of stiffness '+p.b+' kN/mm and two frames of '+p.f+' kN/mm each stand on it and share the push in proportion to stiffness: find the push the brace takes in kilonewtons',
  (p,x)=>qm(x,Q(p.b,p.b+2*p.f)),
  (p,x)=>V_r18strc2(qm(x,Q(p.b,p.b+2*p.f)),[[qm(x,Q(1,3)),'the push is shared equally among the three'],[qm(x,Q(p.b,p.b+p.f)),'only one frame is counted beside the brace'],[qm(x,Q(2*p.f,p.b+2*p.f)),'the frames’ share is given, not the brace’s'],[qm(x,Q(1,2)),'the brace and the frames are taken to take half each']],'kilonewtons'));
/* sideways: a storey's push to its sway, push over the storey's stiffness, the sum of its braces and frames */
T('18·strc2.sway','18·strc2','kilonewtons','millimetres','the sideways technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18strc2(q.v)>9000) return null; const m=pk([[30,5],[20,5],[40,10],[10,5],[60,10],[0,5],[0,10],[0,4]].filter(([b,f])=>OK_r18strc2(qd(q.v,Q(b+2*f)),'millimetres'))); return m?{b:m[0],f:m[1]}:null; },
  p=>'that is the sideways push a storey carries from all the floors above it; '+(p.b?'a brace of '+p.b+' kN/mm and two frames of '+p.f+' kN/mm each stand side by side in it':'it has no brace, only two frames of '+p.f+' kN/mm each side by side')+', so its stiffness is their sum: find how far the storey sways, in millimetres',
  (p,x)=>qd(x,Q(p.b+2*p.f)),
  (p,x)=>V_r18strc2(qd(x,Q(p.b+2*p.f)),[[qd(x,Q(p.b+p.f)),'only one frame is counted'],[qm(x,Q(p.b+2*p.f)),'the push is multiplied by the stiffness'],[qd(x,Q(p.b?p.b:p.f)),p.b?'the frames are left out, as if the brace stood alone':'one frame is taken to carry the push alone'],[qd(x,Q(p.b+4*p.f)),'each frame is counted twice']],'millimetres'));
/* weakest-bar: a bar's tested capacity to the load at which it fails, capacity over its force for a load of one (walked back too) */
T('18·strc2.weak','18·strc2','newtons','newtons','the weakest-bar technique',
  q=>{ if(!(q.v.p>0)||F_r18strc2(q.v)>9000) return null; const k=pk([Q(5,4),Q(5,3),Q(3,2),Q(2),Q(3,4),Q(5,2),Q(1,2),Q(5,8)].filter(k=>OK_r18strc2(qd(q.v,k),'newtons'))); return k?{k}:null; },
  p=>'that is the tested capacity of one bar of a model truss; the joint technique gives that bar a force '+qs(p.k)+' times any load hung on the truss: find the load at which that bar fails, in newtons',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r18strc2(qd(x,p.k),[[qm(x,p.k),'the capacity is multiplied by the bar’s force for a load of one'],[x,'the bar’s capacity is taken as the load'],[qd(x,qm(p.k,Q(2))),'the bar’s force is doubled for the two supports']],'newtons'));
//@src
S('18·strc2.s_bend','18·strc2','kilonewton metres of turning','the bending at a truss joint',()=>{ const n=pk([100,160,180,240,300,360]), w=pk(WHO); return {v:Q(n),story:w+' works out the bending at one joint of a bridge truss at '+AT()+': '+n+' kilonewton metres.'}; });
S('18·strc2.s_wind','18·strc2','kilonewtons','a gale’s push on a building',()=>{ const n=pk([10,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' works out the sideways push of a gale on a floor of a braced workshop at '+AT()+': '+n+' kilonewtons.'}; });
S('18·strc2.s_strand','18·strc2','newtons','a tested bundle of strands',()=>{ const n=pk([25,40,60,80,90,120]), w=pk(WHO); return {v:Q(n),story:w+' loads a glued bundle of dry spaghetti strands at '+AT()+' until it gives: '+n+' newtons.'}; });
