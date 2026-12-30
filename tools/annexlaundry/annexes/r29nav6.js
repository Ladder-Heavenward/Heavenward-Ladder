/* 29·nav6 What Shape Is the Earth, Exactly? (navigation). Techniques: two-radii, reversible-pendulum, gravity-flattening,
   shell-potential, potential-number, plumb-lean, model-change, oval-route. Numbers only from the page: k² = h₁h₂ and a beat as a
   pendulum the gap long; f ≈ (5/2)m − (g_p − g_e)/g_e, m ≈ 3.468 and the rise ≈ 5.302 thousandths; N = T/g, 294 m²/s² over g
   gives 30 m (g taken as 9.8 here, a textbook value); the scale change s X, s = 10⁻⁶ on 4 000 km, 4 m.
   No link: the two radii and the oval route need W = √(1 − e² sin²φ), not exact; the plumb lean's 1/206 265 a second gives no
   tidy answer; the potential number is the same step as the shell height run the other way, so it shares the back walk. */
//@nl
/* gravity-flattening: f = (5/2) m − rise, both in thousandths */
nl('29·nav6.flat',{cite:'the gravity-flattening technique',mk:()=>({r:pick([4,5,6])}),
  say:(p,x,nm)=>'a spun oval’s spin share m, the spin’s outward push at the equator over equator gravity, is '+nm+' thousandths, and gravity rises from equator to pole by a share of '+p.r+' thousandths; give the flattening in thousandths, five halves of m less the rise',
  f:(x,p)=>{ const r=qsub(qm(Q(5,2),x),Q(p.r)); return x.p>0&&qlt(x,Q(20))&&r.p>0?r:null; },
  w:(x,p)=>{ const r=qsub(qm(Q(5,2),x),Q(p.r)), o=[]; [['the rise is added, not taken off',qa(qm(Q(5,2),x),Q(p.r))],['the rise is left out',qm(Q(5,2),x)],['m is taken whole, not five halves of it',qsub(x,Q(p.r))],['five halves is turned over to two fifths',qsub(qm(Q(2,5),x),Q(p.r))]].forEach(([why,v])=>{ if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[1],v))) o.push([why,v]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'5/2 × '+qs(x)+' − '+p.r+' = '+r});
/* reversible-pendulum: equal beats from edges h₁ and h₂ on opposite sides give k² = h₁h₂ */
nl('29·nav6.edges',{cite:'the reversible-pendulum technique',mk:()=>({h:pick([4,5,6,8,9,10,12,15,20])}),
  say:(p,x,nm)=>'a bar beats equally when hung from an edge '+nm+' cm from its centre of mass and from an edge on the other side '+p.h+' cm from it; give k², its rotational inertia about the centre over its mass, in square centimetres',
  f:(x,p)=>{ const a=wh(x); return a&&a>0&&a!==p.h&&a*p.h<=999?Q(a*p.h):null; },
  w:(x,p)=>{ const a=wh(x), r=Q(a*p.h), o=[]; [['the gap between the edges is taken as k²',Q(a+p.h)],['the gap is squared',Q((a+p.h)*(a+p.h))],['the nearer edge alone is squared',Q(Math.min(a,p.h)*Math.min(a,p.h))],['the farther edge alone is squared',Q(Math.max(a,p.h)*Math.max(a,p.h))]].forEach(([why,v])=>{ if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[1],v))) o.push([why,v]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'k² = h₁h₂ = '+qs(x)+' × '+p.h+' = '+r});
sd('29·nav6.vals','29·nav6','spin shares in thousandths and edge distances in cm',()=>pick([3,4,6,7,8,10,12,14,16]));
//@st
const D1_r29nav6=v=>{ if(!v||!(v.p>0)||v.q<1) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r29nav6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D1_r29nav6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shell-potential: the leftover potential T to the shell height N = T/g, g taken as 9.8 */
T('29·nav6.shell','29·nav6','joules a kilogram','metres','the shell-potential technique',
  q=>{ const v=qd(q.v,Q(49,5)); return qf(q.v)<=2000&&qf(v)>=1&&qf(v)<=200&&D1_r29nav6(v)?{}:null; },
  ()=>'that is the leftover potential at a point on the reference oval, the earth’s potential less the oval’s; going up, the potential falls by g for each metre, so the level shell lies T/g above the oval: taking g as 9.8 metres a second squared, find the shell height in metres',
  (p,x)=>qd(x,Q(49,5)),
  (p,x)=>V_r29nav6(qd(x,Q(49,5)),[[qm(x,Q(49,5)),'the potential is multiplied by g'],[qd(x,Q(10)),'g is rounded to 10'],[x,'the leftover potential is read as a height'],[qd(x,Q(98)),'g is taken as 98']]));
/* model-change: a mark's distance along one axis to the shift a scale change of s parts in a million gives, s X */
T('29·nav6.scale','29·nav6','kilometres','millimetres','the model-change technique',
  q=>{ const s=pk([Q(1),Q(2),Q(1,2),Q(3,2)].filter(s=>{ const v=qm(q.v,s); return qf(q.v)>=100&&qf(q.v)<=7000&&D1_r29nav6(v); })); return s?{s}:null; },
  p=>'that is one earth-frame part of a mark’s place, its distance from the earth’s centre along one axis; the new earth model differs in scale by '+qs(p.s)+' part'+(qe(p.s,Q(1))?'':'s')+' in a million, so that part shifts by s X: find the shift in millimetres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r29nav6(qm(x,p.s),[[qm(x,qm(p.s,Q(2))),'the shift is doubled, as if the scale stretched the mark from both ends'],[qd(x,p.s),'the part is divided by the scale change'],[qm(x,qm(p.s,Q(1,1000))),'a part in a million of a kilometre is taken as a micrometre']]));
//@src
S('29·nav6.s_left','29·nav6','joules a kilogram','a leftover potential',()=>{ const n=pk([49,98,147,196,245,294,392,490]), w=pk(WHO); return {v:Q(n),story:w+' reads the leftover potential, the earth’s potential less the reference oval’s, at a mark near '+AT()+': '+n+' joules a kilogram.'}; });
S('29·nav6.s_part','29·nav6','kilometres','an earth-frame part of a mark',()=>{ const n=pk([1000,2000,3000,4000,4800,5000,6000]), w=pk(WHO); return {v:Q(n),story:w+' writes a survey mark near '+AT()+' in the earth frame: one of its parts is '+n.toLocaleString('en-US')+' kilometres.'}; });
