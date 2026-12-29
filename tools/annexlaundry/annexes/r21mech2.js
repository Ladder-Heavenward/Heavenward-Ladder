/* 21·mech2 Why Does a Ship Roll Back Upright? (mechanical engineering, rung 21). Techniques: metacentre, inclining, plus the barge by
   hand, the righting turn and the loose-water rise. The live web already has 21·mech2.meta (volume to BM = I/V), 21·mech2.gm (BM to GM)
   and the sources raft and load; these add the box barge's BM = B²/(12T) (I = LB³/12 over V = LBT: 10 m wide, 4 m deep, 25/12 m),
   the inclining test GM = wd/(Δ tan θ) read off a plumb line (10 t moved 8 m on 2000 t, a 5 m line swinging 0.35 m), the righting turn
   weight × GM × sin θ, which gives the dead-end unit 'metres of GM' a way out, and the loose-water rise of G, i/V with i = l·b³/12.
   Heels are cases said by their sine or read off the plumb line, so every answer is exact. Other widths, depths and weights are cases.
   No link: stiff and tender is judged, not computed; the GZ curve past small heels needs the hull's shape. */
//@st
const PR_r21mech2=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21mech2={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9],hertz:[0,9]};
const OK_r21mech2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21mech2){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21mech2[b]) continue; const [lo,hi]=BS_r21mech2[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21mech2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21mech2=a=>a.p/a.q;
/* metacentre (a barge by hand): metres of a box barge's width to metres from B up to M, B²/(12T) */
T('21·mech2.box','21·mech2','metres','metres from B up to M','the metacentre technique',
  (q,c)=>{ const b=F_r21mech2(q.v); if(b<2||b>40) return null; const t=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(4),'4'],[Q(5),'5'],[Q(6),'6'],[Q(8),'8']].filter(([t])=>t=>F_r21mech2(t)<b&&(()=>{ const r=qd(qm(q.v,q.v),qm(Q(12),t)); return F_r21mech2(r)>=1/4&&F_r21mech2(r)<=30&&OK_r21mech2(r,'metres'); })())); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is the width of a box barge floating '+p.ts+' m deep; its waterline’s second moment is the length times the width cubed over 12, and the volume under water is the length times the width times the depth, so BM = I/V: find how far M stands above B, in metres',
  (p,x)=>qd(qm(x,x),qm(Q(12),p.t)),
  (p,x)=>V_r21mech2(qd(qm(x,x),qm(Q(12),p.t)),'metres',[[qd(x,qm(Q(12),p.t)),'the width is squared in the second moment, not cubed'],[qd(qm(x,x),p.t),'the 12 is left out of the second moment'],[qd(qm(Q(12),p.t),qm(x,x)),'BM is taken as V/I, not I/V'],[qd(qm(x,qm(x,x)),qm(Q(12),p.t)),'the width is not cancelled from the volume']]));
/* inclining: centimetres of swing of a 5 m plumb line to metres of GM, GM = w·d/(Δ·tan θ), tan θ = swing/5 m */
T('21·mech2.incline','21·mech2','centimetres','metres of GM','the inclining technique',
  (q,c)=>{ const s=F_r21mech2(q.v); if(s<1||s>200) return null; const L=[]; for(const w of [2,4,5,6,8,10,12,15,20]) for(const d of [2,3,4,5,6,8,10,12]) for(const D of [500,600,800,1000,1200,1500,2000,2400,3000,4000,5000,6000]){ const r=qd(Q(500*w*d),qm(Q(D),q.v)); if(F_r21mech2(r)>=1/10&&F_r21mech2(r)<=5&&OK_r21mech2(r,'metres')) L.push([w,d,D]); }
    const c0=pk(L); return c0?{w:c0[0],d:c0[1],D:c0[2]}:null; },
  p=>'that is how far a plumb line 5 m long swings when '+p.w+' tonnes are moved '+p.d+' m across the deck of a ship of '+p.D+' tonnes; the tangent of the heel is the swing over the line’s length, and GM is the weight moved times the distance, over the ship’s weight times that tangent: find GM in metres',
  (p,x)=>qd(Q(500*p.w*p.d),qm(Q(p.D),x)),
  (p,x)=>V_r21mech2(qd(Q(500*p.w*p.d),qm(Q(p.D),x)),'metres',[[qd(Q(5*p.w*p.d),qm(Q(p.D),x)),'the swing is used in centimetres as if it were metres'],[qd(qm(Q(p.D),x),Q(500*p.w*p.d)),'the fraction is turned over'],[qd(Q(500*p.w),qm(Q(p.D),x)),'the distance moved is left out'],[qd(Q(100*p.w*p.d),qm(Q(p.D),x)),'the line’s length is left out, so the swing is taken as the tangent']]));
