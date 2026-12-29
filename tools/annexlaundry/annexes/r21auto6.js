/* 21·auto6 How Far Must a Motorcycle Lean in a Turn? (road vehicles, rung 21). Techniques: lean, crown, patch, countersteer.
   Numbers only from the page: radius 60 m at 20 m/s and 25 m/s; tan θ = v²/(gr), the grip share at least tan θ, the up part of the
   push holding the weight; a crown radius of 90 mm, the mass centre 0.60 m up, sin(φ − θ) = t sin θ/(h − t); a rear tyre carrying
   1.4 kN at 290 kPa or 220 kPa, patch = load over pressure; the patch's sideways rate v sin δ. g is taken as 9.8 m/s². Leans are
   cases with exact sides (3-4-5, 5-12-13); other speeds, radii, crowns, loads, pressures and steers are cases.
   No link: the lean angles themselves (arctan and arcsin are never exact here; the links work with their tangents and sines). */
//@nl
const W3_r21auto6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* crown: the extra lean's sine, t sin θ over h − t, from the mass centre's height h in mm */
nl('21·auto6.crown',{cite:'the crown technique',mk:()=>pick([{t:90,s:Q(3,5),c:'3-4-5'},{t:60,s:Q(3,5),c:'3-4-5'},{t:100,s:Q(4,5),c:'3-4-5'},{t:80,s:Q(3,5),c:'3-4-5'},{t:65,s:Q(12,13),c:'5-12-13'},{t:90,s:Q(4,5),c:'3-4-5'},{t:50,s:Q(3,5),c:'3-4-5'},{t:100,s:Q(3,5),c:'3-4-5'},{t:40,s:Q(4,5),c:'3-4-5'}]),
  say:(p,x,nm)=>'a motorcycle’s mass centre stands '+nm+' mm above the road, its tyre’s crown radius is '+p.t+' mm, and the line from patch to mass centre leans so that sin θ = '+qs(p.s)+' (a '+p.c+' triangle); give sin(φ − θ), the sine of the extra lean the machine itself needs',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.t||n>2000) return null; const r=qd(qm(Q(p.t),p.s),Q(n-p.t)); return qlt(r,Q(1,2))?r:null; },
  w:(x,p)=>{ const n=wh(x); if(!n||n<=p.t) return []; return W3_r21auto6(qd(qm(Q(p.t),p.s),Q(n-p.t)),[['the crown radius is not taken off the height',qd(qm(Q(p.t),p.s),Q(n))],['sin θ is left out',qd(Q(p.t),Q(n-p.t))],['the crown radius is added to the height',qd(qm(Q(p.t),p.s),Q(n+p.t))],['the fraction is turned over',qd(Q(n-p.t),qm(Q(p.t),p.s))]]); },
  ln:(x,p,r)=>p.t+' × '+qs(p.s)+' ÷ ('+qs(x)+' − '+p.t+') = '+r});
/* lean: the least grip share is tan θ = v²/(gr); a whole-number lean tangent from speed and radius, g = 9.8 */
nl('21·auto6.tan',{cite:'the lean technique',mk:()=>({r:pick([10,20,40,5,30,90])}),
  say:(p,x,nm)=>'a motorcycle rides a steady level turn of radius '+p.r+' m at '+nm+' m/s; with g = 9.8 m/s², give tan θ for the line from its patches to its mass centre, which is also the least sideways grip share its tyres need',
  f:(x,p)=>qpos(x)&&qlt(x,Q(61))?qd(qm(x,x),qm(Q(49,5),Q(p.r))):null,
  w:(x,p)=>W3_r21auto6(qd(qm(x,x),qm(Q(49,5),Q(p.r))),[['the speed is not squared',qd(x,qm(Q(49,5),Q(p.r)))],['g is left out',qd(qm(x,x),Q(p.r))],['the fraction is turned over',qd(qm(Q(49,5),Q(p.r)),qm(x,x))],['the radius is left out',qd(qm(x,x),Q(49,5))]]),
  ln:(x,p,r)=>qs(x)+'² ÷ (9.8 × '+p.r+') = '+r});
