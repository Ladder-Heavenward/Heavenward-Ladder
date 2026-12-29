/* 21·nav4 How Do Two Sightings of a Coast Fix the Ship? (navigation, rung 21). Techniques: bee-line, carried-line, doubled-angle,
   running-survey, three-arm. Numbers only from the page: a timed round trip less the time at the far end, halved, times the speed
   (6 min back, 4 min at the nest, 7 m/s); by sides and sines the distance at the second bearing is the run times the sine of the first
   bow angle over the sine of the angle at the light; when the bow angle doubles the distance off equals the run, speed × time; the
   distance abeam is the run over cot a − cot b; two bearings crossed over a run east put the headland run × t₁t₂/(t₁ + t₂) north of the
   track (45° and 45°: over the middle, half the run north); x + y = 360° − the two measured angles − the chart angle at B.
   Angles are made-up cases with sines and tangents from whole-number right triangles (and 30°), so the trig comes out exact.
   No link: the bee-line's two bearings (30°, 120°, 30°) give a distance by sin 120° ÷ sin 30°, a root of 3; the three-arm's final angle
   comes from an arctangent. */
//@nl
const W3_r21nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const pos_r21nav4=x=>!!x&&x.p>0&&x.q>=1;
/* three-arm: the two unknown angles at the outer marks add to 360° less the two measured angles and the chart angle at B */
nl('21·nav4.sum',{cite:'the three-arm technique',mk:()=>pick([{b:50,C:150},{b:40,C:140},{b:60,C:120},{b:30,C:160}]),
  say:(p,x,nm)=>'an observer reads '+nm+' degrees between marks A and B and '+p.b+' degrees between B and C, and the chart gives the angle ABC on the observer’s side as '+p.C+' degrees; give the sum of the two unknown angles at A and at C, in degrees',
  f:(x,p)=>{ if(!pos_r21nav4(x)) return null; const r=qsub(Q(360-p.b-p.C),x); return ok_r21nav4(r)?r:null; },
  w:(x,p)=>W3_r21nav4(qsub(Q(360-p.b-p.C),x),[['the four corners are taken to make 180°, like a triangle',qsub(Q(180-p.b-p.C),x)],['the chart angle at B is left out',qsub(Q(360-p.b),x)],['the measured angle is added, not taken away',qa(Q(360-p.b-p.C),x)]]),
  ln:(x,p,r)=>'360 − '+qs(x)+' − '+p.b+' − '+p.C+' = '+r});
sd('21·nav4.counts','21·nav4','angles between marks',()=>pick([20,30,35,40,45,50,60]));
//@st
const OK_r21nav4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav4=a=>a.p/a.q;
/* pick a case whose right answer the walk can show and that leaves three distinct slips */
const P_r21nav4=(cs,g,w,u,q,lo,hi)=>pk(cs.filter(c=>{ const x=q.v; if(!(x.p>0)||F_r21nav4(x)<lo||F_r21nav4(x)>hi) return false; const r=g(c,x); return OK_r21nav4(r,u)&&V_r21nav4(r,u,w(c,x)).length===3; }))||null;
const sub_r21nav4=(a,b)=>qa(a,qm(b,Q(-1)));
/* bee-line: minutes of a painted bee's round trip to metres to the nest, (t − stay) ÷ 2 × speed */
const bG_r21nav4=(p,x)=>qm(sub_r21nav4(x,Q(p.s)),Q(30*p.v)), bW_r21nav4=(p,x)=>[[qm(x,Q(30*p.v)),'the time at the nest is not taken off'],[qm(sub_r21nav4(x,Q(p.s)),Q(60*p.v)),'the flying time is not halved'],[qm(x,Q(60*p.v)),'the round trip times the speed is taken as the distance'],[qm(sub_r21nav4(x,Q(p.s)),Q(p.v,2)),'the minutes are not turned into seconds']];
T('21·nav4.bee','21·nav4','minutes','metres','the bee-line technique',
  (q,c)=>{ const x=q.v; return P_r21nav4([[4,7],[3,7],[2,6],[4,5],[3,6]].map(([s,v])=>({s,v})).filter(c=>F_r21nav4(x)>c.s+0.4),bG_r21nav4,bW_r21nav4,'metres',q,2,30); },
  p=>'that is the time a painted bee takes to come back to the sugar box, and it stays about '+p.s+' minutes at the nest to unload and flies at about '+p.v+' m/s; the distance is the speed times half the flying time: find the distance to the nest in metres',
  bG_r21nav4,(p,x)=>V_r21nav4(bG_r21nav4(p,x),'metres',bW_r21nav4(p,x)),{par:1});
/* carried-line: nautical miles of run to nautical miles off the light at the second bearing, by sides and sines */
const cG_r21nav4=(p,x)=>qm(x,qd(p.a,p.b)), cW_r21nav4=(p,x)=>[[qm(x,qd(p.b,p.a)),'the sines are set the wrong way up'],[qm(x,p.a),'the run is multiplied by the first sine only'],[qd(x,p.b),'the run is divided by the sine at the light only'],[x,'the distance off is taken as the run']];
T('21·nav4.carry','21·nav4','nautical miles','nautical miles','the carried-line technique',
  q=>P_r21nav4([[Q(3,5),Q(4,5)],[Q(4,5),Q(3,5)],[Q(1,2),Q(4,5)],[Q(4,5),Q(1,2)],[Q(3,5),Q(1,2)]].map(([a,b])=>({a,b})),cG_r21nav4,cW_r21nav4,'nautical miles',q,1,60),
  p=>'that is the run between two bearings of one light, the bow angle at the first bearing having sine '+qs(p.a)+' and the angle at the light between the two bearing lines having sine '+qs(p.b)+'; by sides and sines the distance off at the second bearing is the run times the first sine over the second: find it in nautical miles',
  cG_r21nav4,(p,x)=>V_r21nav4(cG_r21nav4(p,x),'nautical miles',cW_r21nav4(p,x)));
