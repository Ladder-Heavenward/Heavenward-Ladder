/* 21·nav9 Where Is the Balance Point, and What Tips It? (navigation, rung 21). Techniques: weight-and-balance, point-first, crew-weight,
   helm, heave-to. Numbers only from the page: moving a weight w a distance d moves the balance point wd over the total weight (1130 kg
   loaded, 1040 kg after the fuel); the dart's barrel 20 g at 3 cm, shaft 2 g at 9 cm, flights 1 g at 13 cm from the tip, balance point
   = Σ weight × place ÷ Σ weight; a crew of 700 N holding up weight × level reach, d cos θ at heel θ (1.0 m sitting out, 1.8 m on a
   trapeze); the push grows as the square of the wind, so a ratio of turning effects lets the wind grow by its square root; a sail's
   middle is the mean of its corners (3, 3, 6: 4.0); wind from 8 to 12 m/s: keep 1/2.25 of the sail. The barrel's weight, heel angles
   with cosines 24/25, 12/13 and 4/5, total weights and winds are made-up cases.
   The point-first link finds the dart's balance point; its push centre is only a guess from a card outline, so the margin's turning
   effect has no link. The helm's area-weighted mean of two sails (3.23 m) is exact only for chosen areas, so the corner mean carries it. */
//@nl
const W3_r21nav9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav9=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const sqr_r21nav9=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* point-first: the dart's balance point, found by weighing its parts at their places, Σ weight × place ÷ Σ weight */
nl('21·nav9.dart',{cite:'the point-first technique',mk:()=>({}),
  say:(p,x,nm)=>'a dart has a barrel of '+nm+' grams centred 3 cm from its tip, a shaft of 2 grams centred at 9 cm and flights of 1 gram at 13 cm; give its balance point, in cm from the tip',
  f:x=>{ const n=wh(x); if(!(n>0)||n>60) return null; const r=Q(3*n+31,n+3); return ok_r21nav9(r)?r:null; },
  w:x=>W3_r21nav9(Q(3*x.p+31,x.p+3),[['the places are averaged without their weights',Q(25,3)],['the weighted sum is divided by the number of parts',Q(3*x.p+31,3)],['the weights are left off the far parts, as if only the barrel weighed',Q(3*x.p+22,x.p+2)],['the shaft and flights are forgotten',Q(3)]]),
  ln:(x,p,r)=>'('+qs(x)+' × 3 + 2 × 9 + 1 × 13) ÷ ('+qs(x)+' + 3) = '+r});
/* crew-weight: the push may grow by the ratio of turning effects, the wind by its square root */
nl('21·nav9.wind',{cite:'the crew-weight technique',mk:()=>({}),
  say:(p,x,nm)=>'a dinghy’s crew can now hold up '+nm+' times the turning effect they could before; the sail’s push grows as the square of the wind speed, so give by how many times the wind may grow before the sail must be eased',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)||x.p<=x.q) return null; const r=sqr_r21nav9(x); return r&&ok_r21nav9(r)?r:null; },
  w:x=>W3_r21nav9(sqr_r21nav9(x),[['the wind is taken to grow as the push',x],['the ratio is halved, not rooted',qd(x,Q(2))],['the ratio is squared',qm(x,x)]]),
  ln:(x,p,r)=>'wind ratio = √'+qs(x)+' = '+r});
/* helm: a triangular sail's middle is the mean of its corners' places */
nl('21·nav9.middle',{cite:'the helm technique',mk:()=>pick([{a:3,b:3},{a:Q(1,2),b:Q(5,2)},{a:2,b:4},{a:1,b:5},{a:Q(3,2),b:Q(3,2)}]),
  say:(p,x,nm)=>'a triangular sail has corners '+qs(Q(p.a))+' m and '+qs(Q(p.b))+' m from the bow, and its third '+nm+' m from the bow; give the place of its middle, in metres from the bow',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(qa(qa(Q(p.a),Q(p.b)),x),Q(3)); return ok_r21nav9(r)?r:null; },
  w:(x,p)=>W3_r21nav9(qd(qa(qa(Q(p.a),Q(p.b)),x),Q(3)),[['the sum is halved, not divided by three',qd(qa(qa(Q(p.a),Q(p.b)),x),Q(2))],['the corners are added and not divided',qa(qa(Q(p.a),Q(p.b)),x)],['only two corners are averaged',qd(qa(Q(p.a),x),Q(2))]]),
  ln:(x,p,r)=>'('+qs(Q(p.a))+' + '+qs(Q(p.b))+' + '+qs(x)+') ÷ 3 = '+r});
