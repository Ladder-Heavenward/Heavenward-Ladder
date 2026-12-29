/* 21·mech5 How Can Pivots Make a Point Run Straight? (mechanical engineering, rung 21). Techniques: scissor, copying-frame, quick-return,
   offset, near-straight, product-cell, stride, dive, place-to-pivot. Numbers from the page: a scissor stack of n stages of arms L at θ
   stands nL sin θ tall and needs a pull of nW/tan θ (4 stages, 2000 N, 45°: 8000 N); a copying frame scales by k from the pin (2);
   quick return: cos α = r/d, cut 2π − 2α against return 2α (r 100, d 200: 240° against 120°); offset crank ends at √((l ± r)² − e²);
   a lever's end drifts about aθ²/2; a product cell keeps OP·OQ = l² − s²; braking moves an extra load F·h/b onto the front (0.6 m up,
   1.4 m apart). Angles are cases said by their sine or tangent (3-4-5, 5-12-13), or α = 60°, the one quick-return angle with an exact
   cosine; offset cranks use right triangles with whole sides; other lengths and loads are cases.
   No link: the stride technique traces a foot point by point with nothing exact to give; the place-to-pivot technique finds a point,
   not an amount; the page's offset ends (179.72, 99.50) and fork parts (cos 25°) are never exact, so the links use whole triangles. */
//@nl
const W_r21mech5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* product-cell: OP·OQ = l² − s², so the far corner's distance is (l² − s²)/OP */
nl('21·mech5.cell',{cite:'the product-cell technique',mk:()=>pick([{l:5,s:3},{l:10,s:6},{l:13,s:5},{l:10,s:8},{l:25,s:7},{l:17,s:8}]),
  say:(p,x,nm)=>'a product cell has two long bars of '+p.l+' cm from its fixed stud and a diamond of sides '+p.s+' cm, and its near corner is '+nm+' cm from the stud; give how far its far corner is from the stud, in cm',
  f:(x,p)=>{ const k=p.l*p.l-p.s*p.s; if(!qpos(x)||qlt(x,Q(p.l-p.s))||!qlt(qm(x,x),Q(k))) return null; const r=qd(Q(k),x); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const k=p.l*p.l-p.s*p.s; return W_r21mech5(qd(Q(k),x),[['the squares are added, not taken apart',qd(Q(p.l*p.l+p.s*p.s),x)],['the bars are taken apart before squaring',qd(Q((p.l-p.s)*(p.l-p.s)),x)],['the near corner’s distance is taken away from l² − s², as if the distances added to it',qsub(Q(k),x)],['the lengths themselves are used, not their squares',qd(Q(p.l-p.s),x)]]); },
  ln:(x,p,r)=>'OP·OQ = '+p.l+'² − '+p.s+'² = '+(p.l*p.l-p.s*p.s)+', so OQ = '+(p.l*p.l-p.s*p.s)+' ÷ '+qs(x)+' = '+r});