/* doubled-angle: knots to nautical miles off, speed × minutes until the bow angle doubles */
const rG_r21nav4=(p,x)=>qm(x,Q(p.t,60)), rW_r21nav4=(p,x)=>[[qm(x,Q(p.t,30)),'the distance off is taken as double the run'],[qm(x,Q(p.t)),'the minutes are taken as hours'],[qm(x,Q(p.t,120)),'the run is halved'],[qd(x,Q(p.t,60)),'the speed is divided by the time']];
T('21·nav4.run','21·nav4','knots','nautical miles','the doubled-angle technique',
  q=>P_r21nav4([12,15,20,30,40].map(t=>({t})),rG_r21nav4,rW_r21nav4,'nautical miles',q,3,40),
  p=>'that is a boat’s speed as it holds its course along a coast, and the bow angle to a beacon doubles in '+p.t+' minutes; with the angle doubled, the distance off equals the run since the first angle: find the distance off in nautical miles',
  rG_r21nav4,(p,x)=>V_r21nav4(rG_r21nav4(p,x),'nautical miles',rW_r21nav4(p,x)));
/* doubled-angle: nautical miles of run between bow angles a and b to the distance abeam, run ÷ (cot a − cot b) */
const aG_r21nav4=(p,x)=>qd(x,sub_r21nav4(p.ca,p.cb)), aW_r21nav4=(p,x)=>[[qd(x,sub_r21nav4(p.tb,p.ta)),'the tangents are used in place of the cotangents'],[qm(x,sub_r21nav4(p.ca,p.cb)),'the run is multiplied by the difference'],[qd(x,qa(p.ca,p.cb)),'the cotangents are added'],[x,'the distance abeam is taken as the run, as if the angle had doubled']];
T('21·nav4.abeam','21·nav4','nautical miles','nautical miles','the doubled-angle technique',
  q=>P_r21nav4([[3,4,4,3],[1,3,1,1],[1,2,2,1],[1,4,1,1],[1,2,3,2]].map(([a,b,c,d])=>({ta:Q(a,b),tb:Q(c,d),ca:Q(b,a),cb:Q(d,c),tas:a+'/'+b,tbs:d===1?String(c):c+'/'+d})),aG_r21nav4,aW_r21nav4,'nautical miles',q,1,60),
  p=>'that is the run between two bow angles to one mark, the first with tangent '+p.tas+' and the second with tangent '+p.tbs+'; the distance off when the mark comes abeam is the run over the difference of their cotangents: find it in nautical miles',
  aG_r21nav4,(p,x)=>V_r21nav4(aG_r21nav4(p,x),'nautical miles',aW_r21nav4(p,x)));
/* running-survey: nautical miles of run east to nautical miles north of the track, run × t₁t₂ ÷ (t₁ + t₂) */
const sG_r21nav4=(p,x)=>qm(x,qd(qm(p.a,p.b),qa(p.a,p.b))), sW_r21nav4=(p,x)=>[[qd(x,Q(2)),'the headland is taken over the middle, half the run north, whatever the angles'],[qm(x,qm(p.a,p.b)),'the tangents are multiplied but not divided by their sum'],[qm(x,qa(p.a,p.b)),'the tangents are added and multiplied in'],[qd(x,qa(p.a,p.b)),'the run is divided by the sum of the tangents']];
T('21·nav4.survey','21·nav4','nautical miles','nautical miles','the running-survey technique',
  q=>P_r21nav4([[1,1],[1,Q(1,2)],[Q(4,3),Q(4,3)],[Q(3,4),Q(3,4)],[Q(1,2),Q(1,2)],[2,1]].map(([a,b])=>({a:typeof a==='number'?Q(a):a,b:typeof b==='number'?Q(b):b})),sG_r21nav4,sW_r21nav4,'nautical miles',q,1,60),
  p=>'that is the run east between two places on a reckoned track from which one headland is sighted, the bearing lines making angles with the run whose tangents are '+qs(p.a)+' at the first place and '+qs(p.b)+' at the second; crossing the lines puts the headland the run times t₁t₂/(t₁ + t₂) north of the track: find how far north, in nautical miles',
  sG_r21nav4,(p,x)=>V_r21nav4(sG_r21nav4(p,x),'nautical miles',sW_r21nav4(p,x)));
//@src
S('21·nav4.s_bee','21·nav4','minutes','a painted bee',()=>{ const n=pk([6,7,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' dabs a bee with paint at a sugar box at '+AT()+' and times it: it is back in '+n+' minutes.'}; });
S('21·nav4.s_run','21·nav4','nautical miles','a run between two bearings',()=>{ const n=pk([3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' logs the run between two bearings of one light at '+AT()+': '+n+' nautical miles.'}; });
