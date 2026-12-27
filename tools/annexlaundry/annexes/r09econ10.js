/* 9·econ10 Can Doing More Leave Everyone Worse Off? (economics, rung 9). Techniques: growth-that-impoverishes, fixed-pile,
   boom-squeeze, boom-aftermath. The page's amounts carry no unit of money (a harvest in millions, earnings in millions, machines at
   4 million, hours of work against a wage w), so number links only. Numbers only from the page: buyers abroad take 60 − 10p
   million, harvests 40 and 50 million, machines at 4; buyers of work 1000 − 20w hours, sellers 30w − 250, then 30w − 100 and
   1100 − 20w; home buyers 200 − 10p, then 260 − 10p, sellers 10p, world price 10 (other lines and world prices are made-up cases); a rise of a half then a fall of a half leaves
   three quarters. Other shifts and swings are made-up cases.
   No link: the boom-aftermath's ten years of learning (1.03 to the 10th) is not exact at this rung; its link is the swing that
   multiplies. */
//@nl
const W_r09econ10=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* growth-that-impoverishes: the whole harvest h is sold where 60 − 10p = h, so p = (60 − h)/10 and earnings p·h */
nl('9·econ10.earn',{cite:'the growth-that-impoverishes technique',mk:()=>({}),
  say:(p,x,nm)=>'a country sells its whole harvest of a crop abroad, whatever it fetches, and buyers abroad take 60 − 10p million tonnes at a price p; the harvest is '+nm+' million tonnes: give the earnings, in millions',
  f:x=>qpos(x)&&qlt(x,Q(60))?qm(x,qd(qsub(Q(60),x),Q(10))):null,
  w:x=>W_r09econ10(qm(x,qd(qsub(Q(60),x),Q(10))),[['the price alone is given, not the earnings',qd(qsub(Q(60),x),Q(10))],['the price is taken as 60 less the harvest, not divided by 10',qm(x,qsub(Q(60),x))],['the price is taken as the harvest over 10',qm(x,qd(x,Q(10)))],['the price is read as (60 + harvest) ÷ 10',qm(x,qd(qa(Q(60),x),Q(10)))]]),
  ln:(x,p,r)=>'p = (60 − '+qs(x)+') ÷ 10; earnings = '+qs(x)+' × p = '+r});
