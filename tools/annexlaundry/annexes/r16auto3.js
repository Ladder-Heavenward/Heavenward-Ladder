/* 16·auto3 How Do Wings and Diffusers Push a Car Down? (road vehicles, rung 16). Techniques: wing, spoiler, ground-effect, diffuser,
   bend, drag. Numbers only from the page: air at 1.2 kg a cubic metre, ½ρv² (1500 Pa at 50 m/s); a wing of 0.8 m² and push share 1.5;
   a front area of 2.2 m² with lift share 0.15, or 0.05 with the lip; air under the floor 1.3 times the car's speed; a pressure fall of
   k x²(2 − x) over a floor 2 m long, whose area is 4k/3 a metre of width; v² = μgr ÷ (1 − μkr/m); power c v³ with drag figures 1.0 and
   0.6. Other areas, shares, speed ratios and values of μkr/m are made-up cases (those of μkr/m chosen so the root stays exact).
   No link: the balance point of the floor's push, 1.2 m back for every k (one fixed number, no amount in hand to work on). */
//@nl
const W_r16auto3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* diffuser: the push a metre of width from a fall k x²(L − x) along a floor L metres long, k L⁴ ÷ 12 */
nl('16·auto3.floor',{cite:'the diffuser technique',mk:()=>({L:pick([2,2,1])}),
  say:(p,x,nm)=>'the pressure fall under a car’s floor '+p.L+' metre'+(p.L===1?'':'s')+' long is '+nm+' times x²('+p.L+' − x) pascals, x metres back from its front edge; give the push on each metre of the floor’s width, the area under the fall, in newtons',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(Math.pow(p.L,4),12)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r16auto3(qm(x,Q(Math.pow(p.L,4),12)),[['the − x⁴/4 piece of the antiderivative is dropped',qm(x,Q(Math.pow(p.L,4),3))],['the fall halfway along is taken over the whole floor',qm(x,Q(Math.pow(p.L,4),8))],['only the − x⁴/4 piece is kept, its sign dropped',qm(x,Q(Math.pow(p.L,4),4))]]),
  ln:(x,p,r)=>qs(x)+' × ['+p.L+'x³/3 − x⁴/4] from 0 to '+p.L+' = '+qs(x)+' × '+qs(Q(Math.pow(p.L,4),12))+' = '+r});
sd('16·auto3.falls','16·auto3','pressure-fall figures',()=>pick([150,300,450,600,90,120,360,720,240]));
//@st
const SI_r16auto3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16auto3=v=>nice(v)&&SI_r16auto3(v);
const V_r16auto3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16auto3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16auto3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r16auto3=a=>a.p/a.q;
/* wing: metres a second to kilopascals of half the density times the speed squared, ρ = 1.2 */
T('16·auto3.dyn','16·auto3','metres a second','kilopascals','the wing technique',
  (q,c)=>F_r16auto3(q.v)>=10&&F_r16auto3(q.v)<=150&&OK_r16auto3(qm(qm(q.v,q.v),Q(3,5000)))?{}:null,
  ()=>'that is a car’s speed through still air of density 1.2 kilograms a cubic metre; its wing feels half the density times the speed squared: find that in kilopascals',
  (p,x)=>qm(qm(x,x),Q(3,5000)),
  (p,x)=>V_r16auto3(qm(qm(x,x),Q(3,5000)),[[qm(qm(x,x),Q(3,2500)),'the half is left out'],[qm(x,Q(3,5000)),'the speed is not squared'],[qm(qm(x,x),Q(3,5)),'the pascals are written as kilopascals']]));
/* wing: kilopascals of half ρ v² to newtons of push, times the area and the push share */
T('16·auto3.wing','16·auto3','kilopascals','newtons','the wing technique',
  q=>{ if(F_r16auto3(q.v)>20) return null; const k=pk([[Q(4,5),Q(3,2)],[Q(1),Q(2)],[Q(6,5),Q(3,2)],[Q(3,5),Q(2)],[Q(1),Q(6,5)]].filter(([a,s])=>OK_r16auto3(qm(q.v,qm(Q(1000),qm(a,s)))))); return k?{a:k[0],s:k[1]}:null; },
  p=>'that is half the density times the speed squared over a car’s rear wing, turned over so it pushes down; the wing is '+D_r16auto3(p.a)+' square metres with a push share of '+D_r16auto3(p.s)+': find the push down in newtons',
  (p,x)=>qm(x,qm(Q(1000),qm(p.a,p.s))),
  (p,x)=>V_r16auto3(qm(x,qm(Q(1000),qm(p.a,p.s))),[[qm(x,qm(Q(1000),p.a)),'the push share is left out'],[qm(x,qm(Q(1000),p.s)),'the area is left out'],[qm(x,qm(p.a,p.s)),'the kilopascals are taken as pascals']]));
/* spoiler: kilopascals of half ρ v² to newtons of lift on a road car's back, the front area times the lift share */
T('16·auto3.lift','16·auto3','kilopascals','newtons','the spoiler technique',
  q=>{ if(F_r16auto3(q.v)>20) return null; const k=pk([[Q(11,5),Q(3,20),Q(1,20),'with no lip'],[Q(11,5),Q(1,20),Q(3,20),'with a lip across the back edge'],[Q(2),Q(3,20),Q(1,20),'with no lip'],[Q(2),Q(1,20),Q(3,20),'with a lip across the back edge']].filter(k=>OK_r16auto3(qm(q.v,qm(Q(1000),qm(k[0],k[1])))))); return k?{a:k[0],s:k[1],o:k[2],t:k[3]}:null; },
  p=>'that is half the density times the speed squared over a road car with a front area of '+D_r16auto3(p.a)+' square metres, '+p.t+', so its lift share is '+D_r16auto3(p.s)+': find the lift on its back, in newtons',
  (p,x)=>qm(x,qm(Q(1000),qm(p.a,p.s))),
  (p,x)=>V_r16auto3(qm(x,qm(Q(1000),qm(p.a,p.s))),[[qm(x,qm(Q(1000),qm(p.a,p.o))),'the lift share '+(p.s.p===1?'without':'with')+' the lip is used'],[qm(x,qm(Q(1000),p.a)),'the lift share is left out'],[qm(x,qm(Q(1000),p.s)),'the front area is left out']]));