/* righting turn: metres of GM to newton metres of turning push, weight × GM × sin θ at a small heel */
T('21·mech2.right','21·mech2','metres of GM','newton metres of turning push','the metacentre technique',
  q=>{ const c=pk([[20000,Q(1,10)],[30000,Q(1,10)],[40000,Q(1,20)],[50000,Q(1,10)],[60000,Q(1,20)],[20000,Q(1,20)],[40000,Q(1,10)]].filter(([W,s])=>{ const r=qm(q.v,qm(Q(W),s)); return F_r21mech2(r)>=10&&r.q===1&&r.p<=60000; })); return c?{W:c[0],s:c[1]}:null; },
  p=>'that is GM of a vessel that with its load weighs '+p.W+' newtons, heeled until the sine of the heel is '+qs(p.s)+'; at a small heel the turn back is the weight times GM times the sine of the heel: find the righting turn in newton metres',
  (p,x)=>qm(x,qm(Q(p.W),p.s)),
  (p,x)=>{ const r=qm(x,qm(Q(p.W),p.s)), o=[]; for(const [v,why] of [[qm(x,Q(p.W)),'the sine of the heel is left out'],[qd(qm(x,Q(p.W)),p.s),'the weight times GM is divided by the sine, not multiplied'],[qm(x,qm(Q(p.W),qm(p.s,p.s))),'the sine is squared'],[qm(x,qm(Q(p.W),qm(p.s,Q(1,2)))),'the turn is halved, as if the arm were half GM']]){ if(v.q===1&&v.p>0&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o.slice(0,3); });
/* loose water: metres of width of a loose surface to metres G seems to rise, l·b³/(12V) */
T('21·mech2.loose','21·mech2','metres','metres','the metacentre technique',
  (q,c)=>{ const b=F_r21mech2(q.v); if(b<1||b>30) return null; const L=[]; for(const l of [5,6,8,10,12,15,18,20,24,25,30,36,40,48,60]) for(const V of [500,1000,1250,2000,2500,3000,4000,5000,6000,8000,10000,12000]){ const r=qd(qm(Q(l),qm(q.v,qm(q.v,q.v))),Q(12*V)); if(F_r21mech2(r)>=1/100&&F_r21mech2(r)<=5&&OK_r21mech2(r,'metres')) L.push([l,V]); }
    const c0=pk(L); return c0?{l:c0[0],V:c0[1]}:null; },
  p=>'that is the width of a shallow layer of loose water across a deck '+p.l+' m long, in a ship with '+p.V.toLocaleString('en-US')+' cubic metres under water; the loose surface acts as if G rose by its second moment, the length times the width cubed over 12, over the volume under water, however shallow it is: find how far G seems to rise, in metres',
  (p,x)=>qd(qm(Q(p.l),qm(x,qm(x,x))),Q(12*p.V)),
  (p,x)=>V_r21mech2(qd(qm(Q(p.l),qm(x,qm(x,x))),Q(12*p.V)),'metres',[[qd(qm(Q(p.l),qm(x,x)),Q(12*p.V)),'the width is squared, not cubed'],[qd(qm(Q(p.l),qm(x,qm(x,x))),Q(p.V)),'the 12 is left out'],[qd(qm(x,Q(p.l*p.l*p.l)),Q(12*p.V)),'the length is cubed instead of the width'],[qd(qm(Q(p.l),x),Q(12*p.V)),'the width is not cubed at all']]));
//@src
S('21·mech2.s_barge','21·mech2','metres','a box barge’s width',()=>{ const n=pk([6,12,18,24]), w=pk(WHO); return {v:Q(n),story:w+' measures a box barge across its deck at '+AT()+': it is '+n+' metres wide.'}; });
S('21·mech2.s_swing','21·mech2','centimetres','an inclining test',()=>{ const n=pk([20,25,35,40,50]), w=pk(WHO); return {v:Q(n),story:w+' watches an inclining test at '+AT()+': the long plumb line swings '+n+' centimetres.'}; });