/* growth-that-impoverishes: what the earnings buy abroad, at a price that does not move */
nl('9·econ10.buy',{cite:'the growth-that-impoverishes technique',mk:()=>({m:pick([2,4,5,8])}),
  say:(p,x,nm)=>'a country’s crop earns '+nm+' million abroad, and the machines it buys from abroad keep their price of '+p.m+' million each; give how many machines the earnings buy',
  f:(x,p)=>qpos(x)?qd(x,Q(p.m)):null,
  w:(x,p)=>W_r09econ10(qd(x,Q(p.m)),[['the earnings are multiplied by the price',qm(x,Q(p.m))],['the earnings themselves are taken as machines',x],['the machine price is put over the earnings',qd(Q(p.m),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+' = '+r});
/* fixed-pile: buyers of work take a − 20w hours, sellers offer 30w − s; at the balance w = (a + s)/50, hours = a − 20w */
nl('9·econ10.hours',{cite:'the fixed-pile technique',mk:()=>({a:pick([1000,1100,1200])}),
  say:(p,x,nm)=>'in a town, buyers of work take '+p.a+' − 20w hours at a wage w and sellers offer 30w − '+nm+'; give the hours of work done at the balance point',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qa(Q(p.a),qm(qd(qa(Q(p.a),x),Q(50)),Q(-20))):null,
  w:(x,p)=>{ const w0=qd(qa(Q(p.a),x),Q(50)); return W_r09econ10(qa(Q(p.a),qm(w0,Q(-20))),[['the wage is given, not the hours',w0],['the wage is put into the sellers’ line with the wrong sign',qa(qm(w0,Q(30)),x)],['the two numbers are taken off, not moved across, so w = (a − s) ÷ 50',qa(Q(p.a),qm(qd(qsub(Q(p.a),x),Q(50)),Q(-20)))],['the work is taken as a fixed pile, the buyers’ whole '+p.a,Q(p.a)]]); },
  ln:(x,p,r)=>p.a+' − 20w = 30w − '+qs(x)+' ⇒ w = ('+p.a+' + '+qs(x)+') ÷ 50; hours = '+p.a+' − 20w = '+r});
/* boom-squeeze: home buyers take (B + g) − kp and sellers offer kp, so p = (B + g)/(2k); the ratio to the world price w */
nl('9·econ10.ratio',{cite:'the boom-squeeze technique',mk:()=>pick([{k:10,w:10,B:200},{k:1,w:2,B:20},{k:2,w:1,B:40},{k:1,w:3,B:30},{k:2,w:3,B:60},{k:1,w:5,B:50},{k:5,w:1,B:50},{k:1,w:4,B:40}]),
  say:(p,x,nm)=>'before a boom, buyers at home take '+p.B+' − '+(p.k===1?'':p.k)+'p of the home-priced goods at a price p and sellers offer '+(p.k===1?'':p.k)+'p, so both sit at the world price of '+p.w+'; the boom’s money spent at home adds '+nm+' to what buyers take at every price: give the home price ratio after',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qd(qa(Q(p.B),x),Q(2*p.k*p.w)):null,
  w:(x,p)=>{ const h=qd(qa(Q(p.B),x),Q(2*p.k)); return W_r09econ10(qd(h,Q(p.w)),[['the new home price is given, not its ratio',h],['the ratio is taken as world price over home price',qd(Q(p.w),h)],['home prices are taken to follow the world, so the ratio stays',Q(1)],['the sellers’ line is forgotten, so all the added spending lifts the price',qd(qa(Q(p.B),x),Q(p.k*p.w))]]); },
  ln:(x,p,r)=>'('+p.B+' + '+qs(x)+') − '+(p.k===1?'':p.k)+'p = '+(p.k===1?'':p.k)+'p ⇒ p = '+qs(qd(qa(Q(p.B),x),Q(2*p.k)))+'; ÷ '+p.w+' = '+r});
/* boom-aftermath: swings in a resource's price multiply, a rise by u then a fall by d leaves (1 + u)(1 − d) */
nl('9·econ10.swing',{cite:'the boom-aftermath technique',mk:()=>pick([{u:Q(1,2),ut:'a half',d:Q(1,2),dt:'a half'},{u:Q(1,3),ut:'a third',d:Q(1,3),dt:'a third'},{u:Q(1,2),ut:'a half',d:Q(1,4),dt:'a quarter'},{u:Q(1,2),ut:'a half',d:Q(1,3),dt:'a third'},{u:Q(1,4),ut:'a quarter',d:Q(1,3),dt:'a third'}]),
  say:(p,x,nm)=>'a resource sells at '+nm+' a tonne; its price rises by '+p.ut+' and then falls by '+p.dt+'; give the price after both',
  f:(x,p)=>qpos(x)?qm(x,qm(qa(Q(1),p.u),qsub(Q(1),p.d))):null,
  w:(x,p)=>W_r09econ10(qm(x,qm(qa(Q(1),p.u),qsub(Q(1),p.d))),[['the rise and fall are taken to add',qm(x,qa(Q(1),qsub(p.u,p.d)))],['the fall is taken off the old price, not the risen one',qsub(qm(x,qa(Q(1),p.u)),qm(x,p.d))],['the rise alone is counted',qm(x,qa(Q(1),p.u))],['the fall alone is counted',qm(x,qsub(Q(1),p.d))]]),
  ln:(x,p,r)=>qs(x)+' × (1 + '+qs(p.u)+') × (1 − '+qs(p.d)+') = '+r});
sd('9·econ10.amounts','9·econ10','harvests, earnings, shifts and prices',()=>pick([pick([20,30,40,50]),pick([50,80,100]),pick([100,150,250]),pick([20,40,60]),pick([12,24,36,60])]));
