/* 33·phys8 How Does Heat Spread Into a Touched Solid, Along a Weld and Down a Salt Pond? (heat, rung 33). Techniques: face-heater,
   contact, riding-frame, weld-cooling, salt-gradient, salt-pond.
   Numbers from the page: under an even heater the face rises as √t (0.93 K at 4 s, 1.86 K at 16 s: four times the wait, twice the rise);
   the joint T_c = (e₁T₁ + e₂T₂)/(e₁ + e₂) (steel 13 900, granite 2400, pine 320); the weld cools at a rate going as (T − T₀)² over q/v in a
   thick plate and (T − T₀)³ over (q/v)² in a thin one; water lightens by α = 0.0005 a kelvin and grows heavier by β = 0.7 times the salt
   share, so salt's margin is 14 Δs/Δθ with Δs in percent, and a slice holds at most 14 Δs kelvin (18 over 55: about four and a half); the middle layer loses k Δθ/L with
   k = 0.6 W a metre a kelvin (55 K over 1.2 m: about 28 W a square metre). Other ratios of take-up figures and layer depths are cases.
   No link: riding-frame (its fades are powers of e and its scale carries π); the engine cap 1 − T_top/T_store and the twelve-day fade
   time do not come out exact. */
//@nl
const W_r33phys8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33phys8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* weld-cooling: thick plate rate ∝ (T − T₀)²/(q/v), thin plate ∝ (T − T₀)³/(q/v)² */
nl('33·phys8.cool',{cite:'the weld-cooling technique',mk:()=>pick([{t:'thick',c:'e',k:2},{t:'thin',c:'e',k:2},{t:'thick',c:'q',k:2},{t:'thin',c:'q',k:2},{t:'thick',c:'q',k:3},{t:'thick',c:'e',k:3},{t:'thin',c:'e',k:Q(1,2)}]),
  say:(p,x,nm)=>'a weld in a '+p.t+' steel plate cools at '+nm+' kelvin a second at some point behind the arc; '+(p.c==='e'?'at a point whose excess over the plate’s start temperature is '+(qe(Q(p.k),Q(1,2))?'half as large':qs(Q(p.k))+' times as large'):'the heat put in per metre of weld is made '+p.k+' times as large, at the same excess')+': give the cooling rate there in kelvin a second',
  f:(x,p)=>{ if(!(x.p>0)) return null; const k=Q(p.k), m=p.c==='e'?(p.t==='thick'?qm(k,k):qm(k,qm(k,k))):(p.t==='thick'?qi(k):qi(qm(k,k))); return G_r33phys8(qm(x,m)); },
  w:(x,p)=>{ const k=Q(p.k), r=qm(x,p.c==='e'?(p.t==='thick'?qm(k,k):qm(k,qm(k,k))):(p.t==='thick'?qi(k):qi(qm(k,k))));
    return W_r33phys8(r,p.c==='e'?[['the '+(p.t==='thick'?'thin':'thick')+' plate’s power is used',qm(x,p.t==='thick'?qm(k,qm(k,k)):qm(k,k))],['the rate is taken to grow with the excess itself',qm(x,k)],['a hotter point is taken to cool more slowly',qd(x,qm(k,k))]]
      :[['more heat per metre is taken to cool the weld faster',qm(x,k)],['the '+(p.t==='thick'?'thin':'thick')+' plate’s power is used',qm(x,p.t==='thick'?qi(qm(k,k)):qi(k))],['the heat per metre is taken not to matter',x]]); },
  ln:(x,p,r)=>(p.c==='e'?(p.t==='thick'?'rate ∝ (T − T₀)²: ':'rate ∝ (T − T₀)³: ')+qs(x)+' · '+qs(Q(p.k))+(p.t==='thick'?'²':'³'):(p.t==='thick'?'rate ∝ 1/(q/v): ':'rate ∝ 1/(q/v)²: ')+qs(x)+' ÷ '+p.k+(p.t==='thick'?'':'²'))+' = '+r});
