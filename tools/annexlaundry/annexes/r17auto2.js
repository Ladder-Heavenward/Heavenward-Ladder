/* 17·auto2 What Sets a Steering Wheel's Feel? (road vehicles, rung 17). Techniques: rack and pinion, ball-box, overall-ratio, assist,
   trail. Numbers only from the page: pinion of 7 teeth, rack teeth 6.7 mm apart, 47 mm a turn, 20.7° of road wheel a turn, ratio
   360 ÷ 20.7; lead 12 mm, 18° a turn, ratio 20; rack 40 mm a turn, 150 mm of travel, 3.75 turns lock to lock; 8000 N at the rack,
   rim 1.2 m a turn, 313 N; piston 0.0009 m², 1 to 9 MPa; trail 25 mm from the tilt and 15 from the tyre, 6000 N, 240 N·m.
   Other tooth counts, leads, gains, areas and trails are cases.
   No link: exact wheel angles from the rack's travel need rung 21's sines (the page reads them from a drawing). */
//@nl
const W_r17auto2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* rack and pinion: the steering ratio, the rim's whole turn over the road wheels' turn for it */
nl('17·auto2.ratio',{cite:'the rack and pinion technique',mk:()=>({}),
  say:(p,x,nm)=>'one turn of a steering wheel’s rim swings the road wheels '+nm+' degrees; give the steering ratio, the rim’s turn over the road wheels’',
  f:x=>qpos(x)&&qlt(Q(5),x)&&qlt(x,Q(91))?qd(Q(360),x):null,
  w:x=>W_r17auto2(qd(Q(360),x),[['the ratio is turned over',qd(x,Q(360))],['the rim’s turn is taken as half a turn',qd(Q(180),x)],['the road wheels’ turn is given as the ratio',x]]),
  ln:(x,p,r)=>'360 ÷ '+qs(x)+' = '+r});
