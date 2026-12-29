/* 21·eng7 How Do Opposite Pushes Cancel? (engineering, rung 21). Techniques: balancing-pair, opposite-hand, mirror, leftover.
   Numbers only from the page: tank 400 kN against a counterweight of 390 kN leaves 10 kN; steel grows about 12 millionths a degree and
   aluminium about 23, so the lengths go as 23 to 12 (24 mm with 46 mm); propellers ±0.3 N m, 4 N each, thrust 8 N; gangs at 2000 N
   split along and across, the across parts cancelling; a pair leaves the difference of its halves. Other counterweight shares, slants
   (3-4-5 and 5-12-13 triangles, π/3) and matches are made-up cases.
   No link: the near-miss stretch 1.05 over 1.04 gives hundred-and-fourths; the shaker's pull mrω² with ω = 2π × 10 carries π. */
//@nl
const W3_r21eng7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* opposite-hand: two propellers of opposite hand, the turning effects cancel and the thrusts add */
nl('21·eng7.thrust',{cite:'the opposite-hand technique',mk:()=>({t:pick([Q(3,10),Q(1,5),Q(1,2)])}),
  say:(p,x,nm)=>'two propellers of opposite hand on one line each push '+nm+' newtons forward and turn the hull '+qs(p.t).replace('3/10','0.3').replace('1/5','0.2').replace('1/2','0.5')+' newton metres, one each way; give the forward push of the pair, in newtons',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(2)):null,
  w:(x,p)=>W3_r21eng7(qm(x,Q(2)),[['the thrusts are taken to cancel as the turning does, leaving one',x],['the pair is taken to share one thrust between them',qd(x,Q(2))],['the turning effects are added to the thrust as well',qa(qm(x,Q(2)),qm(p.t,Q(2)))]]),
  ln:(x,p,r)=>'turning: '+qs(p.t)+' − '+qs(p.t)+' = 0; thrust: '+qs(x)+' + '+qs(x)+' = '+r});
/* leftover: a pair matched to within 1/k of what it cancels leaves that share */
nl('21·eng7.left',{cite:'the leftover technique',mk:()=>({k:pick([10,20,25,40,50])}),
  say:(p,x,nm)=>'a balancing pair cancels '+nm+' kilonewtons, its two halves differing by 1/'+p.k+' of that; give the kilonewtons it leaves',
  f:(x,p)=>qpos(x)&&qd(x,Q(p.k)).q<=12?qd(x,Q(p.k)):null,
  w:(x,p)=>W3_r21eng7(qd(x,Q(p.k)),[['the pair is taken to cancel nothing, leaving the whole',x],['the part cancelled is given, not the part left',qsub(x,qd(x,Q(p.k)))],['the difference is split between the halves',qd(x,Q(2*p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('21·eng7.loads','21·eng7','thrusts and loads',()=>pick([pick([4,5,8,10,20]),pick([100,200,400,500,1000])]));
//@st
const OK_r21eng7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), w0=m?m[1]:'', T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21eng7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* balancing-pair: tank against a counterweight of a/b of it, the winch pays the difference */
T('21·eng7.winch','21·eng7','kilonewtons','kilonewtons','the balancing-pair technique',
  q=>{ if(qf(q.v)>5000) return null; const C=pk([[39,40],[9,10],[19,20],[24,25],[49,50]].filter(([a,b])=>OK_r21eng7(qm(q.v,Q(b-a,b)),'kilonewtons'))); return C?{a:C[0],b:C[1]}:null; },
  p=>'that is the weight of a canal lift’s tank with its boat and water, hung against a counterweight of '+p.a+'/'+p.b+' of it so the two move together and the winch pays only the difference: find the pull left for the winch, in kilonewtons',
  (p,x)=>qm(x,Q(p.b-p.a,p.b)),
  (p,x)=>V_r21eng7(qm(x,Q(p.b-p.a,p.b)),'kilonewtons',[[qm(x,Q(p.a,p.b)),'the counterweight is given, not the difference'],[x,'the winch is taken to hold the whole load'],[qm(x,Q(p.a+p.b,p.b)),'the counterweight is added to the load']]));
/* balancing-pair: growths α L ΔT cancel, so the lengths go in the reverse ratio of the shares, steel 23/12 of aluminium */
T('21·eng7.steel','21·eng7','millimetres','millimetres','the balancing-pair technique',
  q=>qf(q.v)<=600&&OK_r21eng7(qm(q.v,Q(23,12)),'millimetres')?{}:null,
  ()=>'that is the length of an aluminium part set against a steel part so that their growths with heat cancel; steel grows about 12 millionths of its length for each degree and aluminium about 23: find the steel part’s length, in millimetres',
  (p,x)=>qm(x,Q(23,12)),
  (p,x)=>V_r21eng7(qm(x,Q(23,12)),'millimetres',[[x,'equal lengths are taken to cancel'],[qm(x,Q(12,23)),'the ratio of the shares is used the right way up, not the reverse'],[qm(x,Q(11,12)),'the difference of the shares is used']]));
/* mirror: two gangs at mirrored slants; the across parts cancel and the along parts add, 2 × push × cos */
T('21·eng7.gangs','21·eng7','newtons','newtons','the mirror technique',
  q=>{ if(qf(q.v)>20000) return null; const C=pk([[Q(4,5),Q(3,5),'4/5','3/5'],[Q(3,5),Q(4,5),'3/5','4/5'],[Q(12,13),Q(5,13),'12/13','5/13'],[Q(1,2),null,'1/2','about 0.87 (the slant is π/3)']].filter(([c])=>OK_r21eng7(qm(q.v,qm(Q(2),c)),'newtons'))); return C?{c:C[0],s:C[1],cs:C[2],ss:C[3]}:null; },
  p=>'that is the push of the soil on each of two disc gangs set at mirrored slants, each push slanting from the line of travel at an angle whose cosine is '+p.cs+' and sine '+p.ss+'; the across parts cancel and the along parts add: find the harrow’s total drag along the line, in newtons',
  (p,x)=>qm(x,qm(Q(2),p.c)),
  (p,x)=>V_r21eng7(qm(x,qm(Q(2),p.c)),'newtons',[[qm(x,p.c),'only one gang’s along part is counted'],[p.s?qm(x,qm(Q(2),p.s)):null,'the sine is taken for the part along the line'],[qm(x,Q(2)),'the whole pushes are added as if both lay along the line'],[qd(qm(x,Q(2)),p.c),'the push is divided by the cosine']]));
//@src
S('21·eng7.s_tank','21·eng7','kilonewtons','a canal lift',()=>{ const n=pk([200,400,400,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the weight of a canal lift’s tank, boat and water at '+AT()+': '+n+' kilonewtons.'}; });
S('21·eng7.s_gang','21·eng7','newtons','a disc harrow',()=>{ const n=pk([1000,1500,2000,2500,3000]), w=pk(WHO); return {v:Q(n),story:w+' measures the soil’s push on one gang of a disc harrow at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('21·eng7.s_alu','21·eng7','millimetres','an aluminium part',()=>{ const n=pk([12,24,36,48,60]), w=pk(WHO); return {v:Q(n),story:w+' measures an aluminium part in an axle gear at '+AT()+': '+n+' mm long.'}; });