/* salt-gradient: salt's margin over warmth across a slice, β Δs/(α Δθ) = 0.7 Δs/100 over 0.0005 Δθ = 14 Δs/Δθ */
nl('33·phys8.margin',{cite:'the salt-gradient technique',mk:()=>({s:pick([6,9,12,15,18,20])}),
  say:(p,x,nm)=>'a slice of a salt pond’s middle layer is '+nm+' kelvin warmer at its foot than at its top, and its salt share rises by '+p.s+' percent of the mass downward; water lightens by 0.0005 a kelvin and grows heavier by 0.7 times its salt share: give how many times salt’s added weight beats warmth’s lightening',
  f:(x,p)=>x.p>0?G_r33phys8(qd(Q(14*p.s),x)):null,
  w:(x,p)=>W_r33phys8(qd(Q(14*p.s),x),[['the ratio is turned over',qd(x,Q(14*p.s))],['the 0.0005 is read as 0.001',qd(Q(7*p.s),x)],['the salt share is kept in percent and the 0.0005 for warmth is left out',qd(Q(7*p.s,10),x)]]),
  ln:(x,p,r)=>'0.7 × '+p.s+'/100 ÷ (0.0005 × '+qs(x)+') = 14 · '+p.s+' ÷ '+qs(x)+' = '+r});
sd('33·phys8.temps','33·phys8','temperature steps and cooling rates',()=>pick([pick([7,12,14,18,21,28,36,42,56]),pick([10,20,30,50,100,176]),pick([Q(3,2),Q(5,2)])]));
//@st
const D_r33phys8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r33phys8=(r,ws)=>nice(r)&&D_r33phys8(r)&&ws.every(w=>nice(w)&&D_r33phys8(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]);
/* face-heater: the rise of an evenly heated face after one wait to its rise after k² times the wait, ΔT ∝ √t */
const W_r33phys8_face=(p,x)=>[[qm(x,Q(p.k*p.k)),'the rise is taken to grow in step with the time'],[qd(x,Q(p.k)),'a longer wait is taken to slow the rise to less'],[qm(x,Q(2*p.k)),'the mirror’s doubling is put in again']];
T('33·phys8.face','33·phys8','kelvin','kelvin','the face-heater technique',
  q=>{ const k=pk([2,3].filter(k=>qf(q.v)<=50&&OK_r33phys8(qm(q.v,Q(k)),W_r33phys8_face({k},q.v).map(a=>a[0])))); return k?{k}:null; },
  p=>'that is how far the face of a deep slab has risen under a flat heater after some wait, none of its heat lost and none yet at the far side; the face rises as 2q√t/(e√π), so after '+(p.k*p.k)+' times the wait: find the rise in kelvin',
  (p,x)=>qm(x,Q(p.k)), W_r33phys8_face);
/* contact: a hot block at T₁ pressed on a slab at T₂ meets it at once at T_c = (e₁T₁ + e₂T₂)/(e₁ + e₂) */
const F_r33phys8_tc=(p,x)=>qd(qa(qm(x,Q(p.a)),Q(p.b*p.t)),Q(p.a+p.b));
const W_r33phys8_tc=(p,x)=>[[qd(qa(x,Q(p.t)),Q(2)),'a plain average is taken, as if the figures did not matter'],[qd(qa(qm(x,Q(p.b)),Q(p.a*p.t)),Q(p.a+p.b)),'the figures are put with the wrong temperatures'],[x,'the joint is taken to stay at the hot block’s own temperature'],[Q(p.t),'the joint is taken to stay at the slab’s own temperature']];
const W3_r33phys8_tc=(p,x)=>{ const r=F_r33phys8_tc(p,x), o=[]; W_r33phys8_tc(p,x).forEach(a=>{ if(!qe(a[0],r)&&!o.some(z=>qe(z[0],a[0]))) o.push(a); }); return o.slice(0,3); };
T('33·phys8.contact','33·phys8','degrees','degrees','the contact technique',
  (q,c)=>{ const m=pk([[3,1,20],[1,3,20],[4,1,20],[2,1,10],[1,2,10],[5,3,20],[1,4,20],[3,2,10]].filter(([a,b,t])=>{ const p={a,b,t}, ws=W3_r33phys8_tc(p,q.v).map(z=>z[0]); return qf(q.v)>t+4&&qf(q.v)<=900&&ws.length===3&&OK_r33phys8(F_r33phys8_tc(p,q.v),ws); })); return m?{a:m[0],b:m[1],t:m[2]}:null; },
  p=>'that is the temperature in °C of a warm block pressed on a deep slab at '+p.t+' °C; the block’s take-up figure √(kρc) is '+(p.a>p.b?(p.b===1?p.a+' times':p.a+'/'+p.b+' times'):(p.a===1?'1/'+p.b+' of':p.a+'/'+p.b+' of'))+' the slab’s, and the joint meets at once at the average weighted by the take-up figures: find the joint’s temperature in °C',
  F_r33phys8_tc, W3_r33phys8_tc);