sd('21·mech5.counts','21·mech5','corner distances',()=>pick([2,3,4,5,6,8,9,10,12]));
//@st
const PR_r21mech5=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21mech5={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9],hertz:[0,9]};
const OK_r21mech5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21mech5){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21mech5[b]) continue; const [lo,hi]=BS_r21mech5[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21mech5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21mech5=a=>a.p/a.q;
/* offset: millimetres of offset to millimetres of stroke; the ends sit at √((l + r)² − e²) and √((l − r)² − e²); cases are whole right
   triangles [e, l, r, outer end, inner end], scaled so the offset is the amount in hand */
T('21·mech5.offset','21·mech5','millimetres','millimetres','the offset technique',
  (q,c)=>{ const e=F_r21mech5(q.v); if(e<1||e>60) return null; const L=[[12,25,12,35,5],[12,Q(33,2),Q(7,2),16,5],[8,Q(27,2),Q(7,2),15,6],[24,33,7,32,10]].map(a=>a.map(z=>typeof z==='number'?Q(z):z)).filter(([e0,l0,r0,o0,i0])=>{ const s=qd(q.v,e0), r=qm(r0,s), l=qm(l0,s), k=qm(qa(o0,qn(i0)),s); return r.q<=2&&l.q<=2&&r.p<=999&&l.p<=999&&OK_r21mech5(k,'millimetres'); });
    const c0=pk(L); if(!c0) return null; const s=qd(q.v,c0[0]); return {e0:c0[0],o0:c0[3],i0:c0[4],r0:c0[2],r:qm(c0[2],s),l:qm(c0[1],s)}; },
  p=>'that is how far an engine’s cylinder line is set to one side of the crank’s centre, with a crank of '+qs(p.r)+' mm and a rod of '+qs(p.l)+' mm; the piston’s ends sit at the square root of (rod ± crank)² less the offset squared from the centre: find the stroke in millimetres',
  (p,x)=>qm(x,qd(qa(p.o0,qn(p.i0)),p.e0)),
  (p,x)=>V_r21mech5(qm(x,qd(qa(p.o0,qn(p.i0)),p.e0)),'millimetres',[[qm(x,qd(qm(Q(2),p.r0),p.e0)),'the offset is taken to keep a stroke of twice the crank'],[qm(x,qd(p.o0,p.e0)),'the outer end’s distance from the centre is given, not the stroke'],[qa(qm(x,qd(qm(Q(2),p.r0),p.e0)),x),'the offset is added to twice the crank'],[qm(x,qd(p.i0,p.e0)),'the inner end’s distance is given']]));
/* scissor: newtons of load to newtons of ram pull across the base, nW/tan θ */
T('21·mech5.lift','21·mech5','newtons','newtons','the scissor technique',
  q=>{ const L=[]; for(const n of [2,3,4,5]) for(const t of [Q(3,4),Q(4,3),Q(1),Q(5,12),Q(12,5)]) if(OK_r21mech5(qd(qm(q.v,Q(n)),t),'newtons')) L.push([n,t]); const c=pk(L); return c?{n:c[0],t:c[1]}:null; },
  p=>'that is the load on a scissor platform of '+p.n+' stages, its arms standing at an angle whose tangent is '+qs(p.t)+'; the pull across its base must be the stages times the load over the tangent of the angle: find the ram’s pull in newtons',
  (p,x)=>qd(qm(x,Q(p.n)),p.t),
  (p,x)=>V_r21mech5(qd(qm(x,Q(p.n)),p.t),'newtons',[[qm(qm(x,Q(p.n)),p.t),'the load is multiplied by the tangent, not divided'],[qd(x,p.t),'the stages are left out'],[qm(x,Q(p.n)),'the tangent is left out'],[qd(x,qm(Q(p.n),p.t)),'the stages are put under the line']]));
/* scissor: metres of arm to metres of stack height, nL sin θ */
T('21·mech5.height','21·mech5','metres','metres','the scissor technique',
  q=>{ const L=[]; for(const n of [2,3,4,5]) for(const c of [[Q(3,5),Q(4,5)],[Q(4,5),Q(3,5)],[Q(5,13),Q(12,13)],[Q(12,13),Q(5,13)]]){ const r=qm(qm(q.v,Q(n)),c[0]); if(F_r21mech5(r)<=40&&OK_r21mech5(r,'metres')) L.push([n,c[0],c[1]]); } const c=pk(L); return c?{n:c[0],s:c[1],c:c[2]}:null; },
  p=>'that is the length of each arm of a scissor stack of '+p.n+' stages, the arms standing at an angle whose sine is '+qs(p.s)+'; each stage stands the arm’s length times the sine tall: find the stack’s height in metres',
  (p,x)=>qm(qm(x,Q(p.n)),p.s),
  (p,x)=>V_r21mech5(qm(qm(x,Q(p.n)),p.s),'metres',[[qm(x,p.s),'only one stage is counted'],[qm(x,Q(p.n)),'the arms are taken as standing upright'],[qm(qm(x,Q(p.n)),p.c),'the cosine is used, which gives the base span'],[qd(qm(x,Q(p.n)),p.s),'the length is divided by the sine']]));
/* copying-frame: centimetres traced by the pointer to centimetres drawn by the pen, scaled by k */
T('21·mech5.copy','21·mech5','centimetres','centimetres','the copying-frame technique',
  q=>{ const k=pk([[Q(2),'twice'],[Q(3),'three times'],[Q(1,2),'half']].filter(([k])=>OK_r21mech5(qm(q.v,k),'metres')||qm(q.v,k).q<=12&&qm(q.v,k).p<=60000)); return k?{k:k[0],ks:k[1]}:null; },
  p=>'that is the size of a figure traced by the pointer of a copying frame whose pen bars are '+p.ks+' as long as the pointer bars, measured from the pin, kept parallel by a hinged parallelogram: find the size of the copy the pen draws, in centimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>{ const r=qm(x,p.k), o=[]; for(const [v,why] of [[qm(x,qm(p.k,p.k)),'the scale is squared, as for an area'],[qd(x,p.k),'the size is divided by the scale'],[qa(x,qm(x,p.k)),'the pointer’s figure is added to the copy'],[qa(x,p.k),'the scale is added to the size']]){ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o.slice(0,3); });
/* quick-return: turns a minute of the crank to seconds for one stroke, r/d = 1/2 so α = 60°: cut 240°, return 120° */
T('21·mech5.quick','21·mech5','turns a minute','seconds','the quick-return technique',
  (q,c)=>{ const L=[]; for(const [n,a] of [['cut',240],['return',120]]) for(const k of [1,3,6,9,15]) if(OK_r21mech5(qd(Q(a*k,6),q.v),'seconds')) L.push([n,a,k]); const s=pk(L); return s?{s:s[0],a:s[1],k:s[2]}:null; },
  p=>'that is the steady speed of a crank driving a slotted lever pivoted twice the crank’s length below its centre; the strokes end where the crank stands square to the lever, so cos α = 1/2 and α = 60°, the return taking 2α of each turn and the cut the rest: find the time spent on the '+p.s+' strokes over '+(p.k===1?'one turn':p.k+' turns')+', in seconds',
  (p,x)=>qd(Q(p.a*p.k,6),x),
  (p,x)=>V_r21mech5(qd(Q(p.a*p.k,6),x),'seconds',[[qd(Q(30*p.k),x),'each stroke is taken as half a turn'],[qd(Q((360-p.a)*p.k,6),x),'the other stroke is timed'],[qd(Q(60*p.k),x),'the whole turn is timed'],[qd(Q(p.a*p.k,360),x),'the turns a minute are taken as turns a second']]));
/* near-straight: metres of lever to millimetres its end drifts toward its pivot, about aθ²/2 */
T('21·mech5.drift','21·mech5','metres','millimetres','the near-straight technique',
  q=>{ const t=pk([[Q(1,10),'0.1'],[Q(1,20),'0.05'],[Q(1,5),'0.2']].filter(([t])=>{ const r=qm(q.v,qm(Q(500),qm(t,t))); return F_r21mech5(q.v)<=5&&OK_r21mech5(r,'millimetres'); })); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is the length of a lever in a near-straight linkage, swung through a small angle of '+p.ts+' radians from level; its end pulls back toward its pivot by about the length times the angle squared over 2: find that drift in millimetres',
  (p,x)=>qm(x,qm(Q(500),qm(p.t,p.t))),
  (p,x)=>V_r21mech5(qm(x,qm(Q(500),qm(p.t,p.t))),'millimetres',[[qm(x,qm(Q(1000),p.t)),'the end’s lift, the length times the angle, is given'],[qm(x,qm(Q(1000),qm(p.t,p.t))),'the half is left out'],[qm(x,qm(Q(500),p.t)),'the angle is not squared'],[qm(x,qm(Q(1,2),qm(p.t,p.t))),'the metres are not changed to millimetres']]));
/* dive: newtons of front braking force to newtons of extra load on the front tyre, F·h/b */
T('21·mech5.dive','21·mech5','newtons','newtons','the dive technique',
  q=>{ const c=pk([[Q(3,7),'0.6','1.4'],[Q(1,3),'0.5','1.5'],[Q(1,2),'0.6','1.2'],[Q(2,5),'0.5','1.25'],[Q(3,8),'0.6','1.6']].filter(([k])=>OK_r21mech5(qm(q.v,k),'newtons'))); return c?{k:c[0],h:c[1],b:c[2]}:null; },
  p=>'that is the braking force at the front tyre of a motorcycle whose balance point is '+p.h+' m up and whose wheels are '+p.b+' m apart; the ground pushes up on the front tyre with an extra load of the braking force times the height over the wheelbase: find that extra load in newtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21mech5(qm(x,p.k),'newtons',[[qd(x,p.k),'the wheelbase is put over the height'],[x,'the whole braking force is taken as the extra load'],[qm(x,qa(Q(1),p.k)),'the braking force is added to the extra load'],[qm(x,qm(p.k,p.k)),'the height over the wheelbase is squared']]));
//@src
S('21·mech5.s_lift','21·mech5','newtons','a platform’s load',()=>{ const n=pk([1000,1500,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' loads a work platform at '+AT()+' with tools and crew weighing '+n.toLocaleString('en-US')+' newtons.'}; });