/* overall-ratio: a steering gear and a linkage in a row multiply their ratios */
nl('17·auto2.chain',{cite:'the overall-ratio technique',mk:()=>({k:pick([Q(6,5),Q(5,4),Q(4,5),Q(9,10),Q(11,10)])}),
  say:(p,x,nm)=>'a steering gear of ratio '+nm+' drives the road wheels through arms and links of ratio '+qs(p.k)+'; give the steering ratio of the whole chain',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W_r17auto2(qm(x,p.k),[['the ratios in a row are added',qa(x,p.k)],['the linkage’s ratio is divided out',qd(x,p.k)],['the linkage is left out',x]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r});
sd('17·auto2.counts','17·auto2','road-wheel turns and gear ratios',()=>pick([pick([18,20,24,30,36,40,45]),pick([12,14,15,16,18,20])]));
//@st
const SI_r17auto2=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r17auto2=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r17auto2(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r17auto2=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17auto2(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17auto2=(q,cs,F,W,si)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>OK_r17auto2(F(p,q.v),si)&&W(p,q.v).length>=2); return ok.length?pk(ok):null; };
const MM_r17auto2=[-3,-9,3], NW_r17auto2=[0,-6,9];
SING['newton metres of turning push']=SING['newton metres of turning push']||'newton metre of turning push';
/* rack and pinion: the rack's tooth spacing to its travel for one turn of the rim, the teeth times the spacing */
const F_r17auto2_rack=(p,x)=>qm(x,Q(p.n)),
  W_r17auto2_rack=(p,x)=>V_r17auto2(F_r17auto2_rack(p,x),[[qd(x,Q(p.n)),'the spacing is divided by the teeth'],[qm(x,Q(p.n-1)),'the gaps between the pinion’s teeth are counted, not the teeth'],[qa(x,Q(p.n)),'the teeth are added to the spacing']],MM_r17auto2);
T('17·auto2.rack','17·auto2','millimetres','millimetres','the rack and pinion technique',
  q=>qf(q.v)>=2&&qf(q.v)<=20?P_r17auto2(q,[6,7,8,9].map(n=>({n})),F_r17auto2_rack,W_r17auto2_rack,MM_r17auto2):null,
  p=>'that is how far apart the teeth of a steering rack are; the pinion at the foot of the column has '+p.n+' teeth, and each tooth that passes moves the rack one spacing: find how far the rack moves for one turn of the rim, in millimetres',
  F_r17auto2_rack,W_r17auto2_rack);
/* overall-ratio: a rack's travel from lock to lock to the rim's turns, over the rack's travel a turn */
const F_r17auto2_lock=(p,x)=>qd(x,Q(p.g)),
  W_r17auto2_lock=(p,x)=>V_r17auto2(F_r17auto2_lock(p,x),[[qd(x,Q(2*p.g)),'only one side of straight ahead is counted'],[qd(Q(p.g),x),'the travel a turn is divided by the whole travel'],[qd(x,Q(p.g,2)),'the travel is counted out from straight and back again']]);
T('17·auto2.lock','17·auto2','millimetres','turns','the overall-ratio technique',
  q=>qf(q.v)>=40&&qf(q.v)<=400?P_r17auto2(q,[40,45,48,50,60].map(g=>({g})),F_r17auto2_lock,W_r17auto2_lock):null,
  p=>'that is a steering rack’s whole travel, from full left to full right; it moves '+p.g+' mm for each turn of the rim: find the turns from lock to lock',
  F_r17auto2_lock,W_r17auto2_lock);
/* ball-box: turns of the column to the nut's travel along the worm, the turns times the lead */
const F_r17auto2_nut=(p,x)=>qm(x,Q(p.l)),
  W_r17auto2_nut=(p,x)=>V_r17auto2(F_r17auto2_nut(p,x),[[qd(x,Q(p.l)),'the turns are divided by the lead'],[qm(x,Q(2*p.l)),'the balls’ trip back through the tube is counted as travel too'],[qa(x,Q(p.l)),'the lead is added once, not for each turn']],MM_r17auto2);
T('17·auto2.nut','17·auto2','turns','millimetres','the ball-box technique',
  q=>qf(q.v)<=200?P_r17auto2(q,[8,10,12,15].map(l=>({l})),F_r17auto2_nut,W_r17auto2_nut,MM_r17auto2):null,
  p=>'that is how far the column of a recirculating ball box is turned; its worm’s lead, how far the nut moves along it for one turn, is '+p.l+' mm: find the nut’s travel in millimetres',
  F_r17auto2_nut,W_r17auto2_nut);
/* assist: the push needed at the rack to the force at the rim with no help, by force paid in distance */
const F_r17auto2_rim=(p,x)=>qm(x,qd(Q(p.r,1000),p.R)),
  W_r17auto2_rim=(p,x)=>V_r17auto2(F_r17auto2_rim(p,x),[[qm(x,qd(p.R,Q(p.r,1000))),'force paid in distance is turned over'],[qm(x,qd(Q(p.r),p.R)),'the rack’s travel is left in millimetres'],[qm(x,Q(p.r,1000)),'the rim’s travel is left out']],NW_r17auto2);
T('17·auto2.rim','17·auto2','newtons','newtons','the assist technique',
  q=>qf(q.v)>=100&&qf(q.v)<=20000?P_r17auto2(q,[[40,Q(6,5)],[48,Q(6,5)],[50,Q(5,4)],[60,Q(6,5)],[45,Q(3,2)],[40,Q(1)],[50,Q(1)],[36,Q(6,5)]].map(([r,R])=>({r,R})),F_r17auto2_rim,W_r17auto2_rim,NW_r17auto2):null,
  p=>'that is the push the tie rods need at the rack to twist the tyres; the rack moves '+p.r+' mm for each turn of the rim, and the rim travels '+qs(p.R)+' m a turn: find the force at the rim with no assist, in newtons',
  F_r17auto2_rim,W_r17auto2_rim);
/* assist: oil pressure to the push of the piston on the rack, the pressure times the piston's area */
const F_r17auto2_oil=(p,x)=>qm(x,Q(100*p.A)),
  W_r17auto2_oil=(p,x)=>V_r17auto2(F_r17auto2_oil(p,x),[[qm(x,Q(p.A)),'the mega is forgotten and the square centimetres are taken as square metres'],[qm(x,Q(10000*p.A)),'square centimetres are turned into square metres by a hundred, not ten thousand'],[qm(x,Q(p.A,10)),'megapascals are taken as kilopascals']],NW_r17auto2);
T('17·auto2.oil','17·auto2','megapascals','newtons','the assist technique',
  q=>qf(q.v)>=0.5&&qf(q.v)<=20?P_r17auto2(q,[8,9,10,12].map(A=>({A})),F_r17auto2_oil,W_r17auto2_oil,NW_r17auto2):null,
  p=>'that is the oil pressure the valve of a power steering sends to one side of a piston on the rack; the piston’s area is '+p.A+' square centimetres: find the push the oil adds at the rack, in newtons',
  F_r17auto2_oil,W_r17auto2_oil);
/* trail: the road's sideways push to the turning effect that pulls the wheels back, the push times the whole trail */
const F_r17auto2_pull=(p,x)=>qm(x,Q(p.a+p.b,1000)),
  W_r17auto2_pull=(p,x)=>V_r17auto2(F_r17auto2_pull(p,x),[[qm(x,Q(p.a,1000)),'the tyre’s own trail is left out'],[qm(x,Q(p.b,1000)),'only the tyre’s own trail is counted'],[qm(x,Q(p.a+p.b,100)),'millimetres are taken as hundredths of a metre']]);
T('17·auto2.pull','17·auto2','newtons','newton metres of turning push','the trail technique',
  q=>qf(q.v)>=50&&qf(q.v)<=20000?P_r17auto2(q,[[25,15],[20,10],[30,20],[25,5],[20,20]].map(([a,b])=>({a,b})),F_r17auto2_pull,W_r17auto2_pull):null,
  p=>'that is the road’s sideways push on the front tyres in a bend; it acts behind the steering axis by a trail of '+p.a+' mm from the axis’s tilt and '+p.b+' mm more from the tyre’s twist: find the turning effect that pulls the wheels back to straight, in newton metres',
  F_r17auto2_pull,W_r17auto2_pull);
//@src
S('17·auto2.s_rack','17·auto2','newtons','the push to park',()=>{ const n=pk([6000,7000,7500,8000,9000]), w=pk(WHO); return {v:Q(n),story:w+' measures the push at a car’s steering rack while turning the wheels on the spot at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('17·auto2.s_travel','17·auto2','millimetres','a steering rack’s travel',()=>{ const n=pk([120,140,150,160,180]), w=pk(WHO); return {v:Q(n),story:w+' measures a steering rack from full left to full right at '+AT()+': it moves '+n+' millimetres.'}; });