/* ground-effect: metres a second to the kilopascals the pressure falls under the floor, ½ρ(u² − v²) with u = r v */
T('16·auto3.under','16·auto3','metres a second','kilopascals','the ground-effect technique',
  (q,c)=>{ if(F_r16auto3(q.v)>150||F_r16auto3(q.v)<10) return null; const r=pk([Q(13,10),Q(6,5),Q(3,2),Q(5,4)].filter(r=>OK_r16auto3(qm(qm(q.v,q.v),qm(Q(3,5000),qa(qm(r,r),Q(-1))))))); return r?{r}:null; },
  p=>'that is a car’s speed, and the air under its floor runs '+D_r16auto3(p.r)+' times as fast; the air’s density is 1.2 kilograms a cubic metre, and its pressure falls by half the density times the gain in its speed squared: find the fall in kilopascals',
  (p,x)=>qm(qm(x,x),qm(Q(3,5000),qa(qm(p.r,p.r),Q(-1)))),
  (p,x)=>{ const d=qa(p.r,Q(-1)); return V_r16auto3(qm(qm(x,x),qm(Q(3,5000),qa(qm(p.r,p.r),Q(-1)))),[[qm(qm(x,x),qm(Q(3,5000),qm(d,d))),'the gain in speed is squared, not the gain in speed squared'],[qm(qm(x,x),qm(Q(3,5000),qm(p.r,p.r))),'the whole speed under the floor is squared, the car’s speed not taken off'],[qm(qm(x,x),qm(Q(3,2500),qa(qm(p.r,p.r),Q(-1)))),'the half is left out']]); });
/* bend: metres a second through a bend on grip alone to the speed with a push growing as v², times 1 ÷ √(1 − s) */
const B_r16auto3=[[Q(3,4),Q(2)],[Q(5,9),Q(3,2)],[Q(7,16),Q(4,3)],[Q(9,25),Q(5,4)],[Q(16,25),Q(5,3)]];
T('16·auto3.bend','16·auto3','metres a second','metres a second','the bend technique',
  q=>{ if(F_r16auto3(q.v)>100||F_r16auto3(q.v)<5) return null; const k=pk(B_r16auto3.filter(k=>OK_r16auto3(qm(q.v,k[1])))); return k?{s:k[0],r:k[1]}:null; },
  p=>'that is the fastest a car takes a bend on its tyres’ grip alone; with a push down that grows as the speed squared, the speed squared the grip allows is divided by one less the grip share times the push figure times the radius over the mass, and here that product is '+qs(p.s)+': find the fastest speed with the push, in metres a second',
  (p,x)=>qm(x,p.r),
  (p,x)=>{ const o=qa(Q(1),qm(p.s,Q(-1))); return V_r16auto3(qm(x,p.r),[[qd(x,o),'the square root is not taken'],[qd(x,p.r),'the fraction is put upside down'],[qm(x,qa(Q(1),p.s)),'the product is added to the speed’s share instead']]); });
/* drag: metres a second to the kilowatts the drag takes, c v³ */
T('16·auto3.drag','16·auto3','metres a second','kilowatts','the drag technique',
  (q,c)=>{ if(F_r16auto3(q.v)>150||F_r16auto3(q.v)<10) return null; const k=pk([[Q(1),'full wings'],[Q(3,5),'its wings set nearly flat'],[Q(4,5),'its wings half set'],[Q(1,2),'small wings']].filter(k=>OK_r16auto3(qm(qm(q.v,qm(q.v,q.v)),qd(k[0],Q(1000)))))); return k?{c:k[0],t:k[1]}:null; },
  p=>'that is a racing car’s speed on a straight with '+p.t+', its drag figure, drag over speed squared, '+D_r16auto3(p.c)+' newton'+(qe(p.c,Q(1))?'':'s')+' for each square of a metre a second; the power the drag takes is the drag times the speed: find it in kilowatts',
  (p,x)=>qm(qm(x,qm(x,x)),qd(p.c,Q(1000))),
  (p,x)=>V_r16auto3(qm(qm(x,qm(x,x)),qd(p.c,Q(1000))),[[qm(qm(x,x),qd(p.c,Q(1000))),'the drag itself is given, not the power'],[qm(qm(x,qm(x,x)),p.c),'the watts are written as kilowatts'],[qm(qm(qm(x,p.c),qm(qm(x,p.c),qm(x,p.c))),Q(1,1000)),'the drag figure is cubed along with the speed'],[qm(qm(x,x),qm(Q(3),qd(p.c,Q(1000)))),'the slope of c v³ against the speed, 3c v², is taken for the power']]));
//@src
S('16·auto3.s_speed','16·auto3','metres a second','a racing car’s speed',()=>{ const n=pk([20,25,30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' times a single-seat racing car at '+AT()+' running at '+n+' metres a second.'}; });