/* salt-gradient: a rise in salt share Δs percent down a slice to the most warmth it holds still, β Δs/α = 14 Δs kelvin */
const W_r33phys8_salt=(p,x)=>[[qm(x,Q(20)),'the 0.7 for salt is left out'],[qm(x,Q(7)),'the 0.0005 for warmth is read as 0.001'],[qm(x,Q(7,5)),'β is read as 0.07']];
T('33·phys8.salt','33·phys8','percent','kelvin','the salt-gradient technique',
  q=>qf(q.v)<=64&&OK_r33phys8(qm(q.v,Q(14)),W_r33phys8_salt({},q.v).map(a=>a[0]))?{}:null,
  ()=>'that is the rise in salt share, in percent of the mass, from the top to the foot of a slice of a salt pond’s middle layer; water grows heavier by 0.7 times its salt share and lightens by 0.0005 a kelvin, and the slice stays put only while the salt below adds at least as much weight as the warmth takes off: find the most the foot can be warmer than the top, in kelvin',
  (p,x)=>qm(x,Q(14)), W_r33phys8_salt);
/* salt-pond: kelvin across the still middle layer to the heat it lets through, k Δθ/L with k = 0.6 */
const F_r33phys8_loss=(p,x)=>qd(qm(x,Q(3,5)),p.L), W_r33phys8_loss=(p,x)=>[[qm(qm(x,Q(3,5)),p.L),'the depth multiplies instead of divides'],[qd(x,p.L),'the conductivity is left out'],[qm(x,Q(3,5)),'the depth is left out']];
T('33·phys8.loss','33·phys8','kelvin','watts a square metre','the salt-pond technique',
  q=>{ const L=pk([Q(1),Q(6,5),Q(3,2),Q(2),Q(3)].filter(L=>{ const p={L}; return qf(q.v)<=100&&OK_r33phys8(F_r33phys8_loss(p,q.v),W_r33phys8_loss(p,q.v).map(a=>a[0])); })); return L?{L}:null; },
  p=>'that is how much warmer the brine store of a salt pond is than its top; the still middle layer between them is '+qs(p.L)+' m thick, only conducts, and water conducts 0.6 watts a metre a kelvin: find the heat it lets through, in watts a square metre',
  F_r33phys8_loss, W_r33phys8_loss);
//@src
S('33·phys8.s_block','33·phys8','degrees','a warmed block',()=>{ const n=pk([40,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' warms a metal block in an oven at '+AT()+' to '+n+' °C.'}; });
S('33·phys8.s_pond','33·phys8','kelvin','a salt pond',()=>{ const n=pk([28,42,48,55,56,60]), w=pk(WHO); return {v:Q(n),story:w+' reads two thermometers in a salt pond at '+AT()+': the bottom store is '+n+' kelvin warmer than the top.'}; });
S('33·phys8.s_face','33·phys8','kelvin','a heater on a slab',()=>{ const n=pk([Q(1),Q(3,2),Q(2),Q(5,2),Q(3)]), w=pk(WHO); return {v:n,story:w+' lays a flat heater on a thick slab of stone at '+AT()+': after a few seconds the face has risen '+qs(n)+' kelvin.'}; });
