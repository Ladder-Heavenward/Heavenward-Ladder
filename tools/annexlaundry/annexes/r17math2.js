/* 17·math2 What Other Ways Can You Add Up a Curve? (analysis and calculus, rung 17). Techniques: swing, rise-less-fall, listed-jumps,
   gauge, product-total. Numbers only from the page: readings 100, 250, 180, 300, 100 m swing 150 + 70 + 120 + 200 = 540 with net change 0;
   climb so far 0, 150, 150, 270, 270 and descent 0, 0, 70, 70, 270, height = start + climb − descent; a slope within M swings at most
   M times the length; jumps bigger than 1/k number at most k times the rise; the gauge ε/2ᵏ⁺² at the k-th fraction; the product total
   of 1 + r Δx tends to e to the integral of r (rate 0.1 t over a year, power 0.05). Other rises, falls, rates and lengths are made-up
   cases. Heights in metres are said as made-up readings, but every step works on a plain number, so number links only, no stations. */
//@nl
const W_r17math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* swing: a function rises by x, falls by a and rises by b; its total swing adds the sizes of the changes */
nl('17·math2.swing',{cite:'the swing technique',mk:()=>pick([{a:2,b:3},{a:5,b:4},{a:10,b:20},{a:70,b:120},{a:1,b:2},{a:3,b:6}]),
  say:(p,x,nm)=>'on an interval a function rises by '+nm+', then falls by '+p.a+', then rises by '+p.b+'; give its total swing',
  f:(x,p)=>qpos(x)&&qlt(x,Q(800))?qa(x,Q(p.a+p.b)):null,
  w:(x,p)=>W_r17math2(qa(x,Q(p.a+p.b)),[['the net change is given, ups less downs',qa(x,Q(p.b-p.a))],['only the climbs are added',qa(x,Q(p.b))],['the last change is left out',qa(x,Q(p.a))],['the fall is counted twice',qa(x,Q(2*p.a+p.b))]]),
  ln:(x,p,r)=>qs(x)+' + |−'+p.a+'| + '+p.b+' = '+r});
/* rise-less-fall: the value at a reading is the start plus the climb so far less the descent so far */
nl('17·math2.climb',{cite:'the rise-less-fall technique',mk:()=>pick([{c:150,d:70},{c:270,d:70},{c:120,d:50},{c:30,d:10},{c:8,d:3},{c:5,d:2}]),
  say:(p,x,nm)=>'a function starts at '+nm+'; at a later point its swing upward so far is '+p.c+' and its swing downward so far is '+p.d+'; give its value there',
  f:(x,p)=>qpos(x)&&qlt(x,Q(700))?qa(x,Q(p.c-p.d)):null,
  w:(x,p)=>W_r17math2(qa(x,Q(p.c-p.d)),[['the climb and the descent are both added',qa(x,Q(p.c+p.d))],['the climb is taken off and the descent added',qa(x,Q(p.d-p.c))],['the start is forgotten',Q(p.c-p.d)],['the descent is forgotten',qa(x,Q(p.c))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.c+' − '+p.d+' = '+r});
/* swing: a function whose slope stays within M swings at most M times the length */
nl('17·math2.bound',{cite:'the swing technique',mk:()=>({L:pick([Q(2),Q(3),Q(4),Q(5),Q(1,2),Q(3,2)])}),
  say:(p,x,nm)=>'a function’s slope stays within '+nm+' either way on an interval '+qs(p.L)+' long; give the most its total swing can be',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qm(x,p.L):null,
  w:(x,p)=>W_r17math2(qm(x,p.L),[['the length is left out',x],['the slope bound and the length are added',qa(x,p.L)],['the swing is doubled, up and down counted apart',qm(qm(x,p.L),Q(2))],['the bound is divided by the length',qd(x,p.L)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.L)+' = '+r});
/* listed-jumps: jumps bigger than 1/k number at most k times the whole rise */
nl('17·math2.jumps',{cite:'the listed-jumps technique',mk:()=>({k:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'a rising function on a closed interval rises by '+nm+' in all; give the most jumps it can have of size bigger than 1/'+p.k+', by the listed-jumps count',
  f:(x,p)=>{ const v=qm(x,Q(p.k)); return qpos(x)&&v.q===1&&v.p<=500?v:null; },
  w:(x,p)=>W_r17math2(qm(x,Q(p.k)),[['the rise is divided by the k, not multiplied',qd(x,Q(p.k))],['the rise and the k are added',qa(x,Q(p.k))],['the rise is left out',Q(p.k)]]),
  ln:(x,p,r)=>p.k+' × '+qs(x)+' = '+r});
/* gauge: the narrow gauge at the k-th fraction is ε over 2 to the power k + 2 */
nl('17·math2.gauge',{cite:'the gauge technique',mk:()=>({k:pick([1,1,2])}),
  say:(p,x,nm)=>'to show that the function that is 1 at fractions has gauge integral 0, the fractions are listed and the '+(p.k===1?'first':'second')+' is given the gauge ε over 2 to the power '+p.k+' + 2; take ε as '+nm+' and give that gauge',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qd(x,Q(Math.pow(2,p.k+2))):null,
  w:(x,p)=>W_r17math2(qd(x,Q(Math.pow(2,p.k+2))),[['the bound on the pieces it tags, ε over 2 to the power k + 1, is given',qd(x,Q(Math.pow(2,p.k+1)))],['the 2 is left out of the power',qd(x,Q(Math.pow(2,p.k)))],['the ε is multiplied by the power of two',qm(x,Q(Math.pow(2,p.k+2)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2^'+(p.k+2)+' = '+r});
/* product-total: the product of 1 + a t Δt over [0, T] tends to e to the integral a T²/2; give that power */
nl('17·math2.product',{cite:'the product-total technique',mk:()=>({a:pick([Q(1,10),Q(1,5),Q(1,2),Q(1),Q(2)])}),
  say:(p,x,nm)=>'a rate is '+qs(p.a)+' times t a year at time t, and money multiplies by 1 + rate × Δt over each short span; over the first '+nm+' years the product of the factors tends to e to a power: give that power',
  f:(x,p)=>qpos(x)&&qlt(x,Q(13))&&!qe(x,Q(1))?qm(p.a,qd(qm(x,x),Q(2))):null,
  w:(x,p)=>W_r17math2(qm(p.a,qd(qm(x,x),Q(2))),[['the rate at the end is used across the whole span, so the half is lost',qm(p.a,qm(x,x))],['the length is not squared',qd(qm(p.a,x),Q(2))],['the power is taken as the rate at the end',qm(p.a,x)],['the power is taken backwards one step too far, t³ over 3',qd(qm(p.a,qm(x,qm(x,x))),Q(3))]]),
  ln:(x,p,r)=>'∫₀^'+qs(x)+' '+qs(p.a)+' t dt = '+qs(p.a)+' × '+qs(x)+'² ÷ 2 = '+r});
sd('17·math2.heights','17·math2','heights, rises and rates',()=>pick([pick([100,150,250,300,540]),pick([1,2,3,4,8,16]),pick([Q(1,2),Q(3,2),2,3])]));