sd('21·nav9.counts','21·nav9','weights, ratios and corner places',()=>pick([pick([1,5,7,9,13,17,21]),pick([4,9,Q(9,4),Q(16,9),Q(25,16),Q(49,25)]),pick([2,4,5,6,7])]));
//@st
const OK_r21nav9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav9=a=>a.p/a.q;
/* weight-and-balance: kilograms moved to metres the balance point moves, w × d ÷ total */
T('21·nav9.shift','21·nav9','kilograms','metres','the weight-and-balance technique',
  q=>{ const c=pk([800,1000,1040,1130,1200,1250,1500,2000].flatMap(T=>[[Q(1,2),'0.5'],[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2']].map(([d,ds])=>[T,d,ds]))
      .filter(([T,d])=>F_r21nav9(q.v)>=5&&F_r21nav9(q.v)<=T/5&&OK_r21nav9(qd(qm(q.v,d),Q(T)),'metres'))); return c?{T:c[0],d:c[1],ds:c[2]}:null; },
  p=>'that is a weight moved '+p.ds+' m further back in an aircraft weighing '+p.T.toLocaleString('en-US')+' kg in all; moving a weight w a distance d moves the balance point w × d over the total weight: find how far the balance point moves, in metres',
  (p,x)=>qd(qm(x,p.d),Q(p.T)),
  (p,x)=>V_r21nav9(qd(qm(x,p.d),Q(p.T)),'metres',[[qd(x,Q(p.T)),'the distance moved is left out'],[qm(x,p.d),'the turning effect is not divided by the total weight'],[qd(qm(x,p.d),qa(Q(p.T),qm(x,Q(-1)))),'the moved weight is taken out of the total']]));
/* crew-weight: newtons of crew weight to newton metres of righting effect, W × d × cos θ */
T('21·nav9.reach','21·nav9','newtons','newton metres of turning push','the crew-weight technique',
  q=>{ const c=pk([[Q(1),Q(0),'upright'],[Q(24,25),Q(7,25),'heeled by an angle whose cosine is 24/25'],[Q(12,13),Q(5,13),'heeled by an angle whose cosine is 12/13'],[Q(4,5),Q(3,5),'heeled by an angle whose cosine is 4/5']].flatMap(([c,s,cs])=>[[Q(1),'1.0','sitting out'],[Q(6,5),'1.2','sitting out'],[Q(3,2),'1.5','on a trapeze'],[Q(9,5),'1.8','on a trapeze']].map(([d,ds,how])=>[c,s,cs,d,ds,how]))
      .filter(([c,s,cs,d])=>F_r21nav9(q.v)>=100&&F_r21nav9(q.v)<=2000&&OK_r21nav9(qm(qm(q.v,d),c),'newton metres of turning push'))); return c?{c:c[0],s:c[1],cs:c[2],d:c[3],ds:c[4],how:c[5]}:null; },
  p=>'that is the weight of a dinghy crew member '+p.how+', '+p.ds+' m out from the centreline, with the boat '+p.cs+'; the weight holds the boat up by its level reach out, d cos θ: find the turning effect in newton metres',
  (p,x)=>qm(qm(x,p.d),p.c),
  (p,x)=>V_r21nav9(qm(qm(x,p.d),p.c),'newton metres of turning push',[[qm(x,p.d),'the heel is left out, the full reach used'],[qm(qm(x,p.d),p.s),'the sine of the heel is used for the cosine'],[qm(x,p.c),'the reach is left out'],[qd(x,p.d),'the weight is divided by the reach'],[qm(qm(x,Q(2)),qm(p.d,p.c)),'both crew are counted at this reach']]));
/* heave-to: square metres of sail to square metres to keep as the wind rises, ÷ (rise)² */
T('21·nav9.reef','21·nav9','square metres','square metres','the heave-to technique',
  q=>{ const c=pk([[8,12],[6,9],[5,10],[8,10],[9,12],[6,8],[4,6],[10,15]].filter(([a,b])=>F_r21nav9(q.v)>=2&&F_r21nav9(q.v)<=200&&OK_r21nav9(qm(q.v,Q(a*a,b*b)),'square metres'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the sail a small boat carries in a wind of '+p.a+' m/s; the wind rises to '+p.b+' m/s, and since the push grows as the square of the wind speed, the area is cut by that square to keep the same heel: find the area to keep, in square metres',
  (p,x)=>qm(x,Q(p.a*p.a,p.b*p.b)),
  (p,x)=>V_r21nav9(qm(x,Q(p.a*p.a,p.b*p.b)),'square metres',[[qm(x,Q(p.a,p.b)),'the area is cut by the rise in wind, not its square'],[qm(x,Q(p.b*p.b,p.a*p.a)),'the area is multiplied by the square'],[qm(x,qa(Q(1),qm(Q(p.b-p.a,p.a),Q(-1)))),'the rise is taken off the area as a share']]));
//@src
S('21·nav9.s_crew','21·nav9','newtons','a crew member’s weight',()=>{ const n=pk([500,600,650,700,750,800]), w=pk(WHO); return {v:Q(n),story:w+' weighs in before a dinghy race at '+AT()+': '+n+' newtons.'}; });
S('21·nav9.s_bags','21·nav9','kilograms','baggage moved aboard',()=>{ const n=pk([10,15,20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' moves a bag in a small aircraft at '+AT()+': '+n+' kilograms.'}; });
S('21·nav9.s_sail','21·nav9','square metres','a mainsail',()=>{ const n=pk([8,9,12,16,18,20,24]), w=pk(WHO); return {v:Q(n),story:w+' reads the sail plan of a small boat at '+AT()+': a mainsail of '+n+' square metres.'}; });