sd('21·auto6.heights','21·auto6','mass-centre heights in mm and speeds',()=>pick([pick([360,420,450,500,600,540,400,300]),pick([7,14,21,28]),pick([7,14,21,28])]));
//@st
const OK_r21auto6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21auto6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21auto6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21auto6=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21auto6(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
const LEANS_r21auto6=[{tn:Q(3,4),c:Q(4,5),s:'3 across for 4 up'},{tn:Q(4,3),c:Q(3,5),s:'4 across for 3 up'},{tn:Q(5,12),c:Q(12,13),s:'5 across for 12 up'}];
/* lean: the weight of machine and rider to the inward part of the road's push, the weight times tan θ */
const F_r21auto6_inward=(p,x)=>qm(x,p.tn),
  W_r21auto6_inward=(p,x)=>V_r21auto6(F_r21auto6_inward(p,x),'newtons',[[qd(x,p.tn),'the weight is divided by the tangent'],[x,'the inward part is taken as the weight itself'],[p.c?qd(x,p.c):qm(x,Q(2)),p.c?'the whole push along the lean line is given, not its inward part':'the up and inward parts are added'],[qm(x,qm(p.tn,p.tn)),'the tangent is squared']]);
T('21·auto6.inward','21·auto6','newtons','newtons','the lean technique',
  (q,c)=>q&&q.v&&qf(q.v)>=100&&qf(q.v)<=20000?P_r21auto6(q,LEANS_r21auto6,F_r21auto6_inward,W_r21auto6_inward,'newtons'):null,
  p=>'that is the weight of a motorcycle and its rider in a steady level turn, leaning so that the line from the tyre patches to the mass centre runs '+p.s+'; the road’s push lies along that line, its up part holds the weight and its inward part turns the machine: find the inward part in newtons',
  F_r21auto6_inward,W_r21auto6_inward);
/* lean: the weight to the whole push along the lean line, the weight over cos θ */
const LEANC_r21auto6=LEANS_r21auto6.filter(L=>L.c);
const F_r21auto6_push=(p,x)=>qd(x,p.c),
  W_r21auto6_push=(p,x)=>V_r21auto6(F_r21auto6_push(p,x),'newtons',[[qm(x,p.c),'the weight is multiplied by the cosine'],[qm(x,p.tn),'the inward part alone is given'],[qa(x,qm(x,p.tn)),'the up and inward parts are added as plain numbers'],[x,'the push is taken as the weight']]);
T('21·auto6.push','21·auto6','newtons','newtons','the lean technique',
  (q,c)=>q&&q.v&&qf(q.v)>=100&&qf(q.v)<=20000?P_r21auto6(q,LEANC_r21auto6,F_r21auto6_push,W_r21auto6_push,'newtons'):null,
  p=>'that is the weight of a motorcycle and its rider in a steady level turn, leaning so that the line from the tyre patches to the mass centre runs '+p.s+', so the cosine of its lean from upright is '+qs(p.c)+'; the road’s push lies along that line and its up part holds the weight: find the whole push in newtons',
  F_r21auto6_push,W_r21auto6_push);
/* patch: a tyre's load to its patch, the load over the pressure, in square centimetres (1 kPa = 1000 N a square metre) */
const F_r21auto6_patch=(p,x)=>qd(qm(x,Q(10)),Q(p.k)),
  W_r21auto6_patch=(p,x)=>V_r21auto6(F_r21auto6_patch(p,x),'square centimetres',[[qd(x,Q(p.k)),'the kilopascals are taken as tenths of a newton a square centimetre'],[qm(x,Q(p.k)),'the load is multiplied by the pressure'],[qd(qm(x,Q(100)),Q(p.k)),'a square metre is taken as a thousand square centimetres'],[qd(Q(p.k),x),'the pressure is divided by the load']]);
T('21·auto6.patch','21·auto6','newtons','square centimetres','the patch technique',
  q=>q&&q.v&&qf(q.v)>=200&&qf(q.v)<=8000?P_r21auto6(q,[200,220,250,280,300,240,320].map(k=>({k})),F_r21auto6_patch,W_r21auto6_patch,'square centimetres'):null,
  p=>'that is the load on a motorcycle tyre pumped to '+p.k+' kilopascals; to a first guess the air carries the load, so the patch on the road is the load over the pressure: find the patch in square centimetres',
  F_r21auto6_patch,W_r21auto6_patch);
/* countersteer: the machine's speed to the patch's sideways rate, the speed times the sine of the steer */
const F_r21auto6_counter=(p,x)=>qm(x,p.s),
  W_r21auto6_counter=(p,x)=>V_r21auto6(F_r21auto6_counter(p,x),'metres a second',[[qd(x,p.s),'the speed is divided by the sine'],[qd(p.s,x),'the sine is divided by the speed'],[qm(x,qm(p.s,Q(2))),'both wheels’ patches are added'],[x,'the patch is taken to move sideways at the full speed']]);
T('21·auto6.counter','21·auto6','metres a second','metres a second','the countersteer technique',
  (q,c)=>q&&q.v&&qf(q.v)>=2&&qf(q.v)<=50?P_r21auto6(q,[Q(1,50),Q(1,20),Q(1,100),Q(1,25),Q(1,40)].map(s=>({s})),F_r21auto6_counter,W_r21auto6_counter,'metres a second'):null,
  p=>'that is a motorcycle’s speed as its rider presses one grip forward to start a turn, steering the front wheel briefly away from the turn by an angle whose sine is '+qs(p.s)+'; the front patch runs out sideways at the speed times that sine: find that sideways rate in metres a second',
  F_r21auto6_counter,W_r21auto6_counter);
//@src
S('21·auto6.s_speed','21·auto6','metres a second','a motorcycle in a bend',()=>{ const n=pk([10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' rides a motorcycle steadily round a bend at '+AT()+' at '+n+' metres a second.'}; });
S('21·auto6.s_load','21·auto6','newtons','a rear tyre’s load',()=>{ const n=pk([1200,1400,1500,1600,2000,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the rear wheel of a loaded motorcycle at '+AT()+': it carries '+n.toLocaleString('en-US')+' newtons.'}; });
